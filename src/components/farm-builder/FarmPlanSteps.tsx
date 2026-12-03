'use client';

/**
 * Farm Builder steps 3–8 (Irrigation → Final Review).
 * Everything here is a rough, editable planning estimate built from the land
 * area (Step 1) and the crop list (Step 2). Numbers are defaults the user can
 * change; nothing is fetched, so the steps work even with very little data.
 */

import { useEffect, useMemo, useState } from 'react';
import type { FarmCropRow } from '@/lib/crop-types';
import { Droplets, Wrench, Users, Wallet, CalendarDays, ClipboardCheck, Printer, Info } from 'lucide-react';

type Loc = 'en' | 'tr' | 'fa';
type L = Record<Loc, string>;

export type IrrigationSystem = 'drip' | 'sprinkler' | 'surface' | 'rainfed';
export type WaterSource = 'well' | 'municipal' | 'river' | 'rain';

export interface EquipmentItem {
  id: string;
  selected: boolean;
  quantity: number;
  unitCostTl: number;
}

export interface CropPlan {
  pricePerKgTl: number;
  startMonth: number; // 0–11
  durationMonths: number; // 1–12
}

export interface FarmPlan {
  system: IrrigationSystem;
  source: WaterSource;
  greenhouse: boolean;
  annualRainMm: number;
  equipment: Record<string, EquipmentItem>;
  ownerHoursPerWeek: number;
  wageTlPerHour: number;
  waterPriceTlPerM3: number;
  usdRate: number;
  crops: Record<string, CropPlan>;
}

const PLAN_STORAGE_KEY = 'technolog-farm-builder-plan-v1';

// ---------- defaults (rough 2026 Türkiye figures, all editable in the UI) ----------

const EFFICIENCY: Record<IrrigationSystem, number> = { drip: 0.9, sprinkler: 0.75, surface: 0.5, rainfed: 1 };
const IRRIGATION_COST_PER_DECARE: Record<IrrigationSystem, number> = { drip: 6000, sprinkler: 4500, surface: 1500, rainfed: 0 };

type Group = 'vegetables' | 'fruits' | 'cereals' | 'pulses' | 'forage' | 'roots' | 'medicinal' | 'other';

const LABOR_HOURS_PER_DECARE: Record<Group, number> = {
  vegetables: 250, fruits: 80, cereals: 6, pulses: 15, forage: 10, roots: 120, medicinal: 150, other: 60,
};
const INPUTS_TL_PER_DECARE: Record<Group, number> = {
  vegetables: 6000, fruits: 3000, cereals: 1500, pulses: 1800, forage: 1200, roots: 4000, medicinal: 3500, other: 2500,
};
const SCHEDULE_DEFAULT: Record<Group, { start: number; duration: number }> = {
  vegetables: { start: 2, duration: 6 },
  fruits: { start: 2, duration: 8 },
  cereals: { start: 9, duration: 9 },
  pulses: { start: 2, duration: 5 },
  forage: { start: 2, duration: 7 },
  roots: { start: 2, duration: 6 },
  medicinal: { start: 3, duration: 6 },
  other: { start: 3, duration: 6 },
};

function cropGroup(crop: FarmCropRow): Group {
  const c = `${crop.category} ${crop.cycleType}`.toLowerCase();
  if (c.includes('vegetable')) return 'vegetables';
  if (c.includes('fruit') || c.includes('nut')) return 'fruits';
  if (c.includes('cereal')) return 'cereals';
  if (c.includes('pulse') || c.includes('legume')) return 'pulses';
  if (c.includes('forage') || c.includes('pasture')) return 'forage';
  if (c.includes('root') || c.includes('tuber')) return 'roots';
  if (c.includes('medicinal') || c.includes('aromatic')) return 'medicinal';
  return 'other';
}

/** Midpoint of a "400–1,000" mm/year band; fallback 600 mm. */
function cropWaterMm(crop: FarmCropRow): number {
  const nums = (crop.waterRequirement.match(/\d[\d,.]*/g) ?? [])
    .map((s) => Number(s.replace(/,/g, '')))
    .filter((n) => Number.isFinite(n) && n > 0);
  if (nums.length >= 2) return (nums[0] + nums[1]) / 2;
  if (nums.length === 1) return nums[0];
  return 600;
}

interface EquipmentDef {
  id: string;
  name: L;
  unitCostTl: number;
  quantity: (ctx: { areaDa: number; areaM2: number; plan: FarmPlan }) => number; // 0 → not suggested
}

