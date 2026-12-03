import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import {
  Download,
  Mail,
  Phone,
  Camera,
  LineChart,
  GraduationCap,
  Briefcase,
  Rocket,
  Cpu,
  FlaskConical,
  Code2,
  Factory,
  Languages,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Sprout,
} from 'lucide-react';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'fa' }, { locale: 'tr' }];
}

type Loc = 'en' | 'fa' | 'tr';
type L = Record<Loc, string>;

const CONTACT = {
  email: 'info@technologhq.com',
  phone: '+90 552 862 15 18',
  phoneHref: 'tel:+905528621518',
  instagram: 'technolog.hq',
  mql5: 'https://www.mql5.com/en/users/pipcrop',
};

const content = {
  badge: { en: 'Founder of Technolog', tr: 'Technolog Kurucusu', fa: 'بنیان‌گذار تکنولاگ' } as L,
  name: { en: 'Mahdi Ebrahimzadeh', tr: 'Mahdi Ebrahimzadeh', fa: 'مهدی ابراهیم‌زاده' } as L,
  role: {
    en: 'Chemical & R&D Engineer · Hardware Product Developer',
    tr: 'Kimya ve Ar-Ge Mühendisi · Donanım Ürün Geliştirici',
    fa: 'مهندس شیمی و تحقیق و توسعه · توسعه‌دهنده محصولات سخت‌افزاری',
  } as L,
  location: { en: 'Istanbul, Türkiye', tr: 'İstanbul, Türkiye', fa: 'استانبول، ترکیه' } as L,
  intro: {
    en: 'I turn engineering ideas into working hardware. I spent years as a senior process engineer in a large petrochemical plant, then founded my own government-certified technology company, where I designed a proportional valve, a mass flow controller and a pressure controller from idea to prototype. Today I build Technolog: smart sensor and control nodes for greenhouses and farms.',
    tr: 'Mühendislik fikirlerini çalışan donanıma dönüştürüyorum. Büyük bir petrokimya tesisinde yıllarca kıdemli proses mühendisi olarak çalıştım, ardından devlet onaylı kendi teknoloji şirketimi kurdum; orada oransal valf, kütlesel debi kontrol cihazı ve basınç kontrol cihazını fikirden prototipe kadar tasarladım. Bugün Technolog’u geliştiriyorum: seralar ve tarlalar için akıllı sensör ve kontrol modülleri.',
    fa: 'من ایده‌های مهندسی را به سخت‌افزار واقعی تبدیل می‌کنم. سال‌ها مهندس ارشد فرایند در یک مجتمع بزرگ پتروشیمی بودم، سپس شرکت فناور و دانش‌بنیان خودم را تأسیس کردم و در آن شیر تناسبی، کنترلر دبی جرمی و کنترلر فشار را از ایده تا نمونه اولیه طراحی کردم. امروز روی تکنولاگ کار می‌کنم: ماژول‌های هوشمند حسگر و کنترل برای گلخانه و مزرعه.',
  } as L,
  cvLabel: { en: 'Download CV', tr: 'Özgeçmişi indir', fa: 'دانلود رزومه' } as L,
  labLabel: { en: 'See the Lab', tr: 'Laboratuvarı gör', fa: 'آزمایشگاه را ببینید' } as L,

  highlightsTitle: { en: 'At a glance', tr: 'Kısaca', fa: 'در یک نگاه' } as L,
  highlights: [
    { value: '6+', label: { en: 'years as a petrochemical process engineer', tr: 'yıl petrokimya proses mühendisliği', fa: 'سال مهندسی فرایند پتروشیمی' } as L },
    { value: '2016', label: { en: 'founded a certified knowledge-based tech company', tr: 'devlet onaylı teknoloji şirketi kuruldu', fa: 'تأسیس شرکت دانش‌بنیان' } as L },
    { value: '3', label: { en: 'flow & pressure control products designed', tr: 'akış ve basınç kontrol ürünü tasarlandı', fa: 'محصول کنترل جریان و فشار طراحی شد' } as L },
    { value: '1st', label: { en: 'in MSc cohort (Renewable Energy)', tr: 'yüksek lisans dönem birincisi', fa: 'رتبه اول دوره کارشناسی ارشد' } as L },
  ],

  storyTitle: { en: 'My story', tr: 'Hikâyem', fa: 'داستان من' } as L,
  story: [
    {
      en: 'I studied Chemical Engineering at Sharif University of Technology and started my career on the plant floor — first as a shift engineer, then for many years as a senior process engineer at Arvand Petrochemical. There I learned how real processes behave: flow, pressure, heat, control loops and what happens when they fail.',
      tr: 'Sharif Teknoloji Üniversitesi’nde Kimya Mühendisliği okudum ve kariyerime sahada başladım — önce vardiya mühendisi, ardından uzun yıllar Arvand Petrokimya’da kıdemli proses mühendisi olarak. Orada gerçek proseslerin nasıl davrandığını öğrendim: akış, basınç, ısı, kontrol döngüleri ve bunlar arızalandığında ne olduğu.',
      fa: 'در دانشگاه صنعتی شریف مهندسی شیمی خواندم و کارم را در سایت صنعتی شروع کردم — ابتدا مهندس شیفت و سپس سال‌ها مهندس ارشد فرایند در پتروشیمی اروند. آنجا یاد گرفتم فرایندهای واقعی چطور رفتار می‌کنند: جریان، فشار، حرارت، حلقه‌های کنترلی و اینکه وقتی از کار می‌افتند چه می‌شود.',
    } as L,
    {
      en: 'After an MSc in Renewable Energy Engineering (ranked 1st in my cohort), I founded Tadbir Sazeh Enerji Yekta (brand: Enercrop) in 2016. Within about three months it was approved as a government knowledge-based company in advanced machinery. I designed the mechanics in SolidWorks, the PCBs in EasyEDA, and the firmware and PID control on AVR and STM microcontrollers myself.',
      tr: 'Yenilenebilir Enerji Mühendisliği yüksek lisansımı dönem birincisi olarak tamamladıktan sonra, 2016’da Tadbir Sazeh Enerji Yekta’yı (marka: Enercrop) kurdum. Yaklaşık üç ay içinde ileri makine teknolojisi alanında devlet onaylı bilgi tabanlı şirket statüsü aldı. Mekanik tasarımı SolidWorks’te, PCB’leri EasyEDA’da, gömülü yazılımı ve PID kontrolü AVR ve STM mikrodenetleyiciler üzerinde kendim yaptım.',
      fa: 'پس از کارشناسی ارشد مهندسی انرژی‌های تجدیدپذیر (با رتبه اول دوره)، در سال ۲۰۱۶ شرکت تدبیر سازه انرژی یکتا (برند Enercrop) را تأسیس کردم که در حدود سه ماه به‌عنوان شرکت دانش‌بنیان در حوزه ماشین‌آلات پیشرفته تأیید شد. طراحی مکانیک در SolidWorks، طراحی برد در EasyEDA و فریم‌ور و کنترل PID روی میکروکنترلرهای AVR و STM را خودم انجام دادم.',
    } as L,
    {
      en: 'Now based in Istanbul, I combine everything I know — process engineering, control hardware, embedded software and data — in Technolog: modular, AI-ready sensor and control nodes for greenhouses and farms, tested in real field conditions. In parallel, I have 10+ years of experience building trading tools in MQL and Pine Script for international clients.',
      tr: 'Şu anda İstanbul’da yaşıyorum ve bildiğim her şeyi — proses mühendisliği, kontrol donanımı, gömülü yazılım ve veri — Technolog’da birleştiriyorum: seralar ve tarlalar için gerçek saha koşullarında test edilen, modüler ve yapay zekâya hazır sensör ve kontrol modülleri. Buna paralel olarak, uluslararası müşteriler için MQL ve Pine Script ile 10 yılı aşkın trading aracı geliştirme deneyimim var.',
      fa: 'اکنون در استانبول زندگی می‌کنم و هرچه آموخته‌ام — مهندسی فرایند، سخت‌افزار کنترلی، نرم‌افزار نهفته و داده — را در تکنولاگ به کار می‌گیرم: ماژول‌های حسگر و کنترل ماژولار و آماده هوش مصنوعی برای گلخانه و مزرعه که در شرایط واقعی تست می‌شوند. هم‌زمان بیش از ۱۰ سال تجربه ساخت ابزارهای معاملاتی با MQL و Pine Script برای مشتریان بین‌المللی دارم.',
    } as L,
  ],

  timelineTitle: { en: 'Career timeline', tr: 'Kariyer zaman çizelgesi', fa: 'مسیر شغلی' } as L,
  timeline: [
    {
      period: '2021 – now',
      icon: Sprout,
      title: { en: 'Founder — Technolog', tr: 'Kurucu — Technolog', fa: 'بنیان‌گذار — تکنولاگ' } as L,
      text: {
        en: 'Smart farm sensor & control nodes, small hardware products (Minimal lamp, 3D-printed wind turbine), farm-planning web tools.',
        tr: 'Akıllı tarım sensör ve kontrol modülleri, küçük donanım ürünleri (Minimal lamba, 3D baskılı rüzgâr türbini), çiftlik planlama web araçları.',
        fa: 'ماژول‌های حسگر و کنترل مزرعه هوشمند، محصولات سخت‌افزاری کوچک (چراغ مینیمال، توربین بادی چاپ سه‌بعدی)، ابزارهای وب برنامه‌ریزی مزرعه.',
      } as L,
    },
    {
      period: '2016 – 2022',
      icon: Rocket,
      title: { en: 'Founder & Managing Director — Enercrop', tr: 'Kurucu ve Genel Müdür — Enercrop', fa: 'بنیان‌گذار و مدیرعامل — Enercrop' } as L,
      text: {
        en: 'Government-certified knowledge-based company. Mini proportional valve (MVP), mass flow controller and pressure controller prototypes.',
        tr: 'Devlet onaylı bilgi tabanlı şirket. Mini oransal valf (MVP), kütlesel debi kontrol cihazı ve basınç kontrol cihazı prototipleri.',
        fa: 'شرکت دانش‌بنیان. شیر تناسبی کوچک (MVP) و نمونه‌های اولیه کنترلر دبی جرمی و کنترلر فشار.',
      } as L,
    },
    {
      period: '2013 – 2015',
      icon: GraduationCap,
      title: { en: 'MSc, Renewable Energy Engineering', tr: 'Yüksek Lisans, Yenilenebilir Enerji', fa: 'کارشناسی ارشد مهندسی انرژی‌های تجدیدپذیر' } as L,
      text: {
        en: 'Materials and Energy Research Center — ranked 1st in cohort.',
        tr: 'Malzeme ve Enerji Araştırma Merkezi — dönem birincisi.',
        fa: 'پژوهشگاه مواد و انرژی — رتبه اول دوره.',
      } as L,
    },
    {
      period: '2007 – 2013',
      icon: Factory,
      title: { en: 'Senior Process Engineer — Arvand Petrochemical', tr: 'Kıdemli Proses Mühendisi — Arvand Petrokimya', fa: 'مهندس ارشد فرایند — پتروشیمی اروند' } as L,
      text: {
        en: 'Monitoring, troubleshooting and optimization of petrochemical units; process simulation with Aspen HYSYS.',
        tr: 'Petrokimya ünitelerinde izleme, arıza analizi ve optimizasyon; Aspen HYSYS ile proses simülasyonu.',
        fa: 'پایش، عیب‌یابی و بهینه‌سازی واحدهای پتروشیمی؛ شبیه‌سازی فرایند با Aspen HYSYS.',
      } as L,
    },
    {
      period: '2005 – 2006',
      icon: Briefcase,
      title: { en: 'Shift Engineer — Margarin Edible Oil Co.', tr: 'Vardiya Mühendisi — Margarin Bitkisel Yağ', fa: 'مهندس شیفت — شرکت روغن نباتی مارگارین' } as L,
      text: {
        en: 'Production shifts, operators and process parameters.',
        tr: 'Üretim vardiyaları, operatörler ve proses parametreleri.',
        fa: 'مدیریت شیفت تولید، اپراتورها و پارامترهای فرایند.',
      } as L,
    },
    {
      period: 'BSc',
      icon: GraduationCap,
      title: { en: 'BSc, Chemical Engineering', tr: 'Lisans, Kimya Mühendisliği', fa: 'کارشناسی مهندسی شیمی' } as L,
      text: {
        en: 'Sharif University of Technology.',
        tr: 'Sharif Teknoloji Üniversitesi.',
        fa: 'دانشگاه صنعتی شریف.',
      } as L,
    },
  ],

  skillsTitle: { en: 'What I work with', tr: 'Çalıştığım alanlar', fa: 'حوزه‌های تخصصی' } as L,
  skills: [
    {
      icon: Factory,
      title: { en: 'Process & Energy', tr: 'Proses ve Enerji', fa: 'فرایند و انرژی' } as L,
      items: ['Aspen HYSYS', 'Mass & energy balance', 'Troubleshooting', 'Renewable energy'],
    },
    {
      icon: Cpu,
      title: { en: 'Hardware & Control', tr: 'Donanım ve Kontrol', fa: 'سخت‌افزار و کنترل' } as L,
      items: ['SolidWorks', 'EasyEDA Pro (PCB)', 'AVR · 8051 · STM', 'PID · RS485', '3D printing'],
    },
    {
      icon: Code2,
      title: { en: 'Software & Data', tr: 'Yazılım ve Veri', fa: 'نرم‌افزار و داده' } as L,
      items: ['Embedded C (CodeVision)', 'MQL4/5 · 4.9★ freelancer', '30+ Pine Scripts', 'Web tools (Next.js)'],
    },
  ],
  languagesTitle: { en: 'Languages', tr: 'Diller', fa: 'زبان‌ها' } as L,
  languages: {
    en: 'Persian (fluent) · Turkish (fluent) · English (professional)',
    tr: 'Farsça (akıcı) · Türkçe (akıcı) · İngilizce (profesyonel)',
    fa: 'فارسی (مسلط) · ترکی (مسلط) · انگلیسی (حرفه‌ای)',
  } as L,

  nowTitle: { en: 'What I’m building now', tr: 'Şu an geliştirdiğim', fa: 'آنچه اکنون می‌سازم' } as L,
  nowText: {
    en: 'Technolog smart farm nodes: standalone sensor and control modules (air temperature/humidity/pressure, soil moisture, water level, CO₂, light) that drive valves and pumps with PID control, link over RS485, and feed a data platform that learns from real greenhouse data. Parts and 3D-printed housings are ready; the first PCB is next.',
    tr: 'Technolog akıllı tarım modülleri: hava sıcaklığı/nem/basınç, toprak nemi, su seviyesi, CO₂ ve ışık ölçen; PID kontrolle valf ve pompaları süren; RS485 ile bağlanan ve gerçek sera verisinden öğrenen bir veri platformuna bilgi gönderen bağımsız modüller. Parçalar ve 3D baskılı kutular hazır; sıradaki adım ilk PCB.',
    fa: 'ماژول‌های مزرعه هوشمند تکنولاگ: ماژول‌های مستقل حسگر و کنترل (دما/رطوبت/فشار هوا، رطوبت خاک، سطح آب، CO₂ و نور) که شیرها و پمپ‌ها را با کنترل PID می‌رانند، از طریق RS485 به هم وصل می‌شوند و داده را به پلتفرمی می‌فرستند که از داده واقعی گلخانه یاد می‌گیرد. قطعات و بدنه‌های چاپ سه‌بعدی آماده‌اند؛ گام بعدی ساخت اولین PCB است.',
  } as L,
  farmBuilderLabel: { en: 'Try Build Your Farm', tr: 'Çiftliğini Kur’u dene', fa: 'مزرعه‌ات را بساز' } as L,

  contactTitle: { en: 'Contact', tr: 'İletişim', fa: 'تماس' } as L,
  contactText: {
    en: 'Open to engineering roles (R&D, product development, process) and to partners for Technolog pilots.',
    tr: 'Mühendislik pozisyonlarına (Ar-Ge, ürün geliştirme, proses) ve Technolog pilot projeleri için iş birliklerine açığım.',
    fa: 'آماده همکاری در موقعیت‌های مهندسی (تحقیق و توسعه، توسعه محصول، فرایند) و با شرکا برای پروژه‌های آزمایشی تکنولاگ.',
  } as L,
};

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const loc = (locale === 'fa' || locale === 'tr' ? locale : 'en') as Loc;
  const isRtl = loc === 'fa';
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const t = (v: L) => v[loc];
  const cvPrimary = loc === 'tr' ? 'TR' : 'EN';
  const cvSecondary = cvPrimary === 'TR' ? 'EN' : 'TR';

  return (
    <div className="relative overflow-hidden bg-black px-4 py-16 text-zinc-100 sm:px-6 lg:px-8" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="pointer-events-none absolute left-1/2 top-40 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="mx-auto max-w-5xl space-y-20">
        {/* Hero */}
        <section className="grid items-center gap-10 md:grid-cols-[220px_1fr]">
          <div className="mx-auto w-44 md:w-full">
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-[0_0_40px_rgba(6,182,212,0.15)]">
              <Image src="/mahdi.jpg" alt={t(content.name)} width={473} height={480} className="h-auto w-full object-cover" priority />
            </div>
          </div>
          <div className="space-y-5 text-center md:text-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-400">
              {t(content.badge)}
            </span>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">{t(content.name)}</h1>
            <p className="text-base font-medium text-cyan-300 sm:text-lg">{t(content.role)}</p>
            <p className="flex items-center justify-center gap-1.5 text-sm text-zinc-500 md:justify-start">
              <MapPin className="h-4 w-4" /> {t(content.location)}
            </p>
            <p className="leading-relaxed text-zinc-300">{t(content.intro)}</p>
            <div className="flex flex-wrap justify-center gap-3 pt-2 md:justify-start">
              <a
                href={`/cv/Mahdi-Ebrahimzadeh-CV-${cvPrimary}.pdf`}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-400"
              >
                <Download className="h-4 w-4" /> {t(content.cvLabel)} ({cvPrimary})
              </a>
              <a
                href={`/cv/Mahdi-Ebrahimzadeh-CV-${cvSecondary}.pdf`}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <Download className="h-4 w-4" /> {cvSecondary}
              </a>
              <Link
                href={`/${loc}/lab`}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
              >
                <FlaskConical className="h-4 w-4" /> {t(content.labLabel)}
              </Link>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section aria-label={t(content.highlightsTitle)} className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {content.highlights.map((h) => (
            <div key={h.value} className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-5 text-center">
              <div className="font-mono text-3xl font-bold text-cyan-400" dir="ltr">{h.value}</div>
              <div className="mt-2 text-xs leading-snug text-zinc-400">{t(h.label)}</div>
            </div>
          ))}
        </section>

        {/* Story */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-white">{t(content.storyTitle)}</h2>
          {content.story.map((p, i) => (
            <p key={i} className="leading-relaxed text-zinc-300">{t(p)}</p>
          ))}
        </section>

        {/* Timeline */}
        <section className="space-y-8">
          <h2 className="text-2xl font-bold text-white">{t(content.timelineTitle)}</h2>
          <ol className="relative space-y-8 border-s border-zinc-800 ps-8">
            {content.timeline.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.period + item.title.en} className="relative">
                  <span className="absolute -start-[49px] flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-cyan-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="font-mono text-xs text-cyan-400" dir="ltr">{item.period}</div>
                  <h3 className="mt-1 text-base font-semibold text-zinc-100">{t(item.title)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">{t(item.text)}</p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Skills */}
        <section className="space-y-8">
          <h2 className="text-2xl font-bold text-white">{t(content.skillsTitle)}</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {content.skills.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title.en} className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-5">
                  <Icon className="h-5 w-5 text-cyan-400" />
                  <h3 className="mt-3 font-semibold text-zinc-100">{t(s.title)}</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5" dir="ltr">
                    {s.items.map((it) => (
                      <span key={it} className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300">{it}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="flex items-center gap-2 text-sm text-zinc-400">
            <Languages className="h-4 w-4 text-cyan-400" />
            <span className="font-medium text-zinc-200">{t(content.languagesTitle)}:</span> {t(content.languages)}
          </p>
        </section>

        {/* Now */}
        <section className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-xl font-bold text-white">
            <Sprout className="h-5 w-5 text-emerald-400" /> {t(content.nowTitle)}
          </h2>
          <p className="mt-3 leading-relaxed text-zinc-300">{t(content.nowText)}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={`/${loc}/lab`} className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300">
              {t(content.labLabel)} <Arrow className="h-4 w-4" />
            </Link>
            <Link href={`/${loc}/farm-builder`} className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300">
              {t(content.farmBuilderLabel)} <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Contact */}
        <section className="space-y-5 border-t border-zinc-900 pt-12">
          <h2 className="text-2xl font-bold text-white">{t(content.contactTitle)}</h2>
          <p className="text-zinc-400">{t(content.contactText)}</p>
          <div className="grid gap-3 sm:grid-cols-2" dir="ltr">
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-sm text-zinc-200 hover:border-cyan-500/40">
              <Mail className="h-5 w-5 text-cyan-400" /> {CONTACT.email}
            </a>
            <a href={CONTACT.phoneHref} className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-sm text-zinc-200 hover:border-cyan-500/40">
              <Phone className="h-5 w-5 text-cyan-400" /> {CONTACT.phone}
            </a>
            <a href={`https://instagram.com/${CONTACT.instagram}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-sm text-zinc-200 hover:border-cyan-500/40">
              <Camera className="h-5 w-5 text-cyan-400" /> @{CONTACT.instagram}
            </a>
            <a href={CONTACT.mql5} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-sm text-zinc-200 hover:border-cyan-500/40">
              <LineChart className="h-5 w-5 text-cyan-400" /> MQL5 · pipcrop
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
