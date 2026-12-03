import React from 'react';
import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import {
  FlaskConical,
  Lightbulb,
  Calculator,
  Box,
  CircuitBoard,
  Microchip,
  Printer,
  Gauge,
  Wrench,
  Factory,
  Code2,
  Sprout,
  Thermometer,
  Droplets,
  Sun,
  Cable,
  Battery,
  Wifi,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Circle,
  Activity,
} from 'lucide-react';
import { LAB_PARTS, LAB_PARTS_TOTAL } from '@/data/lab-parts';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'fa' }, { locale: 'tr' }];
}

type Loc = 'en' | 'fa' | 'tr';
type L = Record<Loc, string>;

const c = {
  badge: { en: 'Technolog Lab · Istanbul', tr: 'Technolog Lab · İstanbul', fa: 'آزمایشگاه تکنولاگ · استانبول' } as L,
  title: {
    en: 'From idea to working prototype — in one small lab',
    tr: 'Fikirden çalışan prototipe — tek bir küçük laboratuvarda',
    fa: 'از ایده تا نمونه اولیه کارا — در یک آزمایشگاه کوچک',
  } as L,
  lead: {
    en: 'Technolog is a founder-led hardware R&D lab. Mechanics, electronics, firmware, control and data are designed and built in-house, so ideas are tested fast on real hardware.',
    tr: 'Technolog, kurucu tarafından yürütülen bir donanım Ar-Ge laboratuvarıdır. Mekanik, elektronik, gömülü yazılım, kontrol ve veri şirket içinde tasarlanıp üretilir; böylece fikirler gerçek donanım üzerinde hızla test edilir.',
    fa: 'تکنولاگ یک آزمایشگاه تحقیق و توسعه سخت‌افزاری است که توسط بنیان‌گذار اداره می‌شود. مکانیک، الکترونیک، فریم‌ور، کنترل و داده به‌صورت داخلی طراحی و ساخته می‌شوند تا ایده‌ها سریع روی سخت‌افزار واقعی تست شوند.',
  } as L,

  workflowTitle: { en: 'How we work', tr: 'Nasıl çalışıyoruz', fa: 'روش کار ما' } as L,
  workflow: [
    { icon: Lightbulb, title: { en: 'Idea & specs', tr: 'Fikir ve şartname', fa: 'ایده و مشخصات' } as L, text: { en: 'Define the real problem, target numbers and constraints.', tr: 'Gerçek problemi, hedef değerleri ve kısıtları belirleme.', fa: 'تعریف مسئله واقعی، اعداد هدف و محدودیت‌ها.' } as L },
    { icon: Calculator, title: { en: 'Calculation', tr: 'Hesaplama', fa: 'محاسبات' } as L, text: { en: 'Process, flow, heat and energy calculations before any part is made.', tr: 'Parça üretilmeden önce proses, akış, ısı ve enerji hesapları.', fa: 'محاسبات فرایند، جریان، حرارت و انرژی پیش از ساخت هر قطعه.' } as L },
    { icon: Box, title: { en: 'CAD design', tr: 'CAD tasarımı', fa: 'طراحی CAD' } as L, text: { en: 'Parts and assemblies in SolidWorks, designed for 3D printing or machining.', tr: 'SolidWorks’te parça ve montajlar; 3D baskı veya işlemeye uygun.', fa: 'قطعات و مونتاژ در SolidWorks، مناسب چاپ سه‌بعدی یا ماشین‌کاری.' } as L },
    { icon: CircuitBoard, title: { en: 'Electronics & PCB', tr: 'Elektronik ve PCB', fa: 'الکترونیک و PCB' } as L, text: { en: 'Schematics and boards in EasyEDA Pro; sensors, drivers and power.', tr: 'EasyEDA Pro’da şema ve kart; sensörler, sürücüler ve güç.', fa: 'شماتیک و برد در EasyEDA Pro؛ حسگرها، درایورها و تغذیه.' } as L },
    { icon: Microchip, title: { en: 'Firmware & control', tr: 'Gömülü yazılım ve kontrol', fa: 'فریم‌ور و کنترل' } as L, text: { en: 'Embedded C on AVR, 8051 and STM; PID loops and RS485 communication.', tr: 'AVR, 8051 ve STM üzerinde gömülü C; PID döngüleri ve RS485 haberleşme.', fa: 'C نهفته روی AVR، 8051 و STM؛ حلقه‌های PID و ارتباط RS485.' } as L },
    { icon: Activity, title: { en: 'Prototype & test', tr: 'Prototip ve test', fa: 'نمونه‌سازی و تست' } as L, text: { en: 'Build, measure, fix, repeat — then field tests in real conditions.', tr: 'Üret, ölç, düzelt, tekrarla — ardından gerçek koşullarda saha testleri.', fa: 'بساز، اندازه بگیر، اصلاح کن، تکرار کن — سپس تست میدانی در شرایط واقعی.' } as L },
  ],

  capTitle: { en: 'Capabilities', tr: 'Yetkinlikler', fa: 'توانمندی‌ها' } as L,
  caps: [
    { icon: Gauge, title: { en: 'Flow & pressure control', tr: 'Akış ve basınç kontrolü', fa: 'کنترل جریان و فشار' } as L, text: { en: 'Proportional valves, mass flow and pressure controllers (Enercrop track record).', tr: 'Oransal valfler, kütlesel debi ve basınç kontrol cihazları (Enercrop deneyimi).', fa: 'شیرهای تناسبی، کنترلرهای دبی جرمی و فشار (سابقه Enercrop).' } as L },
    { icon: Factory, title: { en: 'Process & energy engineering', tr: 'Proses ve enerji mühendisliği', fa: 'مهندسی فرایند و انرژی' } as L, text: { en: 'Years of petrochemical plant experience; Aspen HYSYS; renewable energy.', tr: 'Yılların petrokimya tesis deneyimi; Aspen HYSYS; yenilenebilir enerji.', fa: 'سال‌ها تجربه در مجتمع پتروشیمی؛ Aspen HYSYS؛ انرژی‌های تجدیدپذیر.' } as L },
    { icon: Microchip, title: { en: 'Embedded systems', tr: 'Gömülü sistemler', fa: 'سیستم‌های نهفته' } as L, text: { en: 'Sensor nodes, motor/valve drivers, PID, RS485, battery backup.', tr: 'Sensör modülleri, motor/valf sürücüleri, PID, RS485, batarya yedeği.', fa: 'ماژول‌های حسگر، درایور موتور و شیر، PID، RS485، باتری پشتیبان.' } as L },
    { icon: Printer, title: { en: 'Rapid prototyping', tr: 'Hızlı prototipleme', fa: 'نمونه‌سازی سریع' } as L, text: { en: '3D-printed housings, mechanisms and test rigs in days, not weeks.', tr: 'Haftalar değil günler içinde 3D baskılı kutular, mekanizmalar ve test düzenekleri.', fa: 'بدنه، مکانیزم و تجهیزات تست چاپ سه‌بعدی در چند روز، نه چند هفته.' } as L },
    { icon: Code2, title: { en: 'Software & data', tr: 'Yazılım ve veri', fa: 'نرم‌افزار و داده' } as L, text: { en: 'Dashboards, web tools and data pipelines; 10+ years of algorithmic tools in MQL.', tr: 'Paneller, web araçları ve veri hatları; MQL ile 10+ yıl algoritmik araç deneyimi.', fa: 'داشبورد، ابزار وب و جریان داده؛ بیش از ۱۰ سال ابزار الگوریتمی با MQL.' } as L },
    { icon: Sprout, title: { en: 'Smart agriculture', tr: 'Akıllı tarım', fa: 'کشاورزی هوشمند' } as L, text: { en: 'Greenhouse monitoring and control, crop suitability and farm planning tools.', tr: 'Sera izleme ve kontrol, ürün uygunluğu ve çiftlik planlama araçları.', fa: 'پایش و کنترل گلخانه، ابزار تناسب محصول و برنامه‌ریزی مزرعه.' } as L },
  ],

  equipTitle: { en: 'Lab equipment', tr: 'Laboratuvar ekipmanı', fa: 'تجهیزات آزمایشگاه' } as L,
  equip: [
    { icon: Printer, name: { en: '3D printers', tr: '3D yazıcılar', fa: 'پرینترهای سه‌بعدی' } as L },
    { icon: CircuitBoard, name: { en: 'Soldering & electronics bench', tr: 'Lehimleme ve elektronik tezgâhı', fa: 'میز لحیم‌کاری و الکترونیک' } as L },
    { icon: Activity, name: { en: 'Oscilloscope', tr: 'Osiloskop', fa: 'اسیلوسکوپ' } as L },
    { icon: Gauge, name: { en: 'Multimeters', tr: 'Multimetreler', fa: 'مولتی‌متر' } as L },
    { icon: Battery, name: { en: 'Bench power supply', tr: 'Laboratuvar güç kaynağı', fa: 'منبع تغذیه آزمایشگاهی' } as L },
    { icon: Wrench, name: { en: 'Hand tools', tr: 'El aletleri', fa: 'ابزار دستی' } as L },
  ],
  partsTitle: { en: 'Components in stock', tr: 'Stoktaki bileşenler', fa: 'قطعات موجود' } as L,
  partsNote: {
    en: 'About {n} part types on the shelf — so most prototypes start the same day, without waiting for orders.',
    tr: 'Rafta yaklaşık {n} çeşit parça var — bu yüzden çoğu prototip sipariş beklemeden aynı gün başlar.',
    fa: 'حدود {n} نوع قطعه در قفسه موجود است — بنابراین بیشتر نمونه‌ها همان روز و بدون انتظار برای سفارش شروع می‌شوند.',
  } as L,

  rdTitle: { en: 'Current R&D: Technolog Smart Farm Nodes', tr: 'Güncel Ar-Ge: Technolog Akıllı Tarım Modülleri', fa: 'تحقیق و توسعه فعلی: ماژول‌های مزرعه هوشمند تکنولاگ' } as L,
  rdText: {
    en: 'Standalone sensor and control nodes for greenhouses and farms. Each node measures the climate and soil, controls valves and pumps by itself with PID, and shares data over RS485 with a central server. The data platform learns from real field data to give better irrigation and climate decisions.',
    tr: 'Seralar ve tarlalar için bağımsız sensör ve kontrol modülleri. Her modül iklimi ve toprağı ölçer, valf ve pompaları PID ile kendi başına kontrol eder ve verileri RS485 üzerinden merkezi sunucuyla paylaşır. Veri platformu, daha iyi sulama ve iklim kararları için gerçek saha verisinden öğrenir.',
    fa: 'ماژول‌های مستقل حسگر و کنترل برای گلخانه و مزرعه. هر ماژول اقلیم و خاک را اندازه می‌گیرد، شیرها و پمپ‌ها را خودش با PID کنترل می‌کند و داده را از طریق RS485 با سرور مرکزی به اشتراک می‌گذارد. پلتفرم داده از داده واقعی میدانی یاد می‌گیرد تا تصمیم‌های بهتری برای آبیاری و اقلیم بگیرد.',
  } as L,
  sensorsTitle: { en: 'v1 node', tr: 'v1 modül', fa: 'ماژول نسخه ۱' } as L,
  sensors: [
    { icon: Thermometer, name: { en: 'Air temperature, humidity, pressure', tr: 'Hava sıcaklığı, nem, basınç', fa: 'دما، رطوبت و فشار هوا' } as L },
    { icon: Droplets, name: { en: 'Soil moisture & water level', tr: 'Toprak nemi ve su seviyesi', fa: 'رطوبت خاک و سطح آب' } as L },
    { icon: Sun, name: { en: 'Light & CO₂', tr: 'Işık ve CO₂', fa: 'نور و CO₂' } as L },
    { icon: Gauge, name: { en: 'PID control of solenoid valves & pumps', tr: 'Solenoid valf ve pompaların PID kontrolü', fa: 'کنترل PID شیرهای برقی و پمپ‌ها' } as L },
    { icon: Cable, name: { en: 'RS485 link to master / server', tr: 'Ana birime / sunucuya RS485 bağlantısı', fa: 'اتصال RS485 به سرور' } as L },
    { icon: Battery, name: { en: 'Mains power + ~48 h battery backup', tr: 'Şebeke + ~48 saat batarya yedeği', fa: 'برق شهر + حدود ۴۸ ساعت باتری پشتیبان' } as L },
  ],
  roadmapTitle: { en: 'Roadmap', tr: 'Yol haritası', fa: 'نقشه راه' } as L,
  roadmap: [
    { done: true, text: { en: 'Concept, sensor selection and system architecture', tr: 'Konsept, sensör seçimi ve sistem mimarisi', fa: 'مفهوم، انتخاب حسگر و معماری سیستم' } as L },
    { done: true, text: { en: 'Electronic parts sourced, 3D-printed housings', tr: 'Elektronik parçalar temin edildi, 3D baskılı kutular', fa: 'تأمین قطعات الکترونیکی، بدنه‌های چاپ سه‌بعدی' } as L },
    { done: false, text: { en: 'First custom PCB and firmware', tr: 'İlk özel PCB ve gömülü yazılım', fa: 'اولین PCB اختصاصی و فریم‌ور' } as L },
    { done: false, text: { en: 'Pilot in a test greenhouse (24/7 field trials)', tr: 'Deneme serasında pilot (7/24 saha testleri)', fa: 'پایلوت در گلخانه آزمایشی (تست شبانه‌روزی)' } as L },
    { done: false, text: { en: 'Phone app + data platform', tr: 'Telefon uygulaması + veri platformu', fa: 'اپلیکیشن موبایل + پلتفرم داده' } as L },
    { done: false, text: { en: 'v2: Bluetooth, solar / wind off-grid power', tr: 'v2: Bluetooth, güneş / rüzgâr ile şebekeden bağımsız enerji', fa: 'نسخه ۲: بلوتوث، برق خورشیدی / بادی مستقل از شبکه' } as L },
  ],
  wifiNote: { en: 'Designed for small greenhouses first, then larger farms.', tr: 'Önce küçük seralar, ardından büyük çiftlikler için tasarlandı.', fa: 'ابتدا برای گلخانه‌های کوچک و سپس مزارع بزرگ‌تر طراحی شده است.' } as L,

  researchTitle: { en: 'Earlier research & proposals', tr: 'Önceki araştırmalar ve öneriler', fa: 'تحقیقات و پروپوزال‌های پیشین' } as L,
  researchLead: {
    en: 'Topics studied at Enercrop (2014–2021): literature review, calculations, first designs or technical proposals — not built products.',
    tr: 'Enercrop’ta incelenen konular (2014–2021): literatür taraması, hesaplamalar, ilk tasarımlar veya teknik öneriler — üretilmiş ürünler değil.',
    fa: 'موضوعاتی که در Enercrop بررسی شد (۲۰۱۴ تا ۲۰۲۱): مرور منابع، محاسبات، طرح‌های اولیه یا پروپوزال فنی — نه محصول ساخته‌شده.',
  } as L,
  research: [
    { en: 'Tesla (bladeless) turbine', tr: 'Tesla (kanatsız) türbini', fa: 'توربین تسلا (بدون پره)' },
    { en: 'Compressed-air energy storage (CAES) for small wind', tr: 'Küçük rüzgâr için basınçlı hava enerji depolama (CAES)', fa: 'ذخیره انرژی هوای فشرده (CAES) برای توربین‌های کوچک' },
    { en: 'Water from wind (condensation)', tr: 'Rüzgârdan su (yoğuşma)', fa: 'تولید آب از باد (میعان)' },
    { en: 'Smart irrigation management system (2017)', tr: 'Akıllı sulama yönetim sistemi (2017)', fa: 'سامانه هوشمند مدیریت آبیاری (۲۰۱۷)' },
    { en: 'Android remote monitoring for plant DCS (2016)', tr: 'Tesis DCS için Android uzaktan izleme (2016)', fa: 'پایش از راه دور DCS با اندروید (۲۰۱۶)' },
    { en: 'AVR ambient pressure sensor board', tr: 'AVR ortam basıncı sensör kartı', fa: 'برد حسگر فشار محیط با AVR' },
  ] as L[],
  ctaTitle: { en: 'Work with the lab', tr: 'Laboratuvarla çalışın', fa: 'همکاری با آزمایشگاه' } as L,
  ctaText: {
    en: 'Looking for a pilot greenhouse, a hardware prototype or an engineer who can take a product from idea to test bench?',
    tr: 'Pilot sera, donanım prototipi ya da bir ürünü fikirden test tezgâhına taşıyabilecek bir mühendis mi arıyorsunuz?',
    fa: 'به دنبال گلخانه پایلوت، نمونه اولیه سخت‌افزاری یا مهندسی هستید که محصول را از ایده تا میز تست ببرد؟',
  } as L,
  projectsBtn: { en: 'See projects', tr: 'Projeleri gör', fa: 'مشاهده پروژه‌ها' } as L,
  rdLink: { en: 'Project details', tr: 'Proje detayları', fa: 'جزئیات پروژه' } as L,
  aboutBtn: { en: 'About the founder', tr: 'Kurucu hakkında', fa: 'درباره بنیان‌گذار' } as L,
  farmBtn: { en: 'Build Your Farm', tr: 'Çiftliğini Kur', fa: 'مزرعه‌ات را بساز' } as L,
};