const EQUIPMENT: EquipmentDef[] = [
  { id: 'handTools', name: { en: 'Hand tools set', tr: 'El aletleri seti', fa: 'مجموعه ابزار دستی' }, unitCostTl: 8000, quantity: () => 1 },
  { id: 'irrigationKit', name: { en: 'Irrigation pipes & emitters (per decare)', tr: 'Sulama boru ve damlatıcıları (dekar başına)', fa: 'لوله و قطره‌چکان آبیاری (هر دکار)' }, unitCostTl: 0, quantity: ({ areaDa, plan }) => (plan.system === 'rainfed' ? 0 : Math.max(1, Math.ceil(areaDa))) },
  { id: 'pump', name: { en: 'Water pump', tr: 'Su pompası', fa: 'پمپ آب' }, unitCostTl: 15000, quantity: ({ plan }) => (plan.system === 'rainfed' || plan.source === 'municipal' ? 0 : 1) },
  { id: 'tank', name: { en: 'Water tank (5 t)', tr: 'Su deposu (5 ton)', fa: 'مخزن آب (۵ تن)' }, unitCostTl: 12000, quantity: ({ plan }) => (plan.system === 'rainfed' ? 0 : 1) },
  { id: 'greenhouse', name: { en: 'Greenhouse structure (per m²)', tr: 'Sera yapısı (m² başına)', fa: 'سازه گلخانه (هر متر مربع)' }, unitCostTl: 600, quantity: ({ areaM2, plan }) => (plan.greenhouse ? Math.round(areaM2) : 0) },
  { id: 'sensorNodes', name: { en: 'Technolog sensor & control nodes', tr: 'Technolog sensör ve kontrol modülleri', fa: 'ماژول‌های حسگر و کنترل تکنولاگ' }, unitCostTl: 4000, quantity: ({ areaM2 }) => Math.max(1, Math.ceil(areaM2 / 1000)) },
  { id: 'tiller', name: { en: 'Walk-behind tiller', tr: 'Çapa makinesi', fa: 'تیلر دستی' }, unitCostTl: 35000, quantity: ({ areaDa }) => (areaDa >= 1 && areaDa <= 20 ? 1 : 0) },
  { id: 'tractor', name: { en: 'Small tractor', tr: 'Küçük traktör', fa: 'تراکتور کوچک' }, unitCostTl: 900000, quantity: ({ areaDa }) => (areaDa > 20 ? 1 : 0) },
  { id: 'shed', name: { en: 'Storage shed', tr: 'Depo / alet barınağı', fa: 'انبار ابزار' }, unitCostTl: 60000, quantity: () => 1 },
  { id: 'solar', name: { en: 'Small solar power kit', tr: 'Küçük güneş enerjisi seti', fa: 'کیت کوچک برق خورشیدی' }, unitCostTl: 40000, quantity: () => 0 },
];

// ---------- i18n ----------