export default async function LabPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = (locale === 'fa' || locale === 'tr' ? locale : 'en') as Loc;
  const isRtl = loc === 'fa';
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const t = (v: L) => v[loc];

  return (
    <div className="relative overflow-hidden bg-black px-4 py-16 text-zinc-100 sm:px-6 lg:px-8" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[140px]" />

      <div className="mx-auto max-w-6xl space-y-20">
        {/* Hero */}
        <section className="mx-auto max-w-3xl space-y-5 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
            <FlaskConical className="h-3.5 w-3.5" /> {t(c.badge)}
          </span>
          <h1 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">{t(c.title)}</h1>
          <p className="text-lg leading-relaxed text-zinc-400">{t(c.lead)}</p>
        </section>

        {/* Workflow */}
        <section className="space-y-8">
          <h2 className="text-2xl font-bold text-white">{t(c.workflowTitle)}</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.workflow.map((w, i) => {
              const Icon = w.icon;
              return (
                <li key={w.title.en} className="relative rounded-xl border border-zinc-800 bg-zinc-950/60 p-5">
                  <span className="absolute end-4 top-4 font-mono text-xs text-zinc-600">0{i + 1}</span>
                  <Icon className="h-5 w-5 text-cyan-400" />
                  <h3 className="mt-3 font-semibold text-zinc-100">{t(w.title)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">{t(w.text)}</p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Current R&D */}
        <section className="rounded-2xl border border-emerald-500/20 bg-emerald-950/15 p-6 sm:p-10">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
            <Sprout className="h-6 w-6 text-emerald-400" /> {t(c.rdTitle)}
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-zinc-300">{t(c.rdText)}</p>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="mb-4 font-mono text-sm uppercase tracking-wider text-emerald-400">{t(c.sensorsTitle)}</h3>
              <ul className="space-y-3">
                {c.sensors.map((s) => {
                  const Icon = s.icon;
                  return (
                    <li key={s.name.en} className="flex items-center gap-3 text-sm text-zinc-300">
                      <Icon className="h-4 w-4 shrink-0 text-emerald-400" /> {t(s.name)}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-mono text-sm uppercase tracking-wider text-emerald-400">{t(c.roadmapTitle)}</h3>
              <ul className="space-y-3">
                {c.roadmap.map((r) => (
                  <li key={r.text.en} className="flex items-start gap-3 text-sm">
                    {r.done ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600" />
                    )}
                    <span className={r.done ? 'text-zinc-200' : 'text-zinc-400'}>{t(r.text)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-center gap-2 text-xs text-zinc-500">
                <Wifi className="h-3.5 w-3.5" /> {t(c.wifiNote)}
              </p>
            </div>
          </div>
          <Link
            href={`/${loc}/projects/technolog-smart-farm-nodes`}
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
          >
            {t(c.rdLink)} <Arrow className="h-4 w-4" />
          </Link>
        </section>

        {/* Capabilities */}
        <section className="space-y-8">
          <h2 className="text-2xl font-bold text-white">{t(c.capTitle)}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.caps.map((cap) => {
              const Icon = cap.icon;
              return (
                <div key={cap.title.en} className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-5 transition-colors hover:border-cyan-500/30">
                  <Icon className="h-5 w-5 text-cyan-400" />
                  <h3 className="mt-3 font-semibold text-zinc-100">{t(cap.title)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">{t(cap.text)}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Equipment + parts */}
        <section className="space-y-8">
          <h2 className="text-2xl font-bold text-white">{t(c.equipTitle)}</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {c.equip.map((e) => {
              const Icon = e.icon;
              return (
                <div key={e.name.en} className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-sm text-zinc-300">
                  <Icon className="h-5 w-5 shrink-0 text-cyan-400" /> {t(e.name)}
                </div>
              );
            })}
          </div>
          {LAB_PARTS.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-mono text-sm uppercase tracking-wider text-cyan-400">{t(c.partsTitle)}</h3>
              <p className="text-sm text-zinc-400">{t(c.partsNote).replace('{n}', String(LAB_PARTS_TOTAL))}</p>
              <div className="grid gap-4 md:grid-cols-2">
                {LAB_PARTS.map((group) => (
                  <div key={group.group.en} className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-5">
                    <h4 className="font-semibold text-zinc-100">{t(group.group)}</h4>
                    <div className="mt-3 flex flex-wrap gap-1.5" dir="ltr">
                      {group.items.map((it) => (
                        <span key={it} className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300">{it}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Earlier research */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">{t(c.researchTitle)}</h2>
          <p className="text-sm text-zinc-400">{t(c.researchLead)}</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {c.research.map((r) => (
              <li key={r.en} className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-300">
                <Lightbulb className="h-4 w-4 shrink-0 text-amber-400" /> {t(r)}
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className="space-y-5 border-t border-zinc-900 pt-12 text-center">
          <h2 className="text-2xl font-bold text-white">{t(c.ctaTitle)}</h2>
          <p className="mx-auto max-w-2xl text-zinc-400">{t(c.ctaText)}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={`/${loc}/about`} className="rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-cyan-400">
              {t(c.aboutBtn)}
            </Link>
            <Link href={`/${loc}/projects`} className="rounded-xl border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 hover:border-cyan-500/50">
              {t(c.projectsBtn)}
            </Link>
            <Link href={`/${loc}/farm-builder`} className="rounded-xl border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 hover:border-emerald-500/50">
              {t(c.farmBtn)}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