const T = {
  rough: { en: 'Rough planning estimate — every number below is a default you can change.', tr: 'Kaba planlama tahmini — aşağıdaki her sayı değiştirebileceğiniz bir varsayılandır.', fa: 'برآورد تقریبی برنامه‌ریزی — همه اعداد زیر پیش‌فرض‌اند و قابل تغییرند.' },
  noArea: { en: 'Land area is unknown. Go back to Step 1 to enter it — estimates below use 1 decare.', tr: 'Arazi alanı bilinmiyor. Girmek için 1. adıma dönün — aşağıdaki tahminler 1 dekar kullanır.', fa: 'مساحت زمین مشخص نیست. به مرحله ۱ برگردید — برآوردهای زیر با ۱ دکار محاسبه شده‌اند.' },
  area: { en: 'Land area', tr: 'Arazi alanı', fa: 'مساحت زمین' },
  decare: { en: 'decare', tr: 'dekar', fa: 'دکار' },
  // step 3
  s3Title: { en: 'Irrigation System', tr: 'Sulama Sistemi', fa: 'سیستم آبیاری' },
  system: { en: 'Irrigation method', tr: 'Sulama yöntemi', fa: 'روش آبیاری' },
  drip: { en: 'Drip', tr: 'Damla', fa: 'قطره‌ای' },
  sprinkler: { en: 'Sprinkler', tr: 'Yağmurlama', fa: 'بارانی' },
  surface: { en: 'Surface / furrow', tr: 'Salma / karık', fa: 'سطحی / جوی‌پشته' },
  rainfed: { en: 'Rain-fed (no irrigation)', tr: 'Kuru tarım (sulamasız)', fa: 'دیم (بدون آبیاری)' },
  source: { en: 'Water source', tr: 'Su kaynağı', fa: 'منبع آب' },
  well: { en: 'Well', tr: 'Kuyu', fa: 'چاه' },
  municipal: { en: 'Municipal / network', tr: 'Şebeke suyu', fa: 'آب شهری / شبکه' },
  river: { en: 'River / canal', tr: 'Dere / kanal', fa: 'رودخانه / کانال' },
  rain: { en: 'Rainwater harvesting', tr: 'Yağmur suyu hasadı', fa: 'جمع‌آوری آب باران' },
  greenhouse: { en: 'Grow in a greenhouse', tr: 'Serada yetiştir', fa: 'کشت در گلخانه' },
  annualRain: { en: 'Annual rain at your land (mm)', tr: 'Arazinizdeki yıllık yağış (mm)', fa: 'بارش سالانه در زمین شما (میلی‌متر)' },
  crop: { en: 'Crop', tr: 'Ürün', fa: 'محصول' },
  share: { en: 'Area share', tr: 'Alan payı', fa: 'سهم زمین' },
  cropWater: { en: 'Crop water use (mm/yr)', tr: 'Bitki su tüketimi (mm/yıl)', fa: 'آب مصرفی گیاه (میلی‌متر در سال)' },
  irrigationWater: { en: 'Irrigation water (m³/yr)', tr: 'Sulama suyu (m³/yıl)', fa: 'آب آبیاری (متر مکعب در سال)' },
  totalWater: { en: 'Total irrigation water per year', tr: 'Yıllık toplam sulama suyu', fa: 'کل آب آبیاری سالانه' },
  peakFlow: { en: 'Suggested pump flow (8 h/day in peak season)', tr: 'Önerilen pompa debisi (yoğun sezonda günde 8 saat)', fa: 'دبی پیشنهادی پمپ (۸ ساعت در روز در فصل اوج)' },
  efficiencyNote: { en: 'Assumes {eff}% efficiency for this method and that rain covers part of the need.', tr: 'Bu yöntem için %{eff} verim ve yağışın ihtiyacın bir kısmını karşıladığı varsayılmıştır.', fa: 'با فرض راندمان {eff}٪ برای این روش و تأمین بخشی از نیاز با بارش.' },
  noCrops: { en: 'No crops selected — go back to Step 2.', tr: 'Ürün seçilmedi — 2. adıma dönün.', fa: 'محصولی انتخاب نشده — به مرحله ۲ برگردید.' },
  // step 4
  s4Title: { en: 'Equipment', tr: 'Ekipman', fa: 'تجهیزات' },
  s4Hint: { en: 'Suggested from your land size and irrigation choice. Tick, untick and edit prices freely.', tr: 'Arazi büyüklüğünüze ve sulama seçiminize göre önerildi. İşaretleyin, kaldırın ve fiyatları düzenleyin.', fa: 'بر اساس مساحت زمین و روش آبیاری پیشنهاد شده است. آزادانه انتخاب، حذف و قیمت‌ها را ویرایش کنید.' },
  item: { en: 'Item', tr: 'Kalem', fa: 'قلم' },
  qty: { en: 'Qty', tr: 'Adet', fa: 'تعداد' },
  unitCost: { en: 'Unit cost (₺)', tr: 'Birim fiyat (₺)', fa: 'قیمت واحد (لیر)' },
  total: { en: 'Total', tr: 'Toplam', fa: 'جمع' },
  equipmentTotal: { en: 'Equipment total', tr: 'Ekipman toplamı', fa: 'جمع تجهیزات' },
  // step 5
  s5Title: { en: 'Workforce', tr: 'İş Gücü', fa: 'نیروی کار' },
  laborHours: { en: 'Work hours per year', tr: 'Yıllık iş saati', fa: 'ساعت کار سالانه' },
  ownerHours: { en: 'Your own hours per week', tr: 'Haftalık kendi çalışma saatiniz', fa: 'ساعت کار خودتان در هفته' },
  ownerCovers: { en: 'You cover', tr: 'Sizin karşıladığınız', fa: 'سهم شما' },
  hiredHours: { en: 'Hired hours needed per year', tr: 'Yıllık gereken ücretli iş saati', fa: 'ساعت کار اجیر مورد نیاز در سال' },
  fte: { en: 'Full-time workers equivalent', tr: 'Tam zamanlı işçi karşılığı', fa: 'معادل کارگر تمام‌وقت' },
  wage: { en: 'Hourly wage (₺)', tr: 'Saatlik ücret (₺)', fa: 'دستمزد ساعتی (لیر)' },
  peakNote: { en: 'Work is not even: planting and harvest months need 2–3× more hands.', tr: 'İş dengeli değildir: ekim ve hasat aylarında 2–3 kat daha fazla el gerekir.', fa: 'کار یکنواخت نیست: ماه‌های کاشت و برداشت ۲ تا ۳ برابر نیرو لازم دارند.' },
  // step 6
  s6Title: { en: 'Budget', tr: 'Bütçe', fa: 'بودجه' },
  usdRate: { en: 'Exchange rate (₺ per $1) — set today’s rate', tr: 'Döviz kuru (1 $ = ₺) — bugünkü kuru girin', fa: 'نرخ ارز (لیر به ازای ۱ دلار) — نرخ امروز را وارد کنید' },
  waterPrice: { en: 'Water cost (₺ per m³, incl. pumping energy)', tr: 'Su maliyeti (m³ başına ₺, pompa enerjisi dahil)', fa: 'هزینه آب (لیر هر متر مکعب، با انرژی پمپ)' },
  startup: { en: 'Start-up cost (one time)', tr: 'Kuruluş maliyeti (tek sefer)', fa: 'هزینه راه‌اندازی (یک‌بار)' },
  yearly: { en: 'Yearly running cost', tr: 'Yıllık işletme maliyeti', fa: 'هزینه جاری سالانه' },
  inputs: { en: 'Seeds, fertilizer, plant protection', tr: 'Tohum, gübre, bitki koruma', fa: 'بذر، کود، سم' },
  water: { en: 'Water', tr: 'Su', fa: 'آب' },
  labor: { en: 'Hired labor', tr: 'Ücretli iş gücü', fa: 'نیروی کار اجیر' },
  revenue: { en: 'Expected yearly revenue', tr: 'Beklenen yıllık gelir', fa: 'درآمد سالانه مورد انتظار' },
  price: { en: 'Sale price (₺/kg)', tr: 'Satış fiyatı (₺/kg)', fa: 'قیمت فروش (لیر/کیلو)' },
  yieldCol: { en: 'Yield (kg)', tr: 'Verim (kg)', fa: 'محصول (کیلو)' },
  revenueHint: { en: 'Enter a sale price to include a crop in revenue. Yield uses the Türkiye average from Step 2.', tr: 'Bir ürünü gelire katmak için satış fiyatı girin. Verim 2. adımdaki Türkiye ortalamasını kullanır.', fa: 'برای محاسبه درآمد، قیمت فروش را وارد کنید. محصول بر اساس میانگین ترکیه در مرحله ۲ است.' },
  yearlyResult: { en: 'Yearly result (revenue − running cost)', tr: 'Yıllık sonuç (gelir − işletme maliyeti)', fa: 'نتیجه سالانه (درآمد − هزینه جاری)' },
  payback: { en: 'Start-up cost paid back in', tr: 'Kuruluş maliyetinin geri dönüşü', fa: 'بازگشت هزینه راه‌اندازی در' },
  years: { en: 'years', tr: 'yıl', fa: 'سال' },
  notProfitable: { en: 'not paid back with these numbers', tr: 'bu sayılarla geri dönmüyor', fa: 'با این اعداد برنمی‌گردد' },
  // step 7
  s7Title: { en: 'Schedule', tr: 'Takvim', fa: 'زمان‌بندی' },
  s7Hint: { en: 'Season bar per crop. Change the start month and length to match your variety and region.', tr: 'Her ürün için sezon çubuğu. Başlangıç ayını ve süreyi çeşidinize ve bölgenize göre değiştirin.', fa: 'نوار فصل برای هر محصول. ماه شروع و طول را مطابق رقم و منطقه خود تغییر دهید.' },
  start: { en: 'Start', tr: 'Başlangıç', fa: 'شروع' },
  months: { en: 'Months', tr: 'Ay', fa: 'ماه' },
  prep: { en: 'Soil prep, irrigation & sensor install', tr: 'Toprak hazırlığı, sulama ve sensör kurulumu', fa: 'آماده‌سازی خاک، نصب آبیاری و حسگر' },
  // step 8
  s8Title: { en: 'Final Review', tr: 'Son Kontrol', fa: 'بررسی نهایی' },
  print: { en: 'Print / save as PDF', tr: 'Yazdır / PDF olarak kaydet', fa: 'چاپ / ذخیره PDF' },
  landSec: { en: 'Land', tr: 'Arazi', fa: 'زمین' },
  cropsSec: { en: 'Crops', tr: 'Ürünler', fa: 'محصولات' },
  irrigationSec: { en: 'Irrigation', tr: 'Sulama', fa: 'آبیاری' },
  disclaimer: { en: 'This plan is a rough estimate for early planning. Check prices, water rights and permits locally before investing.', tr: 'Bu plan erken planlama için kaba bir tahmindir. Yatırımdan önce fiyatları, su haklarını ve izinleri yerel olarak kontrol edin.', fa: 'این برنامه برآوردی تقریبی برای برنامه‌ریزی اولیه است. پیش از سرمایه‌گذاری قیمت‌ها، حقابه و مجوزها را محلی بررسی کنید.' },
} satisfies Record<string, L>;

const MONTHS: Record<Loc, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  tr: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
  fa: ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'],
};

// ---------- state hook (lifted into the page so data survives step changes) ----------

function defaultPlan(): FarmPlan {
  return {
    system: 'drip',
    source: 'well',
    greenhouse: false,
    annualRainMm: 550,
    equipment: {},
    ownerHoursPerWeek: 16,
    wageTlPerHour: 150,
    waterPriceTlPerM3: 5,
    usdRate: 42,
    crops: {},
  };
}

export function useFarmPlan() {
  const [plan, setPlan] = useState<FarmPlan>(defaultPlan);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(PLAN_STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setPlan({ ...defaultPlan(), ...(JSON.parse(raw) as Partial<FarmPlan>) });
    } catch {
      // ignore corrupt storage
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      sessionStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan));
    } catch {
      // quota / private mode
    }
  }, [plan, loaded]);
  return [plan, setPlan] as const;
}

// ---------- calculations ----------

function useCalc(areaM2Raw: number | null, crops: FarmCropRow[], plan: FarmPlan) {
  return useMemo(() => {
    const areaM2 = areaM2Raw && areaM2Raw > 0 ? areaM2Raw : 1000;
    const areaDa = areaM2 / 1000;
    const n = Math.max(crops.length, 1);
    const shareM2 = areaM2 / n;
    const eff = EFFICIENCY[plan.system];

    const cropRows = crops.map((crop) => {
      const group = cropGroup(crop);
      const needMm = cropWaterMm(crop);
      const deficitMm = plan.system === 'rainfed' ? 0 : Math.max(0, needMm - plan.annualRainMm * (plan.greenhouse ? 0 : 0.6));
      const waterM3 = ((deficitMm / 1000) * shareM2) / eff;
      const cp = plan.crops[crop.id] ?? {
        pricePerKgTl: 0,
        startMonth: SCHEDULE_DEFAULT[group].start,
        durationMonths: SCHEDULE_DEFAULT[group].duration,
      };
      const yieldKg = crop.yieldKgPerDecare ? crop.yieldKgPerDecare * (shareM2 / 1000) * (plan.greenhouse ? 2 : 1) : 0;
      return {
        crop,
        group,
        needMm,
        waterM3,
        laborH: LABOR_HOURS_PER_DECARE[group] * (shareM2 / 1000),
        inputsTl: INPUTS_TL_PER_DECARE[group] * (shareM2 / 1000),
        yieldKg,
        revenueTl: yieldKg * (cp.pricePerKgTl || 0),
        plan: cp,
      };
    });

    const totalWaterM3 = cropRows.reduce((s, r) => s + r.waterM3, 0);
    const peakFlowM3h = totalWaterM3 > 0 ? (totalWaterM3 / 150) * 1.5 / 8 : 0;

    const ctx = { areaDa, areaM2, plan };
    const equipment = EQUIPMENT.map((def) => {
      const suggestedQty = def.quantity(ctx);
      const defaultUnit = def.id === 'irrigationKit' ? IRRIGATION_COST_PER_DECARE[plan.system] : def.unitCostTl;
      const saved = plan.equipment[def.id];
      const item: EquipmentItem = saved ?? { id: def.id, selected: suggestedQty > 0, quantity: Math.max(suggestedQty, 1), unitCostTl: defaultUnit };
      return { def, item, total: item.selected ? item.quantity * item.unitCostTl : 0 };
    });
    const equipmentTotal = equipment.reduce((s, e) => s + e.total, 0);

    const laborH = cropRows.reduce((s, r) => s + r.laborH, 0);
    const ownerH = plan.ownerHoursPerWeek * 48;
    const hiredH = Math.max(0, laborH - ownerH);
    const inputsTl = cropRows.reduce((s, r) => s + r.inputsTl, 0);
    const waterTl = totalWaterM3 * plan.waterPriceTlPerM3;
    const laborTl = hiredH * plan.wageTlPerHour;
    const yearlyCost = inputsTl + waterTl + laborTl;
    const revenue = cropRows.reduce((s, r) => s + r.revenueTl, 0);
    const result = revenue - yearlyCost;

    return {
      areaKnown: !!(areaM2Raw && areaM2Raw > 0),
      areaM2, areaDa, shareM2, eff, cropRows, totalWaterM3, peakFlowM3h,
      equipment, equipmentTotal, laborH, ownerH, hiredH,
      inputsTl, waterTl, laborTl, yearlyCost, revenue, result,
    };
  }, [areaM2Raw, crops, plan]);
}

// ---------- UI helpers ----------

const card = 'rounded-lg border border-[#1B6C1E]/30 bg-[#0D150F] p-4';
const input = 'w-full rounded-md border border-[#1B6C1E]/30 bg-[#0A100B] px-2 py-1.5 text-sm text-white focus:border-farmGreen focus:outline-none focus:ring-1 focus:ring-farmLime';

function NumberField({ label, value, onChange, step = 1 }: { label: string; value: number; onChange: (n: number) => void; step?: number }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-medium text-gray-300">{label}</span>
      <input type="number" min={0} step={step} value={Number.isFinite(value) ? value : 0} onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))} className={input} />
    </label>
  );
}

function Stat({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={card}>
      <div className="text-xs text-gray-400">{label}</div>
      <div className={`mt-1 font-mono text-lg font-semibold ${accent ? 'text-farmLime' : 'text-white'}`} dir="ltr">{value}</div>
    </div>
  );
}

// ---------- main component ----------

export default function FarmPlanSteps({
  step,
  locale,
  areaM2,
  crops,
  plan,
  setPlan,
  landLabel,
}: {
  step: number;
  locale: string;
  areaM2: number | null;
  crops: FarmCropRow[];
  plan: FarmPlan;
  setPlan: (updater: (p: FarmPlan) => FarmPlan) => void;
  landLabel: string;
}) {
  const loc = (locale === 'tr' || locale === 'fa' ? locale : 'en') as Loc;
  const t = (k: keyof typeof T, vars?: Record<string, string | number>) => {
    let s = T[k][loc];
    if (vars) for (const [key, v] of Object.entries(vars)) s = s.replace(`{${key}}`, String(v));
    return s;
  };
  const calc = useCalc(areaM2, crops, plan);
  const nf = new Intl.NumberFormat(loc === 'fa' ? 'fa-IR' : loc === 'tr' ? 'tr-TR' : 'en-US', { maximumFractionDigits: 0 });
  const nf1 = new Intl.NumberFormat(loc === 'fa' ? 'fa-IR' : loc === 'tr' ? 'tr-TR' : 'en-US', { maximumFractionDigits: 1 });
  const money = (tl: number) => `₺${nf.format(tl)} · $${nf.format(plan.usdRate > 0 ? tl / plan.usdRate : 0)}`;

  const update = <K extends keyof FarmPlan>(key: K, value: FarmPlan[K]) => setPlan((p) => ({ ...p, [key]: value }));
  const updateEquipment = (id: string, patch: Partial<EquipmentItem>) => {
    const current = calc.equipment.find((e) => e.def.id === id)!.item;
    setPlan((p) => ({ ...p, equipment: { ...p.equipment, [id]: { ...current, ...patch } } }));
  };
  const updateCrop = (id: string, base: CropPlan, patch: Partial<CropPlan>) =>
    setPlan((p) => ({ ...p, crops: { ...p.crops, [id]: { ...base, ...patch } } }));

  const header = (icon: React.ReactNode, title: string) => (
    <div className="mb-4 space-y-2">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-white">{icon} {title}</h2>
      <p className="flex items-start gap-1.5 text-xs text-gray-400"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {t('rough')}</p>
      {!calc.areaKnown && <p className="rounded-md border border-amber-500/30 bg-amber-950/30 px-3 py-2 text-xs text-amber-300">{t('noArea')}</p>}
    </div>
  );

  const noCrops = crops.length === 0 && <p className="text-sm text-amber-300">{t('noCrops')}</p>;

  // ----- Step 3: Irrigation -----
  if (step === 3) {
    const systems: IrrigationSystem[] = ['drip', 'sprinkler', 'surface', 'rainfed'];
    const sources: WaterSource[] = ['well', 'municipal', 'river', 'rain'];
    return (
      <section>
        {header(<Droplets className="h-5 w-5 text-farmLime" />, t('s3Title'))}
        <div className="grid gap-4 md:grid-cols-3">
          <fieldset className={card}>
            <legend className="mb-2 text-xs font-medium text-gray-300">{t('system')}</legend>
            {systems.map((s) => (
              <label key={s} className="flex cursor-pointer items-center gap-2 py-1 text-sm text-gray-200">
                <input type="radio" name="system" checked={plan.system === s} onChange={() => update('system', s)} className="accent-[#6DD100]" /> {t(s)}
              </label>
            ))}
          </fieldset>
          <fieldset className={card}>
            <legend className="mb-2 text-xs font-medium text-gray-300">{t('source')}</legend>
            {sources.map((s) => (
              <label key={s} className="flex cursor-pointer items-center gap-2 py-1 text-sm text-gray-200">
                <input type="radio" name="source" checked={plan.source === s} onChange={() => update('source', s)} className="accent-[#6DD100]" /> {t(s)}
              </label>
            ))}
          </fieldset>
          <div className={`${card} space-y-3`}>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-200">
              <input type="checkbox" checked={plan.greenhouse} onChange={(e) => update('greenhouse', e.target.checked)} className="accent-[#6DD100]" /> {t('greenhouse')}
            </label>
            <NumberField label={t('annualRain')} value={plan.annualRainMm} onChange={(n) => update('annualRainMm', n)} step={10} />
          </div>
        </div>
        <div className="mt-4 overflow-x-auto">
          {noCrops || (
            <table className="w-full text-sm">
              <thead className="text-xs text-gray-400">
                <tr className="border-b border-[#1B6C1E]/30">
                  <th className="py-2 text-start">{t('crop')}</th>
                  <th className="py-2 text-end">{t('share')}</th>
                  <th className="py-2 text-end">{t('cropWater')}</th>
                  <th className="py-2 text-end">{t('irrigationWater')}</th>
                </tr>
              </thead>
              <tbody>
                {calc.cropRows.map((r) => (
                  <tr key={r.crop.id} className="border-b border-[#1B6C1E]/15 text-gray-200">
                    <td className="py-2">{r.crop.turkishName}</td>
                    <td className="py-2 text-end font-mono" dir="ltr">{nf1.format(calc.shareM2 / 1000)} {t('decare')}</td>
                    <td className="py-2 text-end font-mono" dir="ltr">{nf.format(r.needMm)}</td>
                    <td className="py-2 text-end font-mono" dir="ltr">{nf.format(r.waterM3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Stat label={t('totalWater')} value={`${nf.format(calc.totalWaterM3)} m³`} accent />
          <Stat label={t('peakFlow')} value={`${nf1.format(calc.peakFlowM3h)} m³/h`} />
        </div>
        {plan.system !== 'rainfed' && <p className="mt-2 text-xs text-gray-500">{t('efficiencyNote', { eff: Math.round(calc.eff * 100) })}</p>}
      </section>
    );
  }

  // ----- Step 4: Equipment -----
  if (step === 4) {
    return (
      <section>
        {header(<Wrench className="h-5 w-5 text-farmLime" />, t('s4Title'))}
        <p className="mb-3 text-sm text-gray-300">{t('s4Hint')}</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-gray-400">
              <tr className="border-b border-[#1B6C1E]/30">
                <th className="w-8 py-2" />
                <th className="py-2 text-start">{t('item')}</th>
                <th className="w-24 py-2 text-end">{t('qty')}</th>
                <th className="w-32 py-2 text-end">{t('unitCost')}</th>
                <th className="py-2 text-end">{t('total')}</th>
              </tr>
            </thead>
            <tbody>
              {calc.equipment.map(({ def, item, total }) => (
                <tr key={def.id} className={`border-b border-[#1B6C1E]/15 ${item.selected ? 'text-gray-200' : 'text-gray-500'}`}>
                  <td className="py-2">
                    <input type="checkbox" aria-label={def.name[loc]} checked={item.selected} onChange={(e) => updateEquipment(def.id, { selected: e.target.checked })} className="accent-[#6DD100]" />
                  </td>
                  <td className="py-2">{def.name[loc]}</td>
                  <td className="py-2"><input type="number" min={0} value={item.quantity} onChange={(e) => updateEquipment(def.id, { quantity: Math.max(0, Number(e.target.value) || 0) })} className={`${input} text-end`} /></td>
                  <td className="py-2 ps-2"><input type="number" min={0} step={100} value={item.unitCostTl} onChange={(e) => updateEquipment(def.id, { unitCostTl: Math.max(0, Number(e.target.value) || 0) })} className={`${input} text-end`} /></td>
                  <td className="py-2 text-end font-mono" dir="ltr">₺{nf.format(total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Stat label={t('equipmentTotal')} value={money(calc.equipmentTotal)} accent />
          <NumberField label={t('usdRate')} value={plan.usdRate} onChange={(n) => update('usdRate', n)} step={0.5} />
        </div>
      </section>
    );
  }

  // ----- Step 5: Workforce -----
  if (step === 5) {
    return (
      <section>
        {header(<Users className="h-5 w-5 text-farmLime" />, t('s5Title'))}
        {noCrops}
        <div className="grid gap-3 sm:grid-cols-2">
          <NumberField label={t('ownerHours')} value={plan.ownerHoursPerWeek} onChange={(n) => update('ownerHoursPerWeek', n)} />
          <NumberField label={t('wage')} value={plan.wageTlPerHour} onChange={(n) => update('wageTlPerHour', n)} step={5} />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label={t('laborHours')} value={nf.format(calc.laborH)} />
          <Stat label={t('ownerCovers')} value={nf.format(Math.min(calc.ownerH, calc.laborH))} />
          <Stat label={t('hiredHours')} value={nf.format(calc.hiredH)} accent />
          <Stat label={t('fte')} value={nf1.format(calc.hiredH / 1800)} />
        </div>
        <p className="mt-3 text-xs text-gray-500">{t('peakNote')}</p>
      </section>
    );
  }

  // ----- Step 6: Budget -----
  if (step === 6) {
    return (
      <section>
        {header(<Wallet className="h-5 w-5 text-farmLime" />, t('s6Title'))}
        <div className="grid gap-3 sm:grid-cols-2">
          <NumberField label={t('usdRate')} value={plan.usdRate} onChange={(n) => update('usdRate', n)} step={0.5} />
          <NumberField label={t('waterPrice')} value={plan.waterPriceTlPerM3} onChange={(n) => update('waterPriceTlPerM3', n)} step={0.5} />
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className={card}>
            <h3 className="mb-2 text-sm font-semibold text-white">{t('startup')}</h3>
            <div className="flex justify-between text-sm text-gray-300"><span>{t('s4Title')}</span><span className="font-mono" dir="ltr">{money(calc.equipmentTotal)}</span></div>
          </div>
          <div className={card}>
            <h3 className="mb-2 text-sm font-semibold text-white">{t('yearly')}</h3>
            {([['inputs', calc.inputsTl], ['water', calc.waterTl], ['labor', calc.laborTl]] as const).map(([k, v]) => (
              <div key={k} className="flex justify-between py-0.5 text-sm text-gray-300"><span>{t(k)}</span><span className="font-mono" dir="ltr">{money(v)}</span></div>
            ))}
            <div className="mt-2 flex justify-between border-t border-[#1B6C1E]/30 pt-2 text-sm font-semibold text-white"><span>{t('total')}</span><span className="font-mono" dir="ltr">{money(calc.yearlyCost)}</span></div>
          </div>
        </div>

        <h3 className="mb-2 mt-6 text-sm font-semibold text-white">{t('revenue')}</h3>
        <p className="mb-2 text-xs text-gray-500">{t('revenueHint')}</p>
        {noCrops || (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-gray-400">
                <tr className="border-b border-[#1B6C1E]/30">
                  <th className="py-2 text-start">{t('crop')}</th>
                  <th className="py-2 text-end">{t('yieldCol')}</th>
                  <th className="w-32 py-2 text-end">{t('price')}</th>
                  <th className="py-2 text-end">{t('total')}</th>
                </tr>
              </thead>
              <tbody>
                {calc.cropRows.map((r) => (
                  <tr key={r.crop.id} className="border-b border-[#1B6C1E]/15 text-gray-200">
                    <td className="py-2">{r.crop.turkishName}</td>
                    <td className="py-2 text-end font-mono" dir="ltr">{r.yieldKg ? nf.format(r.yieldKg) : '—'}</td>
                    <td className="py-2 ps-2"><input type="number" min={0} step={0.5} value={r.plan.pricePerKgTl} onChange={(e) => updateCrop(r.crop.id, r.plan, { pricePerKgTl: Math.max(0, Number(e.target.value) || 0) })} className={`${input} text-end`} /></td>
                    <td className="py-2 text-end font-mono" dir="ltr">₺{nf.format(r.revenueTl)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Stat label={t('revenue')} value={money(calc.revenue)} />
          <Stat label={t('yearlyResult')} value={money(calc.result)} accent={calc.result > 0} />
          <Stat
            label={t('payback')}
            value={calc.result > 0 ? `${nf1.format(calc.equipmentTotal / calc.result)} ${t('years')}` : t('notProfitable')}
          />
        </div>
      </section>
    );
  }

  // ----- Step 7: Schedule -----
  if (step === 7) {
    const months = MONTHS[loc];
    const rows = [
      { id: '__prep', name: t('prep'), start: 1, duration: 1, editable: false, base: null as CropPlan | null },
      ...calc.cropRows.map((r) => ({ id: r.crop.id, name: r.crop.turkishName, start: r.plan.startMonth, duration: r.plan.durationMonths, editable: true, base: r.plan })),
    ];
    return (
      <section>
        {header(<CalendarDays className="h-5 w-5 text-farmLime" />, t('s7Title'))}
        <p className="mb-3 text-sm text-gray-300">{t('s7Hint')}</p>
        {noCrops}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-xs">
            <thead>
              <tr className="text-gray-400">
                <th className="w-40 py-2 text-start">{t('crop')}</th>
                <th className="w-24 py-2">{t('start')}</th>
                <th className="w-16 py-2">{t('months')}</th>
                {months.map((m) => <th key={m} className="py-2 font-normal">{m}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const active = (m: number) => ((m - row.start + 12) % 12) < row.duration;
                return (
                  <tr key={row.id} className="border-t border-[#1B6C1E]/15 text-gray-200">
                    <td className="py-2 pe-2">{row.name}</td>
                    <td className="py-2 pe-1">
                      {row.editable && row.base ? (
                        <select value={row.start} onChange={(e) => updateCrop(row.id, row.base!, { startMonth: Number(e.target.value) })} className={input}>
                          {months.map((m, i) => <option key={m} value={i}>{m}</option>)}
                        </select>
                      ) : <span className="text-gray-500">{months[row.start]}</span>}
                    </td>
                    <td className="py-2 pe-1">
                      {row.editable && row.base ? (
                        <input type="number" min={1} max={12} value={row.duration} onChange={(e) => updateCrop(row.id, row.base!, { durationMonths: Math.min(12, Math.max(1, Number(e.target.value) || 1)) })} className={`${input} text-center`} />
                      ) : <span className="text-gray-500">{row.duration}</span>}
                    </td>
                    {months.map((m, i) => (
                      <td key={m} className="px-0.5 py-2">
                        <div className={`h-4 rounded-sm ${active(i) ? (row.editable ? 'bg-farmGreen' : 'bg-amber-500/70') : 'bg-[#132017]'}`} />
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  // ----- Step 8: Final Review -----
  const sysLabel = t(plan.system);
  return (
    <section className="print:text-black">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white print:text-black">
          <ClipboardCheck className="h-5 w-5 text-farmLime" /> {t('s8Title')}
        </h2>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-md bg-farmGreen px-3 py-2 text-sm font-medium text-white hover:bg-farmDark print:hidden">
          <Printer className="h-4 w-4" /> {t('print')}
        </button>
      </div>
      {!calc.areaKnown && <p className="mb-3 rounded-md border border-amber-500/30 bg-amber-950/30 px-3 py-2 text-xs text-amber-300">{t('noArea')}</p>}
      <div className="grid gap-4 md:grid-cols-2">
        <div className={card}>
          <h3 className="mb-2 text-sm font-semibold text-farmLime">{t('landSec')}</h3>
          <p className="text-sm text-gray-200">{landLabel}</p>
          <p className="mt-1 font-mono text-sm text-gray-300" dir="ltr">{nf.format(calc.areaM2)} m² · {nf1.format(calc.areaDa)} {t('decare')}</p>
          {plan.greenhouse && <p className="mt-1 text-sm text-gray-300">{t('greenhouse')} ✓</p>}
        </div>
        <div className={card}>
          <h3 className="mb-2 text-sm font-semibold text-farmLime">{t('cropsSec')}</h3>
          {crops.length ? (
            <ul className="space-y-0.5 text-sm text-gray-200">
              {calc.cropRows.map((r) => (
                <li key={r.crop.id}>• {r.crop.turkishName} <span className="text-gray-500">({MONTHS[loc][r.plan.startMonth]}, {r.plan.durationMonths} {t('months').toLowerCase()})</span></li>
              ))}
            </ul>
          ) : <p className="text-sm text-amber-300">{t('noCrops')}</p>}
        </div>
        <div className={card}>
          <h3 className="mb-2 text-sm font-semibold text-farmLime">{t('irrigationSec')}</h3>
          <p className="text-sm text-gray-200">{sysLabel} · {t(plan.source)}</p>
          <p className="mt-1 font-mono text-sm text-gray-300" dir="ltr">{nf.format(calc.totalWaterM3)} m³/yr · {nf1.format(calc.peakFlowM3h)} m³/h</p>
        </div>
        <div className={card}>
          <h3 className="mb-2 text-sm font-semibold text-farmLime">{t('s5Title')}</h3>
          <p className="font-mono text-sm text-gray-300" dir="ltr">{nf.format(calc.laborH)} h/yr · {nf1.format(calc.hiredH / 1800)} FTE</p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label={t('startup')} value={money(calc.equipmentTotal)} />
        <Stat label={t('yearly')} value={money(calc.yearlyCost)} />
        <Stat label={t('revenue')} value={money(calc.revenue)} />
        <Stat label={t('yearlyResult')} value={money(calc.result)} accent={calc.result > 0} />
      </div>
      <p className="mt-4 text-xs text-gray-500">{t('disclaimer')}</p>
    </section>
  );
}
