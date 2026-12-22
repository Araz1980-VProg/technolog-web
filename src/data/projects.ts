// Hardware / process-engineering phases (used by the existing projects).
export type HardwarePhaseKey =
  | 'ai_research'
  | 'concept'
  | 'simulation'
  | 'cad_design'
  | 'electronics'
  | 'firmware'
  | 'prototyping'
  | 'industrial_scale'
  | 'field_testing';

// Software / AI product phases.
export type SoftwarePhaseKey =
  | 'market_research'
  | 'architecture_design'
  | 'core_backend'
  | 'ai_pipeline_rag'
  | 'ui_integration'
  | 'evaluation_qa'
  | 'deployment_scale';

export type PhaseKey = HardwarePhaseKey | SoftwarePhaseKey;

export type PhaseStatus = 'pending' | 'in_progress' | 'completed';

export interface ProgressStep {
  name: string;      // نام مرحله، مثلا "R&D"
  percentage: number; // 0-100
  color: string;      // کد رنگ
}

export interface ProjectPhase {
  key: PhaseKey;
  progress: number;
  status: PhaseStatus;
}

// interfaces
export interface Feasibility {
  estimatedCost: string; // مثلاً "High", "Low", یا مقدار عددی
  marketReadiness: 'concept' | 'prototype' | 'pilot' | 'industrial'; 
  roiPotential: string; // پتانسیل بازگشت سرمایه
  notes: string; // تحلیل مختصر و مفید
}

export interface CategoryMeta {
  id: string;
  label: {
    en: string;
    fa: string;
    tr: string;
  };
}

export type LocalizedText = { fa: string; en: string; tr: string };

export interface Bottleneck {
  task: string | LocalizedText; // plain string (legacy, English) or trilingual text
  isSolved: boolean; // اگر ایده نهایی شده باشد true
}

export interface Resource {
  title: string;
  url: string;
}

export type MediaContent =
  | { type: 'youtube' | 'instagram'; id: string }
  | { type: 'image' | 'video'; url: string; alt?: string; caption?: LocalizedText };

export const PROJECT_CATEGORIES: CategoryMeta[] = [
  // شاخه‌های اصلی فنی
  { id: "mechatronics", label: { fa: "مکاترونیک و رباتیک", en: "Mechatronics & Robotics", tr: "Mekatronik ve Robotik" } },
  { id: "ai", label: { fa: "هوش مصنوعی", en: "Artificial Intelligence", tr: "Yapay Zeka" } },
  { id: "software", label: { fa: "نرم‌افزار و اپلیکیشن", en: "Software & Apps", tr: "Yazılım ve Uygulama" } },
  { id: "3d-printing", label: { fa: "پرینت ۳بعدی و نمونه‌سازی", en: "3D Printing & Prototyping", tr: "3D Baskı ve Prototipleme" } },
  
  // حوزه‌های کاربردی
  { id: "aerospace", label: { fa: "هوا-فضا", en: "Aerospace", tr: "Havacılık ve Uzay" } },
  { id: "home_appliances", label: { fa: "لوازم خانگی", en: "Home Appliances", tr: "Ev Aletleri" } },
  { id: "workshop_tools", label: { fa: "لوازم کارگاهی", en: "Workshop Tools", tr: "Atölye Ekipmanları" } },
  { id: "energy_generation", label: { fa: "تولید انرژی", en: "Energy Generation", tr: "Enerji Üretimi" } },
  { id: "energy_storage", label: { fa: "ذخیره انرژی", en: "Energy Storage", tr: "Enerji Depolama" } },
  { id: "microcontroller", label: { fa: "میکروکنترلر و امبدد", en: "Microcontrollers & Embedded", tr: "Mikrodenetleyici" } },
  { id: "wind_turbine", label: { fa: "توربین بادی", en: "Wind Turbines", tr: "Rüzgar Türbini" } },
  { id: "pump_compressor", label: { fa: "پمپ و کمپرسور", en: "Pumps & Compressors", tr: "Pompa ve Kompresör" } },
  { id: "pet_supplies", label: { fa: "لوازم حیوانات", en: "Pet Supplies", tr: "Evcil Hayvan Ürünleri" } },
  { id: "woodworking", label: { fa: "صنایع چوب", en: "Woodworking", tr: "Ahşap İşleri" } },
  { id: "flow_control", label: { fa: "کنترل جریان و فشار", en: "Flow & Pressure Control", tr: "Akış ve Basınç Kontrolü" } },
  { id: "agritech", label: { fa: "کشاورزی هوشمند", en: "Smart Agriculture", tr: "Akıllı Tarım" } },
  { id: "process_engineering", label: { fa: "مهندسی و کنترل فرآیند", en: "Process Engineering & Control", tr: "Proses Mühendisliği ve Kontrol" } },
  { id: "environment", label: { fa: "محیط زیست و آب", en: "Environment & Water", tr: "Çevre ve Su" } },
  { id: "lighting", label: { fa: "روشنایی", en: "Lighting", tr: "Aydınlatma" } },
  { id: "toys_fun", label: { fa: "اسباب بازی و سرگرمی", en: "Toys & Gadgets", tr: "Oyuncak ve Hobi" } },
  { id: "trading", label: { fa: "ابزارهای معامله‌گری", en: "Trading Tools", tr: "Alım Satım Araçları" } },
];

export interface Project {
  slug: string;
  /** Set when the project has its own page outside /projects, e.g. "/technolog-link". */
  path?: string;
  categories: string[];
  title: { fa: string; en: string; tr: string };
  summary: { fa: string; en: string; tr: string };
  tags: string[];
  phases?: ProjectPhase[];
  // فیلدهای جدید:
  bottlenecks?: Bottleneck[];
  resources?: Resource[];
  media?: MediaContent[];
  thumbnail?: string; // small card image on the projects list
  feasibility?: Feasibility; // بخش جدید
  /** Store or download buttons shown under the summary (e.g. "Buy for MT4"). */
  buyLinks?: { label: LocalizedText; platform: string; url: string }[];
  /** Button to another page of this site, shown after the buy buttons. */
  relatedPage?: { label: LocalizedText; note: LocalizedText; path: string };
  /** Longer step-by-step write-up shown on the project page. */
  details?: { title: LocalizedText; body: LocalizedText }[];
}

export const projectPath = (p: Project) => p.path ?? `/projects/${p.slug}`;

export const ALL_UTILITY_LINKS = [
  { platform: "MetaTrader 4", url: "https://www.mql5.com/en/market/product/220123", label: { en: "Buy for MT4", fa: "خرید نسخه MT4", tr: "MT4 için satın al" } },
  { platform: "MetaTrader 5", url: "https://www.mql5.com/en/market/product/220127", label: { en: "Buy for MT5", fa: "خرید نسخه MT5", tr: "MT5 için satın al" } }
];

export const projects: Project[] = [
  {
    slug: "technolog-smart-farm-nodes",
    thumbnail: "/images/projects/thumbs/technolog-smart-farm-nodes-sq.jpg",
    categories: ["agritech", "microcontroller", "mechatronics", "ai"],
    title: {
      en: "Technolog Smart Farm Nodes",
      fa: "ماژول‌های مزرعه هوشمند تکنولاگ",
      tr: "Technolog Akıllı Tarım Modülleri"
    },
    summary: {
      en: "Modular, plug-and-play sensor and control nodes for greenhouses and farms. Each node measures air temperature, humidity and pressure, soil moisture, water level, CO2 and light, and drives solenoid valves and small pumps with PID control. Nodes link over RS485 to a master/server, run on mains power with about 48 h battery backup, and feed a data platform that learns from real field data. A phone app works as a second, portable station. Later versions add Bluetooth, solar/wind off-grid power and more control outputs.",
      fa: "ماژول‌های حسگر و کنترل ماژولار و «وصل کن و کار کن» برای گلخانه و مزرعه. هر ماژول دما، رطوبت و فشار هوا، رطوبت خاک، سطح آب، CO2 و نور را اندازه می‌گیرد و شیرهای برقی و پمپ‌های کوچک را با کنترل PID می‌راند. ماژول‌ها از طریق RS485 به سرور وصل می‌شوند، با برق شهر و حدود ۴۸ ساعت باتری پشتیبان کار می‌کنند و داده را به پلتفرمی می‌فرستند که از داده واقعی میدانی یاد می‌گیرد. اپلیکیشن موبایل نقش ایستگاه دوم و قابل‌حمل را دارد. نسخه‌های بعدی بلوتوث، برق خورشیدی/بادی و خروجی‌های کنترلی بیشتر خواهند داشت.",
      tr: "Seralar ve tarlalar için modüler, tak-çalıştır sensör ve kontrol modülleri. Her modül hava sıcaklığı, nem ve basıncı, toprak nemini, su seviyesini, CO2 ve ışığı ölçer; solenoid valfleri ve küçük pompaları PID kontrolle sürer. Modüller RS485 ile ana sunucuya bağlanır, şebeke elektriği ve yaklaşık 48 saatlik batarya yedeğiyle çalışır ve gerçek saha verisinden öğrenen bir veri platformunu besler. Telefon uygulaması ikinci, taşınabilir istasyon görevi görür. Sonraki sürümler Bluetooth, güneş/rüzgâr ile şebekeden bağımsız enerji ve daha fazla kontrol çıkışı ekleyecek."
    },
    tags: ["IoT", "PID", "RS485", "Sensors", "AVR / STM", "Greenhouse", "Data Platform"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 80, status: "in_progress" },
      { key: "electronics", progress: 40, status: "in_progress" },
      { key: "firmware", progress: 20, status: "in_progress" },
      { key: "prototyping", progress: 0, status: "pending" },
      { key: "field_testing", progress: 0, status: "pending" }
    ],
    bottlenecks: [
      { task: { en: "First custom PCB for the node", fa: "ساخت اولین برد PCB اختصاصی ماژول", tr: "Modül için ilk özel PCB" }, isSolved: false },
      { task: { en: "3D-printed node housings", fa: "بدنه‌های چاپ سه‌بعدی ماژول‌ها", tr: "3D baskılı modül kutuları" }, isSolved: true },
      { task: { en: "Test greenhouse for 24/7 field trials", fa: "گلخانه آزمایشی برای تست شبانه‌روزی", tr: "7/24 saha testi için deneme serası" }, isSolved: false }
    ],
    media: [
      { type: "image", url: "/images/projects/farm-node-sensor-arm.jpg", alt: "Farm node sensor arm", caption: { en: "Wall/post-mounted sensor arm with vented sensor cage (SolidWorks)", fa: "بازوی سنسور نصب روی دیوار/پایه با محفظه سنسور تهویه‌دار (سالیدورکس)", tr: "Duvar/direk montajlı sensör kolu ve havalandırmalı sensör kafesi (SolidWorks)" } },
      { type: "image", url: "/images/projects/farm-node-hanging-sensor.jpg", alt: "Hanging farm sensor node", caption: { en: "Hanging air sensor node for greenhouses (SolidWorks)", fa: "ماژول سنسور هوای آویز برای گلخانه (سالیدورکس)", tr: "Seralar için asılı hava sensörü modülü (SolidWorks)" } },
      { type: "image", url: "/images/projects/farm-node-soil-probe.jpg", alt: "Soil probe farm node", caption: { en: "Soil probe node: sensor head with stake for soil moisture (SolidWorks)", fa: "ماژول پراب خاک: سر سنسور با میله برای رطوبت خاک (سالیدورکس)", tr: "Toprak probu modülü: toprak nemi için kazıklı sensör başlığı (SolidWorks)" } }
    ]
  },
  {
    slug: "enercrop-mini-proportional-valve",
    thumbnail: "/images/projects/thumbs/enercrop-mini-proportional-valve-sq.jpg",
    categories: ["flow_control", "mechatronics", "microcontroller"],
    title: {
      en: "Enercrop Mini Proportional Valve (V13901NC)",
      fa: "شیر تناسبی کوچک Enercrop (V13901NC)",
      tr: "Enercrop Mini Oransal Valf (V13901NC)"
    },
    summary: {
      en: "A compact, normally-closed electrical proportional valve designed at Enercrop, a government-certified knowledge-based company. Mechanics were designed in SolidWorks, and the drive electronics and control logic were developed in-house. The valve reached MVP stage and became the core actuator for Enercrop's mass flow and pressure controllers.",
      fa: "یک شیر تناسبی الکتریکی کوچک و نرمال‌بسته که در شرکت دانش‌بنیان Enercrop طراحی شد. طراحی مکانیک در SolidWorks و الکترونیک درایو و منطق کنترل به‌صورت داخلی توسعه یافت. این شیر به مرحله MVP رسید و عملگر اصلی کنترلرهای دبی جرمی و فشار Enercrop شد.",
      tr: "Devlet onaylı bilgi tabanlı şirket Enercrop’ta tasarlanan, normalde kapalı kompakt bir elektrikli oransal valf. Mekanik tasarım SolidWorks’te yapıldı; sürücü elektroniği ve kontrol mantığı şirket içinde geliştirildi. Valf MVP aşamasına ulaştı ve Enercrop’un kütlesel debi ve basınç kontrol cihazlarının ana aktüatörü oldu."
    },
    tags: ["SolidWorks", "Proportional Valve", "Solenoid", "Flow Control", "MVP"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "electronics", progress: 100, status: "completed" },
      { key: "prototyping", progress: 100, status: "completed" },
      { key: "field_testing", progress: 60, status: "in_progress" },
      { key: "industrial_scale", progress: 0, status: "pending" }
    ],
    media: [
      {
        type: "image",
        url: "/images/projects/enercrop-proportional-valve.jpg",
        alt: "Enercrop electrical proportional valve with spec sheet",
        caption: { en: "Built valve and its main specs", fa: "شیر ساخته‌شده و مشخصات اصلی", tr: "Üretilen valf ve temel özellikleri" }
      },
      {
        type: "video",
        url: "/videos/enercrop-proportional-valve.mp4",
        alt: "Real proportional valve video",
        caption: { en: "The real valve on video", fa: "ویدیوی شیر واقعی", tr: "Gerçek valfin videosu" }
      },
      {
        type: "image",
        url: "/images/projects/valve-flow-curve.jpg",
        alt: "Valve flow curve",
        caption: { en: "Measured flow vs. opening (opening / closing, air)", fa: "دبی اندازه‌گیری‌شده بر حسب درصد بازشدگی (باز و بسته شدن، هوا)", tr: "Açıklığa göre ölçülen debi (açılma / kapanma, hava)" }
      },
      {
        type: "image",
        url: "/images/projects/valve-datasheet.jpg",
        alt: "V13901NC / V13902NC datasheet",
        caption: { en: "Datasheet: V13901NC / V13902NC", fa: "دیتاشیت V13901NC / V13902NC", tr: "Veri sayfası: V13901NC / V13902NC" }
      },
      {
        type: "image",
        url: "/images/projects/valve-package.jpg",
        alt: "Valve packaging design",
        caption: { en: "Product box design (dieline)", fa: "طراحی جعبه محصول", tr: "Ürün kutusu tasarımı" }
      }
    ]
  },
  {
    slug: "enercrop-mass-flow-controller",
    thumbnail: "/images/projects/thumbs/enercrop-mass-flow-controller-sq.jpg",
    categories: ["flow_control", "microcontroller", "mechatronics"],
    title: {
      en: "Mass Flow Controller (MFC) Prototype",
      fa: "نمونه اولیه کنترلر دبی جرمی (MFC)",
      tr: "Kütlesel Debi Kontrol Cihazı (MFC) Prototipi"
    },
    summary: {
      en: "A gas mass flow controller prototype built at Enercrop around the in-house proportional valve: flow sensing, a microcontroller-based PID loop and custom electronics in one compact unit. Mechanics, PCB (EasyEDA) and firmware (AVR / STM) were all developed in-house.",
      fa: "نمونه اولیه کنترلر دبی جرمی گاز که در Enercrop بر پایه شیر تناسبی داخلی ساخته شد: سنجش جریان، حلقه PID مبتنی بر میکروکنترلر و الکترونیک اختصاصی در یک واحد فشرده. مکانیک، برد (EasyEDA) و فریم‌ور (AVR / STM) همگی به‌صورت داخلی توسعه یافتند.",
      tr: "Enercrop’ta şirket içi oransal valf üzerine kurulan gaz kütlesel debi kontrol cihazı prototipi: akış ölçümü, mikrodenetleyici tabanlı PID döngüsü ve özel elektronik tek bir kompakt ünitede. Mekanik, PCB (EasyEDA) ve gömülü yazılım (AVR / STM) şirket içinde geliştirildi."
    },
    tags: ["MFC", "PID", "EasyEDA", "AVR", "STM32", "Gas Flow"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "electronics", progress: 100, status: "completed" },
      { key: "firmware", progress: 100, status: "completed" },
      { key: "prototyping", progress: 100, status: "completed" },
      { key: "field_testing", progress: 30, status: "in_progress" }
    ],
    media: [
      {
        type: "image",
        url: "/images/projects/mfc-board-in-case.jpg",
        alt: "MFC board in its case",
        caption: { en: "Final board in its 3D-printed case", fa: "برد نهایی در قاب پرینت سه‌بعدی", tr: "3D baskı kutusunda son kart" }
      },
      {
        type: "image",
        url: "/images/projects/controller-sensor-block.jpg",
        alt: "Machined sensor block",
        caption: { en: "Machined flow/pressure sensor block", fa: "بلوک حسگر ماشین‌کاری‌شده", tr: "İşlenmiş sensör bloğu" }
      },
      {
        type: "image",
        url: "/images/projects/controller-board-prototype.jpg",
        alt: "First controller board prototype",
        caption: { en: "First controller board prototype (Ethernet, HX711, driver)", fa: "نخستین نمونه برد کنترلر (اترنت، HX711، درایور)", tr: "İlk kontrol kartı prototipi (Ethernet, HX711, sürücü)" }
      },
      {
        type: "image",
        url: "/images/projects/mfc-pcb-altium.jpg",
        alt: "PCB design in Altium",
        caption: { en: "PCB design (Altium): STM, AD7793, HX711, Ethernet, microSD", fa: "طراحی PCB در Altium", tr: "Altium’da PCB tasarımı" }
      },
      {
        type: "image",
        url: "/images/projects/mfc-pcb-closeup.jpg",
        alt: "Assembled PCB close-up",
        caption: { en: "Assembled board close-up", fa: "نمای نزدیک برد مونتاژشده", tr: "Monte edilmiş kart yakın çekim" }
      },
      {
        type: "image",
        url: "/images/projects/controller-display-ui.jpg",
        alt: "Web display page",
        caption: { en: "Built-in web software — live display", fa: "نرم‌افزار وب داخلی — صفحه نمایش زنده", tr: "Dahili web yazılımı — canlı ekran" }
      },
      {
        type: "image",
        url: "/images/projects/controller-settings-ui.jpg",
        alt: "Web settings page",
        caption: { en: "Web software — settings (PID, relay, 4–20 mA, memory card)", fa: "نرم‌افزار وب — تنظیمات (PID، رله، ۴–۲۰ میلی‌آمپر، کارت حافظه)", tr: "Web yazılımı — ayarlar (PID, röle, 4–20 mA, hafıza kartı)" }
      },
      {
        type: "image",
        url: "/images/projects/mfc-calibration-ui.jpg",
        alt: "Calibration page",
        caption: { en: "Web software — calibration tables", fa: "نرم‌افزار وب — جدول‌های کالیبراسیون", tr: "Web yazılımı — kalibrasyon tabloları" }
      }
    ]
  },
  {
    slug: "enercrop-pressure-controller",
    thumbnail: "/images/projects/thumbs/enercrop-pressure-controller-sq.jpg",
    categories: ["flow_control", "microcontroller"],
    title: {
      en: "Electronic Pressure Controller Prototype",
      fa: "نمونه اولیه کنترلر الکترونیکی فشار",
      tr: "Elektronik Basınç Kontrol Cihazı Prototipi"
    },
    summary: {
      en: "A closed-loop electronic pressure controller prototype from Enercrop. A pressure sensor feeds a microcontroller PID loop that drives the in-house proportional valve to hold a set pressure.",
      fa: "نمونه اولیه کنترلر فشار الکترونیکی حلقه‌بسته از Enercrop. حسگر فشار داده را به حلقه PID میکروکنترلر می‌دهد که شیر تناسبی داخلی را برای ثابت نگه داشتن فشار تنظیمی می‌راند.",
      tr: "Enercrop’un kapalı döngü elektronik basınç kontrol cihazı prototipi. Basınç sensörü, ayarlanan basıncı korumak için şirket içi oransal valfi süren mikrodenetleyici PID döngüsünü besler."
    },
    tags: ["Pressure Control", "PID", "Embedded C", "Sensors"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "electronics", progress: 100, status: "completed" },
      { key: "firmware", progress: 100, status: "completed" },
      { key: "prototyping", progress: 100, status: "completed" },
      { key: "field_testing", progress: 20, status: "in_progress" }
    ],
    media: [
      {
        type: "image",
        url: "/images/projects/mpc-render-specs.jpg",
        alt: "PC13901 render and specs",
        caption: { en: "PC13901 render and main specs", fa: "رندر و مشخصات اصلی PC13901", tr: "PC13901 render ve temel özellikler" }
      },
      {
        type: "image",
        url: "/images/projects/mpc-drawing-front.jpg",
        alt: "Assembly drawing front",
        caption: { en: "Assembly drawing — front", fa: "نقشه مونتاژ — جلو", tr: "Montaj çizimi — ön" }
      },
      {
        type: "image",
        url: "/images/projects/mpc-drawing-back.jpg",
        alt: "Assembly drawing back",
        caption: { en: "Assembly drawing — back", fa: "نقشه مونتاژ — پشت", tr: "Montaj çizimi — arka" }
      },
      {
        type: "image",
        url: "/images/projects/controller-board-prototype.jpg",
        alt: "First controller board prototype",
        caption: { en: "First controller board prototype (Ethernet, HX711, driver)", fa: "نخستین نمونه برد کنترلر (اترنت، HX711، درایور)", tr: "İlk kontrol kartı prototipi (Ethernet, HX711, sürücü)" }
      },
      {
        type: "image",
        url: "/images/projects/controller-sensor-block.jpg",
        alt: "Machined sensor block",
        caption: { en: "Machined flow/pressure sensor block", fa: "بلوک حسگر ماشین‌کاری‌شده", tr: "İşlenmiş sensör bloğu" }
      },
      {
        type: "image",
        url: "/images/projects/controller-display-ui.jpg",
        alt: "Web display page",
        caption: { en: "Built-in web software — live display", fa: "نرم‌افزار وب داخلی — صفحه نمایش زنده", tr: "Dahili web yazılımı — canlı ekran" }
      },
      {
        type: "image",
        url: "/images/projects/controller-settings-ui.jpg",
        alt: "Web settings page",
        caption: { en: "Web software — settings (PID, relay, 4–20 mA, memory card)", fa: "نرم‌افزار وب — تنظیمات (PID، رله، ۴–۲۰ میلی‌آمپر، کارت حافظه)", tr: "Web yazılımı — ayarlar (PID, röle, 4–20 mA, hafıza kartı)" }
      }
    ]
  },
  {
    slug: "industrial-pressure-transmitter",
    thumbnail: "/images/projects/thumbs/industrial-pressure-transmitter-sq.jpg",
    categories: ["mechatronics", "flow_control"],
    title: {
      en: "Industrial Pressure Transmitter — Mechanical Design",
      fa: "ترانسمیتر فشار صنعتی — طراحی مکانیکی",
      tr: "Endüstriyel Basınç Transmitteri — Mekanik Tasarım"
    },
    summary: {
      en: "A field pressure transmitter designed at Enercrop (2016) as part of our own line of process instruments, next to the flow and pressure controllers. In SolidWorks I designed the full housing: a two-chamber body with threaded, gripped end caps for the electronics and wiring sides, a top window/display seat, a cable entry, and a long stem with a sensor cap that carries the pressure element into the process. The design reached the complete CAD assembly stage.",
      fa: "یک ترانسمیتر فشار میدانی که در Enercrop (۲۰۱۶) به‌عنوان بخشی از خط ابزاردقیق فرآیندی خودمان، در کنار کنترلرهای فلو و فشار، طراحی شد. در SolidWorks بدنه کامل را طراحی کردم: بدنه دومحفظه‌ای با درپوش‌های رزوه‌ای آج‌دار برای سمت الکترونیک و سیم‌کشی، محل نمایشگر/پنجره در بالا، ورودی کابل و یک ساقه بلند با درپوش سنسور که المان فشار را وارد فرآیند می‌کند. طراحی تا مرحله مونتاژ کامل CAD پیش رفت.",
      tr: "Enercrop’ta (2016) akış ve basınç kontrol cihazlarının yanında kendi proses enstrümanları hattımızın parçası olarak tasarlanan bir saha basınç transmitteri. SolidWorks’te tüm gövdeyi tasarladım: elektronik ve kablolama tarafları için dişli, tırtıklı kapaklı iki bölmeli gövde, üstte pencere/ekran yuvası, kablo girişi ve basınç elemanını prosese taşıyan sensör kapaklı uzun bir gövde çubuğu. Tasarım tam CAD montaj aşamasına ulaştı."
    },
    tags: ["SolidWorks", "Pressure Transmitter", "Instrumentation", "Product Design"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "electronics", progress: 0, status: "pending" },
      { key: "prototyping", progress: 0, status: "pending" }
    ],
    media: [
      {
        type: "image",
        url: "/images/projects/pressure-transmitter-cad.jpg",
        alt: "Pressure transmitter CAD assembly",
        caption: { en: "SolidWorks assembly — body, caps, stem and sensor cap", fa: "مونتاژ SolidWorks — بدنه، درپوش‌ها، ساقه و درپوش سنسور", tr: "SolidWorks montajı — gövde, kapaklar, çubuk ve sensör kapağı" }
      }
    ]
  },
  {
    slug: "windcrop-urban-wind-turbine",
    thumbnail: "/images/projects/thumbs/windcrop-urban-wind-turbine-sq.jpg",
    categories: ["wind_turbine", "energy_generation", "mechatronics"],
    title: {
      en: "Windcrop 2–5 kW Urban Wind Turbine (HAWT)",
      fa: "توربین بادی شهری ۲ تا ۵ کیلووات Windcrop (محور افقی)",
      tr: "Windcrop 2–5 kW Kentsel Rüzgâr Türbini (Yatay Eksenli)"
    },
    summary: {
      en: "A small horizontal-axis wind turbine for homes and small businesses, developed at Enercrop under the Windcrop brand. Design targets: 2–5 kW rated power, 3–6 polyamide/fiber blades of 3.2–6 m, a direct-drive axial-flux permanent-magnet generator (48–72 poles, 100–300 rpm, 120–240 V), cut-in wind 1–1.5 m/s, cut-out 25 m/s and survival 35 m/s, plus remote monitoring of wind, weather and turbine data. The complete nacelle, hub, rotor and tail were designed and refined in SolidWorks through four versions (V1 → 2 kW → 5 kW V3 → optimized V4), and a 5 kW industrial-scale proposal was submitted to a national renewable-energy technology program.",
      fa: "یک توربین بادی کوچک محور افقی برای منازل و کسب‌وکارهای کوچک که در Enercrop با برند Windcrop توسعه یافت. اهداف طراحی: توان نامی ۲ تا ۵ کیلووات، ۳ تا ۶ پره پلی‌آمید/الیاف به طول ۳٫۲ تا ۶ متر، ژنراتور آهنربای دائم شار محوری با درایو مستقیم (۴۸ تا ۷۲ قطب، ۱۰۰ تا ۳۰۰ دور بر دقیقه، ۱۲۰ تا ۲۴۰ ولت)، سرعت باد شروع ۱ تا ۱٫۵، قطع ۲۵ و تحمل ۳۵ متر بر ثانیه، همراه با پایش از راه دور داده‌های باد، هوا و توربین. ناسل، هاب، روتور و دم به‌طور کامل در SolidWorks طی چهار نسخه (V1 ← ۲ کیلووات ← ۵ کیلووات V3 ← نسخه بهینه V4) طراحی و اصلاح شد و طرح ۵ کیلوواتی در مقیاس صنعتی به ستاد توسعه فناوری انرژی‌های تجدیدپذیر ارائه شد.",
      tr: "Enercrop’ta Windcrop markasıyla geliştirilen, evler ve küçük işletmeler için küçük bir yatay eksenli rüzgâr türbini. Tasarım hedefleri: 2–5 kW nominal güç, 3,2–6 m uzunluğunda 3–6 adet poliamid/elyaf kanat, doğrudan tahrikli eksenel akılı sabit mıknatıslı jeneratör (48–72 kutup, 100–300 d/dk, 120–240 V), 1–1,5 m/s devreye girme, 25 m/s durma ve 35 m/s dayanım rüzgâr hızı; ayrıca rüzgâr, hava ve türbin verilerinin uzaktan izlenmesi. Nasel, göbek, rotor ve kuyruk SolidWorks’te dört sürümde (V1 → 2 kW → 5 kW V3 → optimize V4) eksiksiz tasarlanıp iyileştirildi ve 5 kW endüstriyel ölçekli bir öneri ulusal bir yenilenebilir enerji teknoloji programına sunuldu."
    },
    tags: ["HAWT", "BEM", "SolidWorks", "Axial-Flux PMSG", "MATLAB GA", "ANSYS Maxwell", "CNC"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "simulation", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "prototyping", progress: 30, status: "in_progress" }
    ],
    details: [
      {
        title: { en: "1. Targets and specification", fa: "۱. اهداف و مشخصات", tr: "1. Hedefler ve teknik özellikler" },
        body: {
          en: "We started from what a small owner needs on a rooftop or a farm: a turbine that starts in very light wind and still survives storms. The Windcrop UWT13907 spec sheet fixed the targets: two sizes with 1 kW and 5 kW rated power, start-up at 1 m/s, rated wind 6.5 m/s (1 kW) and 8 m/s (5 kW), working up to 25 m/s, ambient −25 to +65 °C, tower height 9–18 m, 3-phase AC output at 120/240 V, steel / stainless / aluminium body and fiber-blend polymer blades.",
          fa: "از نیاز یک مالک کوچک روی بام یا مزرعه شروع کردیم: توربینی که در باد خیلی ضعیف راه بیفتد و در طوفان هم سالم بماند. برگه مشخصات Windcrop UWT13907 اهداف را تعیین کرد: دو اندازه با توان نامی ۱ و ۵ کیلووات، شروع چرخش از ۱ متر بر ثانیه، باد نامی ۶٫۵ (۱ کیلووات) و ۸ متر بر ثانیه (۵ کیلووات)، کارکرد تا ۲۵ متر بر ثانیه، دمای محیط ۲۵− تا ۶۵+ درجه، ارتفاع دکل ۹ تا ۱۸ متر، خروجی سه‌فاز ۱۲۰/۲۴۰ ولت، بدنه فولادی/استیل/آلومینیومی و پره از پلیمر الیاف‌دار.",
          tr: "Bir çatıda veya çiftlikte küçük bir kullanıcının ihtiyacından yola çıktık: çok hafif rüzgârda dönmeye başlayan ve fırtınaya dayanan bir türbin. Windcrop UWT13907 teknik föyü hedefleri belirledi: 1 kW ve 5 kW nominal güçte iki boy, 1 m/s’de kalkış, nominal rüzgâr 6,5 m/s (1 kW) ve 8 m/s (5 kW), 25 m/s’ye kadar çalışma, −25 / +65 °C ortam, 9–18 m kule yüksekliği, 120/240 V 3 fazlı AC çıkış, çelik / paslanmaz / alüminyum gövde ve elyaf takviyeli polimer kanatlar."
        }
      },
      {
        title: { en: "2. Rotor aerodynamics (BEM model)", fa: "۲. آیرودینامیک روتور (مدل BEM)", tr: "2. Rotor aerodinamiği (BEM modeli)" },
        body: {
          en: "The blades were sized with our own Blade Element Momentum (BEM) spreadsheet. The blade is split into 20 sections; for each section the local tip-speed ratio, relative wind angle, chord and twist are calculated, and the induction factors are iterated until thrust and torque balance. Lift/drag data of low-Reynolds airfoils (SG6043, SG6042, and the Bergey BW-3 for comparison) were curve-fitted against Reynolds number so every section uses the right polar. We plotted the power coefficient Cp against tip-speed ratio λ for several blade sets and picked the one with the widest high-Cp plateau. The 5 kW design point is 6 m/s with Cp ≈ 0.445.",
          fa: "پره‌ها با جدول محاسباتی BEM (تئوری المان پره و مومنتوم) که خودمان ساختیم ابعاددهی شدند. پره به ۲۰ مقطع تقسیم می‌شود؛ برای هر مقطع نسبت سرعت نوک محلی، زاویه باد نسبی، طول وتر و زاویه پیچش محاسبه و ضرایب القایی تا تعادل نیروی رانش و گشتاور تکرار می‌شوند. داده‌های لیفت و درگ ایرفویل‌های رینولدز پایین (SG6043، SG6042 و برای مقایسه Bergey BW-3) بر حسب عدد رینولدز برازش شدند تا هر مقطع منحنی درست را استفاده کند. ضریب توان Cp را بر حسب نسبت سرعت نوک λ برای چند طرح پره رسم کردیم و طرحی را انتخاب کردیم که پهن‌ترین ناحیه Cp بالا را داشت. نقطه طراحی نسخه ۵ کیلووات، باد ۶ متر بر ثانیه با Cp حدود ۰٫۴۴۵ است.",
          tr: "Kanatlar kendi geliştirdiğimiz Kanat Elemanı Momentum (BEM) tablosuyla boyutlandırıldı. Kanat 20 kesite bölünür; her kesit için yerel uç hız oranı, bağıl rüzgâr açısı, veter ve burulma hesaplanır, itki ve tork dengelenene kadar indüksiyon faktörleri yinelenir. Düşük Reynolds kanat profillerinin (SG6043, SG6042 ve karşılaştırma için Bergey BW-3) kaldırma/sürükleme verileri Reynolds sayısına göre eğri uydurularak her kesitin doğru polar eğriyi kullanması sağlandı. Birkaç kanat seti için güç katsayısı Cp’yi uç hız oranı λ’ya göre çizdik ve en geniş yüksek Cp bölgesine sahip olanı seçtik. 5 kW tasarım noktası 6 m/s ve Cp ≈ 0,445’tir."
        }
      },
      {
        title: { en: "3. Blade, hub and nacelle CAD", fa: "۳. طراحی CAD پره، هاب و ناسل", tr: "3. Kanat, göbek ve nasel CAD tasarımı" },
        body: {
          en: "The BEM chord and twist tables were turned into a 6 m blade in SolidWorks by lofting the airfoil sections along the span, with a smooth root transition to the hub flange. Around it we designed the hub, the streamlined ribbed nacelle (the ribs stiffen the shell and guide air for cooling), the yaw shaft and the tail. Over four versions (V1 → 2 kW → 5 kW V3 → optimized V4) the parts were simplified for machining and assembly, and a full assembly animation was made to check motion and clearances.",
          fa: "جدول‌های طول وتر و پیچش حاصل از BEM در SolidWorks با لافت کردن مقاطع ایرفویل در طول پره به یک پره ۶ متری تبدیل شد، با انتقال نرم ریشه به فلنج هاب. پیرامون آن هاب، ناسل آیرودینامیک شیاردار (شیارها پوسته را مستحکم می‌کنند و هوا را برای خنک‌کاری هدایت می‌کنند)، محور چرخش (yaw) و دم طراحی شد. طی چهار نسخه (V1 ← ۲ کیلووات ← ۵ کیلووات V3 ← نسخه بهینه V4) قطعات برای ماشین‌کاری و مونتاژ ساده‌تر شدند و یک انیمیشن مونتاژ کامل برای بررسی حرکت و فاصله‌ها ساخته شد.",
          tr: "BEM’den çıkan veter ve burulma tabloları, kanat profili kesitleri açıklık boyunca loft edilerek SolidWorks’te 6 m’lik bir kanada dönüştürüldü; kökte göbek flanşına yumuşak bir geçiş yapıldı. Çevresinde göbek, nervürlü aerodinamik nasel (nervürler kabuğu güçlendirir ve soğutma havasını yönlendirir), yön (yaw) mili ve kuyruk tasarlandı. Dört sürüm boyunca (V1 → 2 kW → 5 kW V3 → optimize V4) parçalar işleme ve montaj için sadeleştirildi; hareketi ve boşlukları kontrol etmek için tam montaj animasyonu hazırlandı."
        }
      },
      {
        title: { en: "4. Direct-drive axial-flux generator", fa: "۴. ژنراتور شار محوری با درایو مستقیم", tr: "4. Doğrudan tahrikli eksenel akılı jeneratör" },
        body: {
          en: "To avoid a gearbox, the rotor drives an axial-flux permanent-magnet generator directly at about 200 rpm. Its geometry was found with our MATLAB design app: an analytical model (magnet field, air gap, coil fill factor, back-EMF, losses, voltage regulation) wrapped in a genetic-algorithm search with constraints on power, voltage, efficiency and mass. A typical run for the 500 W module reached 93.5 % efficiency at 200 rpm with about 17 kg of active material (Ø300 mm outer diameter). The best candidates were then rebuilt in ANSYS Maxwell 3D and solved as transient FEM models to check flux, induced voltage and losses.",
          fa: "برای حذف گیربکس، روتور مستقیماً یک ژنراتور آهنربای دائم شار محوری را با حدود ۲۰۰ دور بر دقیقه می‌چرخاند. هندسه آن با نرم‌افزار طراحی خودمان در MATLAB به دست آمد: یک مدل تحلیلی (میدان آهنربا، فاصله هوایی، ضریب پرشدگی کویل، ولتاژ القایی، تلفات، تنظیم ولتاژ) همراه با جست‌وجوی الگوریتم ژنتیک با قیود توان، ولتاژ، راندمان و جرم. یک اجرای نمونه برای ماژول ۵۰۰ واتی به راندمان ۹۳٫۵٪ در ۲۰۰ دور با حدود ۱۷ کیلوگرم مواد فعال رسید (قطر بیرونی ۳۰۰ میلی‌متر). بهترین گزینه‌ها سپس در ANSYS Maxwell 3D بازسازی و به‌صورت المان محدود گذرا حل شدند تا شار، ولتاژ القایی و تلفات بررسی شود.",
          tr: "Dişli kutusundan kaçınmak için rotor, eksenel akılı sabit mıknatıslı bir jeneratörü yaklaşık 200 d/dk’da doğrudan döndürür. Geometrisi kendi MATLAB tasarım uygulamamızla bulundu: güç, gerilim, verim ve kütle kısıtlarıyla genetik algoritma aramasına sarılmış analitik bir model (mıknatıs alanı, hava aralığı, bobin doluluk faktörü, endüklenen gerilim, kayıplar, gerilim regülasyonu). 500 W modül için tipik bir çalıştırma, yaklaşık 17 kg aktif malzemeyle (Ø300 mm dış çap) 200 d/dk’da %93,5 verime ulaştı. En iyi adaylar ANSYS Maxwell 3D’de yeniden kurulup geçici rejim FEM ile çözülerek akı, endüklenen gerilim ve kayıplar kontrol edildi."
        }
      },
      {
        title: { en: "5. Choosing the generator layout", fa: "۵. انتخاب آرایش ژنراتور", tr: "5. Jeneratör yerleşiminin seçimi" },
        body: {
          en: "Two layouts were compared at 200 rpm. Type 1 (Ø200/340 mm, 96 magnets, 18 coils) gave 1.37 kW at 91 % efficiency and 40 Hz. Type 2 (Ø152/252 mm, 32 magnets, 96 coils) gave 1.64 kW at 90.5 % and 53 Hz, with far less magnet mass (0.71 kg vs 4.26 kg) and a smaller diameter, for almost the same total mass (≈19 kg). Both are modular, so stacking modules scales the machine from 1 kW to 5 kW. Type 2 was chosen for lower magnet cost and a more compact nacelle.",
          fa: "دو آرایش در ۲۰۰ دور مقایسه شد. نوع اول (قطر ۲۰۰/۳۴۰ میلی‌متر، ۹۶ آهنربا، ۱۸ کویل) توان ۱٫۳۷ کیلووات با راندمان ۹۱٪ و فرکانس ۴۰ هرتز داد. نوع دوم (قطر ۱۵۲/۲۵۲ میلی‌متر، ۳۲ آهنربا، ۹۶ کویل) توان ۱٫۶۴ کیلووات با راندمان ۹۰٫۵٪ و ۵۳ هرتز داد، با جرم آهنربای بسیار کمتر (۰٫۷۱ در برابر ۴٫۲۶ کیلوگرم) و قطر کوچک‌تر، در حالی که جرم کل تقریباً برابر بود (حدود ۱۹ کیلوگرم). هر دو ماژولار هستند، پس با روی هم گذاشتن ماژول‌ها ماشین از ۱ تا ۵ کیلووات بزرگ می‌شود. نوع دوم به خاطر هزینه کمتر آهنربا و ناسل جمع‌وجورتر انتخاب شد.",
          tr: "200 d/dk’da iki yerleşim karşılaştırıldı. Tip 1 (Ø200/340 mm, 96 mıknatıs, 18 bobin) %91 verim ve 40 Hz ile 1,37 kW verdi. Tip 2 (Ø152/252 mm, 32 mıknatıs, 96 bobin) %90,5 verim ve 53 Hz ile 1,64 kW verdi; çok daha az mıknatıs kütlesi (0,71 kg’a karşı 4,26 kg) ve daha küçük çapla, neredeyse aynı toplam kütlede (≈19 kg). İkisi de modülerdir; modüller üst üste eklenerek makine 1 kW’tan 5 kW’a büyütülür. Daha düşük mıknatıs maliyeti ve daha kompakt nasel için Tip 2 seçildi."
        }
      },
      {
        title: { en: "6. Manufacturing the first parts", fa: "۶. ساخت نخستین قطعات", tr: "6. İlk parçaların üretimi" },
        body: {
          en: "The 5 kW nacelle casing was CNC-machined from aluminium as two shells, the tail vane was cut from sheet with the Windcrop logo, and the stator coil frame was 3D-printed to test coil winding and fit. These parts proved that the CAD could be produced in local workshops. Full assembly and field testing of the turbine are the next step.",
          fa: "پوسته ناسل ۵ کیلوواتی به صورت دو نیمه از آلومینیوم با CNC ماشین‌کاری شد، باله دم با لوگوی Windcrop از ورق برش خورد و قاب کویل استاتور برای آزمایش سیم‌پیچی و جاافتادن، با پرینت سه‌بعدی ساخته شد. این قطعات نشان داد که طرح CAD در کارگاه‌های داخلی قابل ساخت است. مونتاژ کامل و تست میدانی توربین گام بعدی است.",
          tr: "5 kW nasel gövdesi alüminyumdan iki kabuk halinde CNC’de işlendi, kuyruk kanadı Windcrop logosuyla saçtan kesildi ve stator bobin çerçevesi sarım ve oturmayı denemek için 3D yazıcıda basıldı. Bu parçalar CAD tasarımının yerel atölyelerde üretilebildiğini gösterdi. Türbinin tam montajı ve saha testi bir sonraki adımdır."
        }
      }
    ],
    media: [
      {
        type: "image",
        url: "/images/projects/windcrop-uwt13907-specs.jpg",
        alt: "UWT13907 spec sheet (1 kW / 5 kW)",
        caption: { en: "UWT13907 spec sheet (1 kW / 5 kW)", fa: "برگه مشخصات UWT13907 (۱ و ۵ کیلووات)", tr: "UWT13907 teknik föyü (1 kW / 5 kW)" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-rotor-nacelle-cad.jpg",
        alt: "Rotor and nacelle in SolidWorks",
        caption: { en: "Rotor and nacelle in SolidWorks", fa: "روتور و ناسل در SolidWorks", tr: "SolidWorks’te rotor ve nasel" }
      },
      {
        type: "video",
        url: "/videos/windcrop-assembly-animation.mp4",
        alt: "Full assembly animation",
        caption: { en: "Full assembly animation", fa: "انیمیشن مونتاژ کامل", tr: "Tam montaj animasyonu" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-bem-spreadsheet.jpg",
        alt: "BEM blade design spreadsheet (Cp–λ curves)",
        caption: { en: "BEM blade design spreadsheet (Cp–λ curves)", fa: "جدول طراحی پره به روش BEM (منحنی Cp–λ)", tr: "BEM kanat tasarım tablosu (Cp–λ eğrileri)" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-airfoil-polars.jpg",
        alt: "Airfoil lift/drag polars used in the study",
        caption: { en: "Airfoil lift/drag polars used in the study", fa: "منحنی‌های لیفت و درگ ایرفویل‌های بررسی‌شده", tr: "Çalışmada kullanılan kanat profili polarları" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-blade-cad.jpg",
        alt: "6 m blade lofted in SolidWorks",
        caption: { en: "6 m blade lofted in SolidWorks", fa: "پره ۶ متری لافت‌شده در SolidWorks", tr: "SolidWorks’te loft edilmiş 6 m kanat" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-generator-maxwell.jpg",
        alt: "Axial-flux generator model in ANSYS Maxwell 3D",
        caption: { en: "Axial-flux generator model in ANSYS Maxwell 3D", fa: "مدل ژنراتور شار محوری در ANSYS Maxwell 3D", tr: "ANSYS Maxwell 3D’de eksenel akılı jeneratör modeli" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-generator-transient.jpg",
        alt: "Transient FEM solve of one pole segment",
        caption: { en: "Transient FEM solve of one pole segment", fa: "حل المان محدود گذرای یک قطاع قطب", tr: "Bir kutup diliminin geçici rejim FEM çözümü" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-generator-comparison.jpg",
        alt: "Type 1 vs Type 2 generator comparison",
        caption: { en: "Type 1 vs Type 2 generator comparison", fa: "مقایسه ژنراتور نوع اول و دوم", tr: "Tip 1 ve Tip 2 jeneratör karşılaştırması" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-stator-frame-3dprint.jpg",
        alt: "3D-printed stator coil frame",
        caption: { en: "3D-printed stator coil frame", fa: "قاب کویل استاتور با پرینت سه‌بعدی", tr: "3D baskı stator bobin çerçevesi" }
      },
      {
        type: "video",
        url: "/videos/windcrop-nacelle-cnc.mp4",
        alt: "5 kW nacelle casing on the CNC",
        caption: { en: "5 kW nacelle casing on the CNC", fa: "ماشین‌کاری پوسته ناسل ۵ کیلووات با CNC", tr: "5 kW nasel gövdesi CNC’de" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-nacelle-cnc.jpg",
        alt: "Nacelle shell being machined",
        caption: { en: "Nacelle shell being machined", fa: "پوسته ناسل در حال ماشین‌کاری", tr: "İşlenen nasel kabuğu" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-nacelle-machined.jpg",
        alt: "Machined aluminium nacelle",
        caption: { en: "Machined aluminium nacelle", fa: "ناسل آلومینیومی ماشین‌کاری‌شده", tr: "İşlenmiş alüminyum nasel" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-nacelle-half-shell.jpg",
        alt: "Nacelle half shell with inner ribs",
        caption: { en: "Nacelle half shell with inner ribs", fa: "نیم‌پوسته ناسل با تقویت‌های داخلی", tr: "İç nervürlü nasel yarım kabuğu" }
      },
      {
        type: "image",
        url: "/images/projects/windcrop-tail-vane.jpg",
        alt: "Tail vane cut from sheet with the Windcrop logo",
        caption: { en: "Tail vane cut from sheet with the Windcrop logo", fa: "باله دم برش‌خورده از ورق با لوگوی Windcrop", tr: "Windcrop logolu saçtan kesilmiş kuyruk kanadı" }
      }
    ]
  },
  {
    slug: "windcrop-remote-monitoring",
    thumbnail: "/images/projects/thumbs/windcrop-remote-monitoring-sq.jpg",
    categories: ["wind_turbine", "microcontroller", "software"],
    title: {
      en: "Windcrop Remote Monitoring System & Android App",
      fa: "سامانه پایش از راه دور Windcrop و اپلیکیشن اندروید",
      tr: "Windcrop Uzaktan İzleme Sistemi ve Android Uygulaması"
    },
    summary: {
      en: "An add-on designed for the Windcrop HAWT: an electronic telemetry board on the turbine plus an Android app. It reports ambient conditions (temperature, pressure, humidity, wind speed, solar irradiation), turbine condition (rotor speed, nacelle temperature, elevation, efficiency) and energy (online production, stored energy, daily capacity factor), with a downloadable daily report. It was aimed at two markets: villa owners who want to watch their turbine live on their phone, and year-long wind-measurement stations for planning future wind farms. The concept, sensor selection and first industrial board design were done and the app screens were designed; because its added cost is small, the plan was to build it in from the first turbine, later adding generator phase control for maximum power.",
      fa: "افزونه‌ای که برای توربین Windcrop طراحی شد: یک برد الکترونیکی تله‌متری روی توربین به همراه اپلیکیشن اندروید. شرایط محیطی (دما، فشار، رطوبت، سرعت باد، تابش خورشید)، وضعیت توربین (دور روتور، دمای ناسل، ارتفاع، راندمان) و انرژی (تولید آنلاین، انرژی ذخیره‌شده، ضریب ظرفیت روزانه) را گزارش می‌کند و گزارش روزانه قابل دانلود دارد. دو بازار هدف داشت: صاحبان ویلا که می‌خواهند کارکرد توربین را زنده روی موبایل ببینند، و ایستگاه‌های پایش یک‌ساله باد برای برنامه‌ریزی مزارع بادی آینده. طراحی مفهومی، انتخاب حسگرها و طراحی اولیه برد صنعتی انجام و صفحات اپلیکیشن طراحی شد؛ چون هزینه افزوده آن کم است، قرار بود از اولین توربین روی آن نصب شود و بعدها کنترل فازهای ژنراتور برای استحصال حداکثر توان هم اضافه شود.",
      tr: "Windcrop yatay eksenli türbin için tasarlanan bir eklenti: türbin üzerinde elektronik bir telemetri kartı ve bir Android uygulaması. Ortam koşullarını (sıcaklık, basınç, nem, rüzgâr hızı, güneş ışınımı), türbin durumunu (rotor devri, nasel sıcaklığı, rakım, verim) ve enerjiyi (anlık üretim, depolanan enerji, günlük kapasite faktörü) raporlar; günlük rapor indirilebilir. İki pazar hedeflendi: türbinini telefonundan canlı izlemek isteyen villa sahipleri ve gelecekteki rüzgâr çiftliklerini planlamak için yıl boyu ölçüm yapan rüzgâr istasyonları. Konsept, sensör seçimi ve ilk endüstriyel kart tasarımı tamamlandı, uygulama ekranları tasarlandı; ek maliyeti düşük olduğundan ilk türbinden itibaren takılması, ileride maksimum güç için jeneratör faz kontrolünün eklenmesi planlandı."
    },
    tags: ["Telemetry", "Android", "IoT", "Wind Measurement", "Embedded"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "electronics", progress: 40, status: "in_progress" },
      { key: "ui_integration", progress: 50, status: "in_progress" },
      { key: "prototyping", progress: 0, status: "pending" }
    ],
    media: [
      {
        type: "image",
        url: "/images/projects/windcrop-monitoring-phone.jpg",
        alt: "Windcrop online monitoring app screen",
        caption: { en: "App screen design — ambient, turbine and energy data", fa: "طراحی صفحه اپلیکیشن — داده‌های محیط، توربین و انرژی", tr: "Uygulama ekran tasarımı — ortam, türbin ve enerji verileri" }
      }
    ]
  },
  {
    slug: "axial-flux-generator-design-app",
    thumbnail: "/images/projects/thumbs/axial-flux-generator-design-app-sq.jpg",
    categories: ["energy_generation", "software", "ai"],
    title: {
      en: "Axial-Flux PM Generator Design & Optimization App (MATLAB)",
      fa: "نرم‌افزار طراحی و بهینه‌سازی ژنراتور آهنربای دائم شار محوری (MATLAB)",
      tr: "Eksenel Akılı Sabit Mıknatıslı Jeneratör Tasarım ve Optimizasyon Uygulaması (MATLAB)"
    },
    summary: {
      en: "A MATLAB tool for designing the direct-drive generator of the Windcrop turbine. It builds an analytical 2D/3D model of a surface-mounted axial-flux permanent-magnet synchronous generator (magnetic field, coil fill factor, back-EMF and its spectrum, dynamic response), then searches the design space with a genetic algorithm and sensitivity analysis to meet power, voltage and size targets. Results were checked against ANSYS Maxwell finite-element simulations of 2 kW and 5 kW machines.",
      fa: "ابزاری در MATLAB برای طراحی ژنراتور درایو مستقیم توربین Windcrop. مدل تحلیلی دوبعدی/سه‌بعدی ژنراتور سنکرون آهنربای دائم شار محوری با آهنرباهای سطحی را می‌سازد (میدان مغناطیسی، ضریب پرشدگی کویل، ولتاژ القایی و طیف آن، پاسخ دینامیکی) و سپس با الگوریتم ژنتیک و تحلیل حساسیت فضای طراحی را برای رسیدن به اهداف توان، ولتاژ و ابعاد جست‌وجو می‌کند. نتایج با شبیه‌سازی اجزای محدود ANSYS Maxwell برای ماشین‌های ۲ و ۵ کیلوواتی مقایسه و تأیید شد.",
      tr: "Windcrop türbininin doğrudan tahrikli jeneratörünü tasarlamak için bir MATLAB aracı. Yüzeye monteli eksenel akılı sabit mıknatıslı senkron jeneratörün analitik 2B/3B modelini kurar (manyetik alan, bobin doluluk faktörü, endüklenen gerilim ve spektrumu, dinamik yanıt), ardından güç, gerilim ve boyut hedeflerine ulaşmak için genetik algoritma ve duyarlılık analiziyle tasarım uzayını tarar. Sonuçlar 2 kW ve 5 kW makinelerin ANSYS Maxwell sonlu eleman simülasyonlarıyla karşılaştırılarak doğrulandı."
    },
    tags: ["MATLAB", "Genetic Algorithm", "ANSYS Maxwell", "FEM", "Electric Machines"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "simulation", progress: 100, status: "completed" },
      { key: "ai_research", progress: 100, status: "completed" },
      { key: "field_testing", progress: 60, status: "in_progress" }
    ],
    media: [
      {
        type: "image",
        url: "/images/projects/windcrop-generator-ga-matlab.jpg",
        alt: "MATLAB genetic-algorithm generator optimization",
        caption: { en: "MATLAB genetic-algorithm generator optimization", fa: "بهینه‌سازی ژنراتور با الگوریتم ژنتیک در MATLAB", tr: "MATLAB’de genetik algoritma ile jeneratör optimizasyonu" }
      }
    ]
  },
  {
    slug: "technolog-minimal-lamp",
    thumbnail: "/images/projects/thumbs/technolog-minimal-lamp-sq.jpg",
    categories: ["lighting", "home_appliances", "3d-printing"],
    title: {
      en: "Technolog Minimal Reading Lamp",
      fa: "چراغ مطالعه مینیمال تکنولاگ",
      tr: "Technolog Minimal Okuma Lambası"
    },
    summary: {
      en: "A slim desk reading lamp designed and made by Technolog, from CAD to packaging. The tall conical body and tilted head are designed in SolidWorks as stacked sections so they print well on a desktop 3D printer, in precision-printed ABS (white or black), with a separate base. Inside: a constant-current LED driver, 6000–6500 K light, a rotary (volume-type) switch, max 5 W, powered over USB-C (5 V / 2 A). Each lamp ships in a kraft box with a spec and safety label, a 5 V adapter, a USB-C cable and a user guide. Units are produced and boxed, ready for sale.",
      fa: "یک چراغ مطالعه رومیزی باریک که تکنولاگ از طراحی CAD تا بسته‌بندی آن را ساخته است. بدنه مخروطی بلند و سر مایل در SolidWorks به صورت بخش‌های روی هم طراحی شده تا روی پرینتر سه‌بعدی رومیزی به خوبی چاپ شوند، از ABS با پرینت دقیق (سفید یا مشکی) با پایه جداگانه. داخل آن درایور LED جریان ثابت، نور ۶۰۰۰ تا ۶۵۰۰ کلوین، ولوم سوئیچ، حداکثر ۵ وات و تغذیه از USB-C (۵ ولت / ۲ آمپر) است. هر چراغ در جعبه کرافت با برچسب مشخصات و ایمنی، آداپتور ۵ ولت، کابل USB-C و دفترچه راهنما عرضه می‌شود. نمونه‌ها تولید و بسته‌بندی شده و آماده فروش هستند.",
      tr: "Technolog’un CAD’den ambalaja kadar tasarlayıp ürettiği ince bir masa okuma lambası. Uzun konik gövde ve eğik başlık, masaüstü 3D yazıcıda iyi basılsın diye SolidWorks’te üst üste bölümler hâlinde tasarlandı; hassas baskılı ABS (beyaz veya siyah), ayrı taban. İçinde sabit akımlı LED sürücü, 6000–6500 K ışık, döner (potansiyometre tipi) anahtar, en fazla 5 W, USB-C (5 V / 2 A) besleme. Her lamba teknik ve güvenlik etiketi olan kraft kutuda, 5 V adaptör, USB-C kablo ve kullanım kılavuzuyla gelir. Üniteler üretildi ve kutulandı; satışa hazır."
    },
    tags: ["Product Design", "SolidWorks", "3D Printing (ABS)", "LED Driver", "USB-C", "Packaging"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "prototyping", progress: 100, status: "completed" },
      { key: "industrial_scale", progress: 50, status: "in_progress" }
    ],
    media: [
      { type: "image", url: "/images/projects/lamp-render-3dprinted.jpg", alt: "Technolog Minimal lamp in white and black", caption: { en: "Technolog Minimal — white and black, 3D-printed ABS", fa: "تکنولاگ مینیمال — سفید و مشکی، ABS پرینت سه‌بعدی", tr: "Technolog Minimal — beyaz ve siyah, 3D baskı ABS" } },
      { type: "image", url: "/images/projects/lamp-cad-section.jpg", alt: "Lamp CAD with printed sections", caption: { en: "SolidWorks model — body split into printable sections", fa: "مدل SolidWorks — بدنه تقسیم‌شده به بخش‌های قابل پرینت", tr: "SolidWorks modeli — basılabilir bölümlere ayrılmış gövde" } },
      { type: "image", url: "/images/projects/lamp-box-front.jpg", alt: "Kraft box with Technolog logo", caption: { en: "Kraft gift box with the Technolog logo", fa: "جعبه کرافت با لوگوی تکنولاگ", tr: "Technolog logolu kraft kutu" } },
      { type: "image", url: "/images/projects/lamp-box-side.jpg", alt: "Lamp box lying down", caption: { en: "Packaging, ready for sale", fa: "بسته‌بندی آماده فروش", tr: "Satışa hazır ambalaj" } },
      { type: "image", url: "/images/projects/lamp-box-label.jpg", alt: "Box spec and safety label", caption: { en: "Back label: specs, safety notes, package contents", fa: "برچسب پشت جعبه: مشخصات، نکات ایمنی، محتویات", tr: "Arka etiket: teknik özellikler, güvenlik notları, kutu içeriği" } },
      { type: "image", url: "/images/projects/lamp-spec-label.jpg", alt: "Technolog Minimal spec label", caption: { en: "Spec and safety label (USB-C 5 V/2 A, constant-current driver, 6000–6500 K, printed ABS, rotary switch, max 5 W)", fa: "برچسب مشخصات و ایمنی (USB-C ۵ ولت/۲ آمپر، درایور جریان ثابت، ۶۰۰۰ تا ۶۵۰۰ کلوین، ABS پرینتی، ولوم سوئیچ، حداکثر ۵ وات)", tr: "Teknik ve güvenlik etiketi (USB-C 5 V/2 A, sabit akım sürücü, 6000–6500 K, baskı ABS, döner anahtar, en fazla 5 W)" } }
    ]
  },
  {
    slug: "archimedes-wind-turbine-10w",
    thumbnail: "/images/projects/thumbs/archimedes-wind-turbine-10w-sq.jpg",
    categories: ["wind_turbine", "energy_generation", "3d-printing"],
    title: {
      en: "3D-Printed 10 W Archimedes Wind Turbine",
      fa: "توربین بادی ارشمیدسی ۱۰ واتی چاپ سه‌بعدی",
      tr: "3D Baskılı 10 W Arşimet Rüzgâr Türbini"
    },
    summary: {
      en: "A small Archimedes spiral (screw-type) wind turbine with a rotor of about 200 mm, designed in SolidWorks and fully 3D-printed — spiral rotor, streamlined nacelle, nose cone, hub adapter and printed mounting legs. Rated about 10 W at 3–4 m/s wind, for small off-grid loads such as farm sensor nodes. Two rotor variants were drawn: “Urban” for low winds and “9–10” for 9–10 m/s sites. The blade geometry is chosen from a design table per wind speed (blade spacings S1/S2, angles α and β, helical twist from 110° down to 45°, height-to-diameter ratio 0.9–1.6), and several small DC motors (408, 614, 8520 coreless and a 12×25 mm motor) were compared as the generator.",
      fa: "یک توربین بادی کوچک مارپیچ ارشمیدسی (نوع پیچی) با روتور حدود ۲۰۰ میلی‌متر که در SolidWorks طراحی و به‌طور کامل با پرینت سه‌بعدی ساخته شده است — روتور مارپیچ، ناسل آیرودینامیک، دماغه، آداپتور هاب و پایه‌های نصب پرینتی. توان آن حدود ۱۰ وات در باد ۳ تا ۴ متر بر ثانیه برای مصرف‌کننده‌های کوچک مستقل از شبکه مانند ماژول‌های حسگر مزرعه است. دو نسخه روتور کشیده شد: «Urban» برای باد کم و «9–10» برای سرعت باد ۹ تا ۱۰ متر بر ثانیه. هندسه پره از یک جدول طراحی بر حسب سرعت باد انتخاب می‌شود (فاصله‌های S1/S2، زوایای α و β، پیچش مارپیچ از ۱۱۰ تا ۴۵ درجه، نسبت ارتفاع به قطر ۰٫۹ تا ۱٫۶) و چند موتور DC کوچک (408، 614، 8520 بدون هسته و یک موتور ۱۲×۲۵ میلی‌متری) به‌عنوان ژنراتور مقایسه شدند.",
      tr: "Yaklaşık 200 mm rotorlu, SolidWorks’te tasarlanmış ve tamamen 3D baskıyla üretilmiş küçük bir Arşimet spiral (vida tipi) rüzgâr türbini — spiral rotor, aerodinamik nasel, burun konisi, göbek adaptörü ve baskı montaj ayakları. Tarım sensör modülleri gibi şebekeden bağımsız küçük yükler için 3–4 m/s rüzgârda yaklaşık 10 W üretir. İki rotor varyantı çizildi: düşük rüzgâr için “Urban” ve 9–10 m/s sahaları için “9–10”. Kanat geometrisi rüzgâr hızına göre bir tasarım tablosundan seçilir (S1/S2 aralıkları, α ve β açıları, 110°’den 45°’ye helis burulması, yükseklik/çap oranı 0,9–1,6) ve jeneratör olarak birkaç küçük DC motor (408, 614, 8520 çekirdeksiz ve 12×25 mm motor) karşılaştırıldı."
    },
    tags: ["Archimedes Spiral", "Wind Energy", "SolidWorks", "3D Printing", "Off-grid"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "prototyping", progress: 70, status: "in_progress" },
      { key: "field_testing", progress: 0, status: "pending" }
    ],
    media: [
      { type: "image", url: "/images/projects/archimedes-printed-1.jpg", alt: "Printed Archimedes wind turbine", caption: { en: "The printed turbine on its stand (3–4 m/s, 10 W)", fa: "توربین پرینت‌شده روی پایه (۳ تا ۴ متر بر ثانیه، ۱۰ وات)", tr: "Standında baskı türbin (3–4 m/s, 10 W)" } },
      { type: "image", url: "/images/projects/archimedes-printed-2.jpg", alt: "Printed Archimedes wind turbine, side", caption: { en: "Side view of the printed spiral rotor", fa: "نمای جانبی روتور مارپیچ پرینت‌شده", tr: "Baskı spiral rotorun yandan görünüşü" } },
      { type: "image", url: "/images/projects/archimedes-rotor-side.jpg", alt: "Archimedes spiral rotor side view", caption: { en: "“Urban” spiral rotor — side view (rendered from the printable STL)", fa: "روتور مارپیچ «Urban» — نمای جانبی (رندر از فایل STL)", tr: "“Urban” spiral rotor — yandan görünüş (STL’den render)" } },
      { type: "image", url: "/images/projects/archimedes-rotor-front.jpg", alt: "Archimedes spiral rotor front view", caption: { en: "Rotor seen from the wind side", fa: "روتور از سمت باد", tr: "Rüzgâr tarafından rotor" } },
      { type: "image", url: "/images/projects/archimedes-parts.jpg", alt: "Printed nacelle parts", caption: { en: "Printed parts: nacelle, hub adapter, nose cone, mounting leg", fa: "قطعات پرینتی: ناسل، آداپتور هاب، دماغه، پایه نصب", tr: "Baskı parçalar: nasel, göbek adaptörü, burun konisi, montaj ayağı" } },
      { type: "image", url: "/images/projects/archimedes-design-table.jpg", alt: "Rotor design table by wind speed", caption: { en: "Rotor geometry chosen per wind speed (2–10 m/s)", fa: "انتخاب هندسه روتور بر حسب سرعت باد (۲ تا ۱۰ متر بر ثانیه)", tr: "Rüzgâr hızına göre rotor geometrisi (2–10 m/s)" } }
    ]
  },
  {
    slug: "ang-gas-storage-mof",
    thumbnail: "/images/projects/thumbs/ang-gas-storage-mof-sq.jpg",
    categories: ["energy_storage"],
    title: {
      fa: "ذخیره‌سازی گاز طبیعی به روش جذب سطحی (ANG) روی MOFها",
      en: "Adsorbed Natural Gas (ANG) Storage with MOFs — Concept",
      tr: "MOF'larla Adsorbe Doğal Gaz (ANG) Depolama — Konsept"
    },
    summary: {
      fa: "ایده‌ای در Enercrop برای ذخیره گاز طبیعی با جذب سطحی روی چارچوب‌های فلزی-آلی (MOF) به‌جای فشرده‌سازی بسیار بالا مانند CNG. فشار کاری کمتر یعنی مخازن ایمن‌تر و ارزان‌تر. در این مرحله پروپوزال فنی نوشته شد و طرح اولیه مخزن در SolidWorks آماده شد.",
      en: "An Enercrop concept for storing natural gas by adsorption on metal-organic frameworks (MOFs) instead of very high compression as in CNG. Lower working pressure means safer, cheaper tanks. A technical proposal was written and a first tank design was drawn in SolidWorks.",
      tr: "Doğal gazı CNG’deki gibi çok yüksek basınçla sıkıştırmak yerine metal-organik çerçeveler (MOF) üzerinde adsorpsiyonla depolamak için bir Enercrop konsepti. Daha düşük çalışma basıncı daha güvenli ve ucuz tanklar demektir. Teknik bir öneri yazıldı ve ilk tank tasarımı SolidWorks’te çizildi."
    },
    tags: ["MOF", "Natural Gas", "Energy Storage", "Adsorption", "SolidWorks"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 30, status: "in_progress" },
      { key: "prototyping", progress: 0, status: "pending" }
    ],
    bottlenecks: [
      { task: { en: "Industrial-scale MOF supply and cost", fa: "تأمین و هزینه MOF در مقیاس صنعتی", tr: "Endüstriyel ölçekte MOF tedariki ve maliyeti" }, isSolved: false },
      { task: { en: "Heat management during adsorption / desorption", fa: "مدیریت حرارت در جذب و واجذب", tr: "Adsorpsiyon / desorpsiyon sırasında ısı yönetimi" }, isSolved: false }
    ],
    media: [
      { type: "image", url: "/images/projects/ang-tank-cad.jpg", alt: "ANG tank SolidWorks parts", caption: { en: "SolidWorks V1.0 — tank assembly with internal tubes, vessel shell, sensor probe and sensor cap", fa: "SolidWorks نسخه ۱٫۰ — مونتاژ مخزن با لوله‌های داخلی، بدنه مخزن، پراب سنسور و درپوش سنسور", tr: "SolidWorks V1.0 — iç borulu tank montajı, basınçlı kap gövdesi, sensör probu ve sensör kapağı" } }
    ]
  },
  {
    slug: "edc-reactor-vent-oxygen-control",
    thumbnail: "/images/projects/thumbs/edc-reactor-vent-oxygen-control-sq.jpg",
    categories: ["process_engineering", "flow_control"],
    title: {
      en: "Feed-Forward + Feedback Oxygen Control on EDC Reactor Vents",
      fa: "تلفیق کنترل Feed-Forward و Feedback برای اکسیژن ونت راکتورهای EDC",
      tr: "EDC Reaktör Vent’lerinde İleri Beslemeli + Geri Beslemeli Oksijen Kontrolü"
    },
    summary: {
      en: "A control improvement I implemented at Arvand Petrochemical on the direct-chlorination reactors that make EDC (ethylene dichloride, the raw material of vinyl chloride and PVC). Oxygen in the reactor vent has to stay inside a narrow band: too little hurts reaction selectivity, too much takes the vent gas toward its flammable range. A feedback loop on the vent O2 analyzer alone reacts late, because the analyzer is slow and feed changes reach the vent with a delay. I combined it with a feed-forward path from the reactor feed flows, so the oxygen addition moves as soon as the load changes and the analyzer feedback only trims the remaining error.",
      fa: "بهبودی در سیستم کنترل که در پتروشیمی اروند روی راکتورهای کلریناسیون مستقیم تولید EDC (اتیلن دی‌کلراید، ماده اولیه وینیل کلراید و PVC) اجرا کردم. اکسیژن در ونت راکتور باید در محدوده باریکی بماند: کم بودن آن به گزینش‌پذیری واکنش آسیب می‌زند و زیاد بودن آن گاز ونت را به سمت محدوده اشتعال می‌برد. حلقه فیدبک فقط بر اساس آنالایزر اکسیژن ونت دیر واکنش نشان می‌دهد، چون آنالایزر کند است و تغییرات خوراک با تأخیر به ونت می‌رسد. من آن را با یک مسیر Feed-Forward از دبی خوراک راکتور ترکیب کردم تا تزریق اکسیژن به محض تغییر بار جابه‌جا شود و فیدبک آنالایزر فقط خطای باقی‌مانده را اصلاح کند.",
      tr: "Arvand Petrokimya’da EDC (etilen diklorür; vinil klorür ve PVC’nin hammaddesi) üreten doğrudan klorlama reaktörlerinde uyguladığım bir kontrol iyileştirmesi. Reaktör vent’indeki oksijen dar bir aralıkta kalmalıdır: az olursa reaksiyon seçiciliği bozulur, fazla olursa vent gazı yanıcı bölgeye yaklaşır. Yalnızca vent O2 analizörüne dayalı geri besleme geç tepki verir, çünkü analizör yavaştır ve besleme değişiklikleri vent’e gecikmeyle ulaşır. Bunu reaktör besleme debilerinden gelen ileri beslemeli bir yolla birleştirdim; böylece yük değişir değişmez oksijen beslemesi ayarlanır, analizör geri beslemesi ise yalnızca kalan hatayı düzeltir."
    },
    tags: ["Process Control", "Feed-Forward", "Feedback", "EDC / PVC Chain", "Direct Chlorination", "Safety"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "industrial_scale", progress: 100, status: "completed" }
    ],
    media: [
      { type: "image", url: "/images/projects/edc-o2-control-schematic.jpg", alt: "Feed-forward plus feedback O2 control schematic", caption: { en: "Control scheme: feed flows set the base O₂ (feed-forward), the vent O₂ analyzer PID trims it (feedback)", fa: "طرح کنترل: دبی خوراک‌ها مقدار پایه O₂ را تعیین می‌کند (Feed-Forward) و PID آنالایزر O₂ ونت آن را اصلاح می‌کند (Feedback)", tr: "Kontrol şeması: besleme debileri temel O₂’yi belirler (ileri besleme), vent O₂ analizörü PID’i düzeltir (geri besleme)" } }
    ]
  },
  {
    slug: "hcl-to-chlorine-recovery",
    thumbnail: "/images/projects/thumbs/hcl-to-chlorine-recovery-sq.jpg",
    categories: ["process_engineering", "energy_generation"],
    title: {
      en: "HCl → Chlorine Recovery: Technology Review & RuO₂ Catalyst Test Setup",
      fa: "بازیافت کلر از HCl: بررسی فناوری‌ها و ست‌آپ تست کاتالیست RuO₂",
      tr: "HCl → Klor Geri Kazanımı: Teknoloji İncelemesi ve RuO₂ Katalizör Test Düzeneği"
    },
    summary: {
      en: "In the vinyl chloride / PVC chain about half of the chlorine leaves as by-product hydrogen chloride (HCl), which is cheap or even a waste to neutralize. At Enercrop I led a technology review (2016) of every non-electrolysis route that turns HCl back into chlorine, drew our own process flow diagram for each one, and compared them for conversion, purity, corrosion, local supply and fit to Iranian plants. The review pointed to the Sumitomo-type RuO₂/TiO₂ catalyst in a fixed-bed reactor. We then made a first RuO₂ catalyst sample whose XRD pattern matched the commercial reference, and proposed to Karoon Petrochemical a lab fixed-bed setup to characterize it, test its life and conversion, and give the basis for an industrial design.",
      fa: "در زنجیره وینیل کلراید و PVC حدود نیمی از کلر به صورت محصول جانبی کلرید هیدروژن (HCl) خارج می‌شود که ارزان یا حتی زائدی است که باید خنثی شود. در Enercrop یک بررسی فناوری (۲۰۱۶) روی همه روش‌های غیرالکترولیزی تبدیل HCl به کلر انجام دادم، برای هر کدام PFD اختصاصی خودمان را کشیدیم و آن‌ها را از نظر درصد تبدیل، خلوص، خوردگی، امکان تأمین داخلی و تناسب با پتروشیمی‌های ایران مقایسه کردیم. نتیجه، کاتالیست RuO₂/TiO₂ از نوع Sumitomo در راکتور بستر ثابت بود. سپس نخستین نمونه کاتالیست RuO₂ ساخته شد که الگوی XRD آن با نمونه تجاری مطابقت داشت و به پتروشیمی کارون پیشنهاد ساخت ست‌آپ آزمایشگاهی بستر ثابت دادیم تا مشخصات، عمر و درصد تبدیل کاتالیست تعیین و پایه طراحی صنعتی فراهم شود.",
      tr: "Vinil klorür / PVC zincirinde klorun yaklaşık yarısı yan ürün hidrojen klorür (HCl) olarak çıkar; bu ucuzdur, hatta nötralize edilmesi gereken bir atıktır. Enercrop’ta HCl’yi yeniden klora dönüştüren tüm elektroliz dışı yolları inceleyen bir teknoloji araştırmasını (2016) yönettim, her biri için kendi proses akış şemamızı çizdik ve dönüşüm, saflık, korozyon, yerli tedarik ve İran tesislerine uygunluk açısından karşılaştırdık. Sonuç, sabit yataklı reaktörde Sumitomo tipi RuO₂/TiO₂ katalizörüydü. Ardından XRD deseni ticari referansla örtüşen ilk RuO₂ katalizör numunesini ürettik ve Karoon Petrokimya’ya katalizörü karakterize etmek, ömrünü ve dönüşümünü test etmek ve endüstriyel tasarıma temel oluşturmak için laboratuvar ölçekli sabit yataklı bir düzenek önerdik."
    },
    tags: ["Chlorine", "HCl Oxidation", "Deacon / Sumitomo", "RuO₂ Catalyst", "PFD", "Technology Review", "Catalyst Testing"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "simulation", progress: 100, status: "completed" },
      { key: "prototyping", progress: 20, status: "in_progress" }
    ],
    details: [
      {
        title: { en: "1. Why recover chlorine from HCl", fa: "۱. چرا بازیافت کلر از HCl", tr: "1. Neden HCl’den klor geri kazanılır" },
        body: {
          en: "Chlor-alkali electrolysis is very energy-hungry — electricity is about half of the production cost — and it always makes caustic soda in a fixed ratio. Meanwhile processes like EDC cracking (VCM), isocyanates and fluorocarbons turn a large share of their chlorine into HCl. A process that converts this by-product back into chlorine saves energy, removes a disposal problem and decouples chlorine from caustic. For Karoon Petrochemical, HCl handling had become a bottleneck for raising and stabilizing production.",
          fa: "الکترولیز کلرآلکالی بسیار انرژی‌بر است — حدود نیمی از هزینه تولید برق مصرفی است — و همیشه سود سوزآور را با نسبت ثابت تولید می‌کند. از سوی دیگر فرآیندهایی مثل کراکینگ EDC (تولید VCM)، ایزوسیانات‌ها و فلوئوروکربن‌ها بخش بزرگی از کلر خود را به HCl تبدیل می‌کنند. فرآیندی که این محصول جانبی را دوباره به کلر تبدیل کند انرژی صرفه‌جویی می‌کند، مشکل دفع را حذف می‌کند و تولید کلر را از سود جدا می‌کند. در پتروشیمی کارون، مدیریت HCl به گلوگاه افزایش و تثبیت تولید تبدیل شده بود.",
          tr: "Klor-alkali elektrolizi çok enerji yoğundur — elektrik üretim maliyetinin yaklaşık yarısıdır — ve her zaman sabit oranda kostik soda üretir. Öte yandan EDC kraking (VCM), izosiyanatlar ve florokarbonlar gibi prosesler klorlarının büyük kısmını HCl’ye dönüştürür. Bu yan ürünü yeniden klora çeviren bir proses enerji tasarrufu sağlar, bertaraf sorununu ortadan kaldırır ve kloru kostikten bağımsız kılar. Karoon Petrokimya’da HCl yönetimi, üretimi artırmanın ve dengelemenin darboğazı hâline gelmişti."
        }
      },
      {
        title: { en: "2. Six routes, six PFDs", fa: "۲. شش روش، شش PFD", tr: "2. Altı yol, altı PFD" },
        body: {
          en: "Each route was studied from its chemistry to a full process concept: salt oxidation with sulphuric and nitric acid (Mannheim-type), the Weldon–Scheele MnO₂ process, the optimized Deacon–Minet process with two copper-chloride fluidized beds, Kel-Chlor (nitrosyl-sulphuric acid in absorber/stripper towers), Mitsui’s Cr₂O₃/SiO₂ fluidized bed, and Sumitomo’s RuO₂/TiO₂ fixed bed — plus a gaseous-HCl recovery unit. For each one we drew a PFD in a common Enercrop style and listed materials of construction, operating windows, by-products and what our team could build locally (mostly turnkey for the older routes).",
          fa: "هر روش از شیمی تا مفهوم کامل فرآیند بررسی شد: اکسیداسیون نمک با اسید سولفوریک و نیتریک (نوع Mannheim)، فرآیند MnO₂ وِلدون–شیله، فرآیند بهینه Deacon–Minet با دو بستر سیال کلرید مس، Kel-Chlor (اسید نیتروزیل‌سولفوریک در برج‌های جذب/دفع)، بستر سیال Cr₂O₃/SiO₂ شرکت Mitsui و بستر ثابت RuO₂/TiO₂ شرکت Sumitomo — به اضافه واحد بازیافت HCl گازی. برای هر کدام یک PFD به سبک یکسان Enercrop کشیدیم و جنس تجهیزات، محدوده عملیاتی، محصولات جانبی و آنچه تیم ما می‌توانست در داخل بسازد (برای روش‌های قدیمی‌تر عمدتاً به صورت Turnkey) را مشخص کردیم.",
          tr: "Her yol kimyasından tam bir proses konseptine kadar incelendi: sülfürik ve nitrik asitle tuz oksidasyonu (Mannheim tipi), Weldon–Scheele MnO₂ prosesi, iki bakır klorür akışkan yataklı optimize Deacon–Minet prosesi, Kel-Chlor (absorber/sıyırıcı kulelerde nitrozil-sülfürik asit), Mitsui’nin Cr₂O₃/SiO₂ akışkan yatağı ve Sumitomo’nun RuO₂/TiO₂ sabit yatağı — ayrıca bir gaz HCl geri kazanım ünitesi. Her biri için ortak Enercrop stilinde bir PFD çizdik; yapı malzemelerini, işletme aralıklarını, yan ürünleri ve ekibimizin yerli olarak neyi kurabileceğini (eski yollar için çoğunlukla anahtar teslim) listeledik."
        }
      },
      {
        title: { en: "3. The choice: RuO₂/TiO₂ fixed bed", fa: "۳. انتخاب: بستر ثابت RuO₂/TiO₂", tr: "3. Seçim: RuO₂/TiO₂ sabit yatak" },
        body: {
          en: "The old routes are cheap to build but suffer from heavy corrosion, low conversion or lots of waste. The fluidized-bed catalytic routes need costly reactors and short-lived catalysts. Sumitomo’s ruthenium oxide on rutile TiO₂ works about 60 °C cooler (≈330–390 °C), reaches over 85% conversion in a single pass in a multi-zone cooled shell-and-tube fixed-bed reactor, lasts far longer and gives very pure chlorine. Its weak points — expensive ruthenium, a sensitive chlorine compressor and sulphuric-acid drying — were judged manageable, so it became the target technology.",
          fa: "روش‌های قدیمی ارزان ساخته می‌شوند اما از خوردگی شدید، درصد تبدیل پایین یا زائدات زیاد رنج می‌برند. روش‌های کاتالیستی بستر سیال به راکتورهای گران و کاتالیست‌های کم‌عمر نیاز دارند. اکسید روتنیوم Sumitomo روی TiO₂ روتایل حدود ۶۰ درجه سردتر کار می‌کند (حدود ۳۳۰ تا ۳۹۰ درجه)، در یک بار عبور از راکتور بستر ثابت پوسته‌-لوله با خنک‌کاری چندمنطقه‌ای به تبدیل بالای ۸۵٪ می‌رسد، عمر بسیار بیشتری دارد و کلر بسیار خالص می‌دهد. نقاط ضعف آن — روتنیوم گران، کمپرسور حساس کلر و خشک‌کردن با اسید سولفوریک — قابل مدیریت ارزیابی شد و به فناوری هدف تبدیل شد.",
          tr: "Eski yollar ucuza kurulur ama ağır korozyon, düşük dönüşüm veya çok atık sorunu yaşar. Akışkan yataklı katalitik yollar pahalı reaktörler ve kısa ömürlü katalizörler gerektirir. Sumitomo’nun rutil TiO₂ üzerindeki rutenyum oksiti yaklaşık 60 °C daha düşükte (≈330–390 °C) çalışır, çok bölgeli soğutmalı gövde-boru sabit yataklı reaktörde tek geçişte %85’in üzerinde dönüşüme ulaşır, çok daha uzun ömürlüdür ve çok saf klor verir. Zayıf yönleri — pahalı rutenyum, hassas klor kompresörü ve sülfürik asitle kurutma — yönetilebilir bulundu ve hedef teknoloji oldu."
        }
      },
      {
        title: { en: "4. Catalyst sample and test-setup proposal", fa: "۴. نمونه کاتالیست و پیشنهاد ست‌آپ تست", tr: "4. Katalizör numunesi ve test düzeneği önerisi" },
        body: {
          en: "With our catalyst researchers we synthesized a first RuO₂/TiO₂ sample; its XRD showed the rutile phases and closely matched the Sumitomo reference. The next step, proposed to Karoon Petrochemical, was a lab fixed-bed setup (quartz reactor, stainless piping, heating and cooling before and after the reactor, pressure/temperature/flow instruments) plus molecular-probe tests, to measure active sites, poisoning over time, conversion and a one-week life test, scale the catalyst batch up, and find the best operating conditions as the basis for the industrial reactor design.",
          fa: "با پژوهشگران کاتالیست تیم، نخستین نمونه RuO₂/TiO₂ سنتز شد؛ XRD آن فازهای روتایل را نشان داد و انطباق زیادی با نمونه Sumitomo داشت. گام بعدی که به پتروشیمی کارون پیشنهاد شد، ست‌آپ آزمایشگاهی بستر ثابت (راکتور کوارتز، لوله‌کشی استیل، گرمایش و سرمایش قبل و بعد از راکتور، ابزاردقیق فشار/دما/فلو) همراه با تست پروب مولکولی بود تا سایت‌های فعال، مسمومیت در طول زمان، درصد تبدیل و تست عمر یک‌هفته‌ای اندازه‌گیری شود، مقدار کاتالیست افزایش یابد و شرایط بهینه عملیاتی به‌عنوان پایه طراحی راکتور صنعتی به دست آید.",
          tr: "Katalizör araştırmacılarımızla ilk RuO₂/TiO₂ numunesini sentezledik; XRD rutil fazlarını gösterdi ve Sumitomo referansıyla büyük ölçüde örtüştü. Karoon Petrokimya’ya önerilen sonraki adım, aktif bölgeleri, zamanla zehirlenmeyi, dönüşümü ve bir haftalık ömür testini ölçmek, katalizör partisini büyütmek ve endüstriyel reaktör tasarımına temel olacak en iyi işletme koşullarını bulmak için moleküler prob testleriyle birlikte laboratuvar ölçekli sabit yataklı bir düzenekti (kuvars reaktör, paslanmaz borulama, reaktör öncesi ve sonrası ısıtma-soğutma, basınç/sıcaklık/debi enstrümanları)."
        }
      }
    ],
    media: [
      {
        type: "image",
        url: "/images/projects/hcl-review-cover.jpg",
        alt: "Technology review cover (Enercrop R&D, 2016)",
        caption: { en: "Technology review cover (Enercrop R&D, 2016)", fa: "جلد گزارش بررسی فناوری (واحد تحقیق و توسعه Enercrop، ۲۰۱۶)", tr: "Teknoloji incelemesi kapağı (Enercrop Ar-Ge, 2016)" }
      },
      {
        type: "image",
        url: "/images/projects/hcl-pfd-sumitomo.jpg",
        alt: "PFD — Sumitomo RuO₂/TiO₂ fixed-bed process",
        caption: { en: "PFD — Sumitomo RuO₂/TiO₂ fixed-bed process", fa: "PFD — فرآیند بستر ثابت RuO₂/TiO₂ شرکت Sumitomo", tr: "PFD — Sumitomo RuO₂/TiO₂ sabit yatak prosesi" }
      },
      {
        type: "image",
        url: "/images/projects/hcl-pfd-deacon-minet.jpg",
        alt: "PFD — Deacon–Minet twin fluidized beds",
        caption: { en: "PFD — Deacon–Minet twin fluidized beds", fa: "PFD — فرآیند Deacon–Minet با دو بستر سیال", tr: "PFD — Deacon–Minet çift akışkan yatak" }
      },
      {
        type: "image",
        url: "/images/projects/hcl-pfd-mitsui-mt.jpg",
        alt: "PFD — Mitsui Cr₂O₃ fluidized-bed process",
        caption: { en: "PFD — Mitsui Cr₂O₃ fluidized-bed process", fa: "PFD — فرآیند بستر سیال Cr₂O₃ شرکت Mitsui", tr: "PFD — Mitsui Cr₂O₃ akışkan yatak prosesi" }
      },
      {
        type: "image",
        url: "/images/projects/hcl-pfd-kel-chlor.jpg",
        alt: "PFD — Kel-Chlor process",
        caption: { en: "PFD — Kel-Chlor process", fa: "PFD — فرآیند Kel-Chlor", tr: "PFD — Kel-Chlor prosesi" }
      },
      {
        type: "image",
        url: "/images/projects/hcl-pfd-weldon.jpg",
        alt: "PFD — Weldon–Scheele MnO₂ process",
        caption: { en: "PFD — Weldon–Scheele MnO₂ process", fa: "PFD — فرآیند MnO₂ وِلدون–شیله", tr: "PFD — Weldon–Scheele MnO₂ prosesi" }
      },
      {
        type: "image",
        url: "/images/projects/hcl-pfd-chlorine-from-salt.jpg",
        alt: "PFD — chlorine from salt (acid route)",
        caption: { en: "PFD — chlorine from salt (acid route)", fa: "PFD — تولید کلر از نمک (مسیر اسیدی)", tr: "PFD — tuzdan klor (asit yolu)" }
      },
      {
        type: "image",
        url: "/images/projects/hcl-pfd-gaseous-hcl.jpg",
        alt: "PFD — gaseous HCl recovery unit",
        caption: { en: "PFD — gaseous HCl recovery unit", fa: "PFD — واحد بازیافت HCl گازی", tr: "PFD — gaz HCl geri kazanım ünitesi" }
      }
    ]
  },
  {
    slug: "technolog-modular-lab",
    thumbnail: "/images/projects/thumbs/technolog-modular-lab-sq.jpg",
    categories: ["process_engineering", "mechatronics", "flow_control"],
    title: {
      en: "Technolog Modular Lab — Modular Test Rig for Catalysts, Absorbents & Chemicals",
      fa: "Technolog Modular Lab — ست‌آپ ماژولار تست کاتالیست، جاذب و مواد شیمیایی",
      tr: "Technolog Modular Lab — Katalizör, Adsorban ve Kimyasallar için Modüler Test Düzeneği"
    },
    summary: {
      en: "A research proposal I wrote at Arvand Petrochemical (2012) for a small, flexible test rig built from standard modules: one set of standard shells, heads, packing sections, jackets, distributors and nozzles that can be reassembled into seven different scaled-down process units. The plant had no way to test new or locally made catalysts, absorbents and chemicals without risking production; this rig would test them at under 1% of the cost of a plant trial. The full plan was ready to execute (scale-down calculations, WBS, team, equipment list and budget) but it was not funded.",
      fa: "پروپوزال پژوهشی که در پتروشیمی اروند (۱۳۹۱) نوشتم برای یک ست‌آپ تست کوچک و انعطاف‌پذیر از ماژول‌های استاندارد: مجموعه‌ای از بدنه‌ها، کلگی‌ها، بخش‌های پکینگ، ژاکت‌ها، توزیع‌کننده‌ها و نازل‌های استاندارد که با جابه‌جا کردن آن‌ها هفت واحد فرآیندی کوچک‌مقیاس مختلف ساخته می‌شود. مجتمع امکانی برای تست کاتالیست، جاذب و مواد شیمیایی جدید یا ساخت داخل بدون ریسک توقف تولید نداشت؛ این ست‌آپ هزینه تست را به کمتر از ۱٪ تست در واحد صنعتی می‌رساند. طرح کامل آماده اجرا بود (محاسبات کوچک‌سازی، WBS، تیم، لیست تجهیزات و بودجه) اما بودجه نگرفت.",
      tr: "Arvand Petrokimya’da (2012) yazdığım, standart modüllerden kurulan küçük ve esnek bir test düzeneği için araştırma önerisi: standart gövde, kapak, dolgu bölümü, ceket, dağıtıcı ve nozullardan oluşan tek bir set, yeniden birleştirilerek yedi farklı küçültülmüş proses ünitesine dönüşür. Tesisin yeni veya yerli üretim katalizör, adsorban ve kimyasalları üretimi riske atmadan test etme imkânı yoktu; bu düzenek bunları tesis denemesinin %1’inden daha az maliyetle test edecekti. Tam plan uygulamaya hazırdı (küçültme hesapları, iş kırılım yapısı, ekip, ekipman listesi ve bütçe) ancak finanse edilmedi."
    },
    tags: ["Process Design", "Scale-Down", "Modular Pilot", "Catalyst Testing", "PFD / P&ID", "Project Planning"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "simulation", progress: 100, status: "completed" },
      { key: "cad_design", progress: 20, status: "pending" },
      { key: "prototyping", progress: 0, status: "pending" }
    ],
    bottlenecks: [
      { task: { en: "Funding was not approved by the R&D council", fa: "بودجه در شورای پژوهش تصویب نشد", tr: "Bütçe Ar-Ge kurulunca onaylanmadı" }, isSolved: false }
    ],
    details: [
      {
        title: { en: "1. The problem", fa: "۱. مسئله", tr: "1. Sorun" },
        body: {
          en: "Petrochemical plants want to replace imported catalysts, absorbents and chemicals with local ones, but every change on a running unit is trial and error: it can stop production and costs a lot. Arvand had no small-scale rig to test a material before putting it into the plant, and similar rigs with this flexibility were not found at other Iranian petrochemical companies.",
          fa: "مجتمع‌های پتروشیمی می‌خواهند کاتالیست‌ها، جاذب‌ها و مواد شیمیایی وارداتی را با نمونه داخلی جایگزین کنند، اما هر تغییر در واحد در حال کار، آزمون و خطاست: ممکن است تولید را متوقف کند و هزینه زیادی دارد. اروند هیچ ست‌آپ کوچکی برای تست ماده پیش از ورود به واحد نداشت و ست‌آپی با این انعطاف در پتروشیمی‌های مشابه داخل هم دیده نشده بود.",
          tr: "Petrokimya tesisleri ithal katalizör, adsorban ve kimyasalları yerli olanlarla değiştirmek istiyor; ancak çalışan bir ünitedeki her değişiklik deneme-yanılmadır: üretimi durdurabilir ve pahalıdır. Arvand’da bir malzemeyi tesise koymadan önce test edecek küçük ölçekli bir düzenek yoktu ve bu esneklikte bir düzenek İran’daki benzer tesislerde de görülmemişti."
        }
      },
      {
        title: { en: "2. The modular idea", fa: "۲. ایده ماژولار", tr: "2. Modüler fikir" },
        body: {
          en: "Instead of building one rig per equipment type, the plant equipment was broken into about 16 standard modules (shell sections, heads, packed and catalyst beds, jackets, sprayers, distributors, cyclone/riser, stands). Bolted together in different ways, the same kit becomes a packed column, spray column, bubble tank, CSTR reactor, fluidized-bed reactor, scrubber tower or flash tank — and later dryers or tray columns. A small 'starter' set was defined to build the first units quickly.",
          fa: "به جای ساخت یک ست‌آپ برای هر نوع تجهیز، تجهیزات واحد به حدود ۱۶ ماژول استاندارد تقسیم شد (بخش‌های بدنه، کلگی، بستر پکینگ و کاتالیست، ژاکت، اسپری، توزیع‌کننده، سیکلون/رایزر، پایه). همین کیت با پیچ کردن به شکل‌های مختلف تبدیل به برج پرشده، برج پاششی، مخزن مولد حباب، راکتور CSTR، راکتور بستر سیال، برج اسکرابر یا فلش تانک می‌شود — و بعدها خشک‌کن یا برج سینی‌دار. یک مجموعه «استارتر» کوچک هم برای ساخت سریع اولین واحدها تعریف شد.",
          tr: "Her ekipman tipi için ayrı düzenek kurmak yerine tesis ekipmanı yaklaşık 16 standart modüle ayrıldı (gövde bölümleri, kapaklar, dolgu ve katalizör yatakları, ceketler, püskürtücüler, dağıtıcılar, siklon/yükseltici, ayaklar). Aynı kit farklı şekillerde cıvatalanarak dolgulu kolon, püskürtme kolonu, kabarcık tankı, CSTR reaktör, akışkan yataklı reaktör, yıkayıcı kule veya flaş tank olur — ileride kurutucu veya tepsili kolon da. İlk üniteleri hızla kurmak için küçük bir 'başlangıç' seti tanımlandı."
        }
      },
      {
        title: { en: "3. Scale-down from real plant data", fa: "۳. کوچک‌سازی بر اساس داده واقعی واحد", tr: "3. Gerçek tesis verisinden küçültme" },
        body: {
          en: "Each module was sized from the plant’s own equipment and PFD data (for example the reactors 42R-15001 and 42R-12002): feed and product flows, bed volumes, L/D ratios, free cross-section, superficial velocity and catalyst density were calculated by hand, then scaled down so the small rig keeps the same velocities and residence times as the industrial unit.",
          fa: "هر ماژول بر اساس تجهیزات و داده‌های PFD خود واحد ابعاددهی شد (برای نمونه راکتورهای 42R-15001 و 42R-12002): دبی خوراک و محصول، حجم بستر، نسبت L/D، سطح مقطع آزاد، سرعت ظاهری و چگالی کاتالیست به‌صورت دستی محاسبه و سپس کوچک‌سازی شد تا ست‌آپ کوچک همان سرعت‌ها و زمان ماند واحد صنعتی را داشته باشد.",
          tr: "Her modül tesisin kendi ekipman ve PFD verilerinden boyutlandırıldı (örneğin 42R-15001 ve 42R-12002 reaktörleri): besleme ve ürün debileri, yatak hacimleri, L/D oranları, serbest kesit, yüzeysel hız ve katalizör yoğunluğu elle hesaplandı, ardından küçük düzeneğin endüstriyel üniteyle aynı hızları ve kalış sürelerini koruması için küçültüldü."
        }
      },
      {
        title: { en: "4. Ready-to-execute plan", fa: "۴. برنامه آماده اجرا", tr: "4. Uygulamaya hazır plan" },
        body: {
          en: "The proposal had a full 280-day WBS: studies (process, mechanical, instrumentation, software, site visits) → engineering (design basis, PFD/P&ID, mechanical, control and civil drawings, piping modules) → procurement → building (mechanical parts, electronics and control loops, Teflon-lined parts, structure, piping) → final documents and operating manual. It listed an 8-person team, a detailed equipment and materials list, test and travel costs — about 1.49 billion rials in total — and a field report from visiting the research center’s test rigs in Tehran. Beyond Arvand, the rig could offer testing services to other plants and be built again for universities.",
          fa: "پروپوزال یک WBS کامل ۲۸۰ روزه داشت: مطالعات (فرآیندی، مکانیکال، ابزاردقیق، نرم‌افزاری، بازدید) ← مهندسی (Design Basis، PFD/P&ID، نقشه‌های مکانیکال، کنترلی و سیویل، مادول‌های پایپینگ) ← خرید ← ساخت (قطعات مکانیکال، الکترونیک و لوپ‌های کنترلی، قطعات تفلون‌کاری، استراکچر، پایپینگ) ← اسناد نهایی و دستورالعمل بهره‌برداری. شامل تیم ۸ نفره، لیست دقیق تجهیزات و مواد، هزینه آزمایش و سفر — در مجموع حدود ۱٫۴۹ میلیارد ریال — و گزارش بازدید از ست‌آپ‌های پژوهشگاه در تهران بود. فراتر از اروند، این ست‌آپ می‌توانست خدمات تست به پتروشیمی‌های دیگر بدهد و برای دانشگاه‌ها هم ساخته شود.",
          tr: "Öneride 280 günlük tam bir iş kırılım yapısı vardı: çalışmalar (proses, mekanik, enstrümantasyon, yazılım, saha ziyaretleri) → mühendislik (tasarım esasları, PFD/P&ID, mekanik, kontrol ve inşaat çizimleri, boru modülleri) → satın alma → imalat (mekanik parçalar, elektronik ve kontrol döngüleri, Teflon kaplı parçalar, çelik yapı, borulama) → son dokümanlar ve işletme kılavuzu. 8 kişilik ekip, ayrıntılı ekipman ve malzeme listesi, test ve seyahat maliyetleri — toplam yaklaşık 1,49 milyar riyal — ve Tahran’daki araştırma merkezinin test düzeneklerine yapılan ziyaretin raporu yer alıyordu. Arvand dışında düzenek diğer tesislere test hizmeti verebilir ve üniversiteler için yeniden üretilebilirdi."
        }
      },
      {
        title: { en: "5. What the rig would offer", fa: "۵. خدمات ست‌آپ", tr: "5. Düzeneğin sunacakları" },
        body: {
          en: "Test proposed and replacement chemicals before buying them; check the efficiency and quality of locally synthesized materials; give a semi-industrial scale-up pilot for new chemicals; sell testing services to other petrochemical plants; and, once proven, build copies of the rig for other plants, universities and industrial research centers.",
          fa: "تست مواد شیمیایی پیشنهادی و جایگزین پیش از خرید؛ ارزیابی راندمان و کیفیت مواد سنتزشده داخلی؛ فراهم کردن پایلوت شبه‌صنعتی برای Scale up مواد جدید؛ ارائه خدمات تست به پتروشیمی‌های دیگر؛ و پس از اثبات، ساخت نمونه‌های مشابه برای پتروشیمی‌ها، دانشگاه‌ها و مراکز تحقیقات صنعتی.",
          tr: "Önerilen ve ikame kimyasalları satın almadan önce test etmek; yerli sentezlenen malzemelerin verim ve kalitesini değerlendirmek; yeni kimyasallar için yarı endüstriyel ölçek büyütme pilotu sağlamak; diğer petrokimya tesislerine test hizmeti satmak; ve kanıtlandıktan sonra düzeneğin kopyalarını diğer tesisler, üniversiteler ve endüstriyel araştırma merkezleri için üretmek."
        }
      },
      {
        title: { en: "6. The module kit (A–P)", fa: "۶. کیت ماژول‌ها (A تا P)", tr: "6. Modül kiti (A–P)" },
        body: {
          en: "A – top head with vent and nozzle · B / C – short and tall shells with heating (red) and cooling (blue) jackets · D / E – short and tall jacketed shells with an internal feed inlet · F / G – short and tall shells with side heaters and optional jacket connections · H – top head with a mixer seat · I – bottom head with an inlet distributor · J – agitator (motor, shaft and impeller) on a top head · K – bottom head with a spray/sparger ring and drain valve · L – coil section with internal cooling coil and a solids return leg (for the fluidized bed) · M – bottom head with a double gas distributor and drain valve · N – mesh pad / demister · O – curved inlet deflector (flash feed) · P – outlet stack with packing and cone (scrubber top). Bolting these together in different orders gives the seven units shown above.",
          fa: "A – کلگی بالا با ونت و نازل · B / C – بدنه کوتاه و بلند با ژاکت گرمایش (قرمز) و سرمایش (آبی) · D / E – بدنه ژاکت‌دار کوتاه و بلند با ورودی خوراک داخلی · F / G – بدنه کوتاه و بلند با گرمکن جانبی و اتصالات اختیاری ژاکت · H – کلگی بالا با محل نصب همزن · I – کلگی پایین با توزیع‌کننده ورودی · J – همزن (موتور، شفت و پروانه) روی کلگی بالا · K – کلگی پایین با رینگ اسپری/اسپارجر و شیر تخلیه · L – بخش کویل با کویل خنک‌کن داخلی و لوله برگشت جامدات (برای بستر سیال) · M – کلگی پایین با توزیع‌کننده دوبل گاز و شیر تخلیه · N – مش پد / دمیستر · O – منحرف‌کننده ورودی خمیده (خوراک فلش) · P – دودکش خروجی با پکینگ و مخروط (بالای اسکرابر). با پیچ کردن این‌ها به ترتیب‌های مختلف، هفت واحد بالا ساخته می‌شود.",
          tr: "A – vent ve nozullu üst kapak · B / C – ısıtma (kırmızı) ve soğutma (mavi) ceketli kısa ve uzun gövdeler · D / E – iç besleme girişli kısa ve uzun ceketli gövdeler · F / G – yan ısıtıcılı ve isteğe bağlı ceket bağlantılı kısa ve uzun gövdeler · H – karıştırıcı yuvalı üst kapak · I – giriş dağıtıcılı alt kapak · J – üst kapak üzerinde karıştırıcı (motor, mil ve pervane) · K – püskürtme/sparger halkalı ve boşaltma vanalı alt kapak · L – iç soğutma serpantinli ve katı dönüş borulu serpantin bölümü (akışkan yatak için) · M – çift gaz dağıtıcılı ve boşaltma vanalı alt kapak · N – tel örgü ped / damla tutucu · O – kavisli giriş saptırıcı (flaş beslemesi) · P – dolgulu ve konili çıkış bacası (yıkayıcı üstü). Bunlar farklı sıralarla cıvatalanarak yukarıdaki yedi ünite elde edilir."
        }
      }
    ],
    media: [
      {
        type: "video",
        url: "/videos/technolog-modular-lab.mp4",
        alt: "Modules assembling into process units",
        caption: { en: "Animation: the same 16 modules assemble into 7 designed units, plus 6 more suggested by AI", fa: "انیمیشن: همان ۱۶ ماژول به ۷ واحد طراحی‌شده و ۶ واحد پیشنهادی هوش مصنوعی مونتاژ می‌شوند", tr: "Animasyon: aynı 16 modül 7 tasarlanmış üniteye ve yapay zekânın önerdiği 6 üniteye birleşiyor" }
      },
      {
        type: "image",
        url: "/images/projects/modular-lab-units.jpg",
        alt: "Seven process units built from the same modules",
        caption: { en: "Seven units from one kit: packed, spray, bubble, CSTR, fluidized bed, flash, scrubber", fa: "هفت واحد از یک کیت: برج پرشده، پاششی، حباب، CSTR، بستر سیال، فلش، اسکرابر", tr: "Tek kitten yedi ünite: dolgulu, püskürtme, kabarcık, CSTR, akışkan yatak, flaş, yıkayıcı" }
      },
      {
        type: "image",
        url: "/images/projects/modular-lab-modules.jpg",
        alt: "Standard module kit A–P",
        caption: { en: "The standard module kit (A–P) — see step 6 for each part", fa: "کیت ماژول‌های استاندارد (A تا P)", tr: "Standart modül kiti (A–P)" }
      },
      { type: "image", url: "/images/projects/modular-lab-schedule.jpg", alt: "Project schedule", caption: { en: "Planned 280-day schedule from the proposal’s WBS", fa: "برنامه زمانی ۲۸۰ روزه بر اساس WBS پروپوزال", tr: "Öneri iş kırılım yapısına göre 280 günlük plan" } },
      { type: "image", url: "/images/projects/modular-lab-budget.jpg", alt: "Equipment budget", caption: { en: "Equipment and materials budget from the proposal", fa: "بودجه تجهیزات و مواد در پروپوزال", tr: "Önerideki ekipman ve malzeme bütçesi" } }
    ]
  },
  {
    slug: "lake-urmia-water-loss-study",
    thumbnail: "/images/projects/thumbs/lake-urmia-water-loss-study-sq.jpg",
    categories: ["environment"],
    title: {
      en: "Saving Lake Urmia — Water-Loss Study",
      fa: "نجات دریاچه ارومیه — مطالعه علل کاهش آب",
      tr: "Urmiye Gölü’nü Kurtarmak — Su Kaybı Araştırması"
    },
    summary: {
      en: "A research study on why Lake Urmia, the world’s second most saline lake (about 5,800 km² and 31 billion m³ at full level), was drying out. Using basin records from about 1998 to 2008, it looks at four drivers one by one: rainfall (down to 40% of the 25-year average near the lake, ≈250 → 100 mm), river inflow (main rivers down 64% over the first drought years and 84% below average in 2007–08), evaporation (Class-A pan values rising from about 1,156 to 1,586 mm/yr) and steadily rising mean temperature. The goal was to find where practical engineering action could cut water loss.",
      fa: "پژوهشی درباره علت خشک شدن دریاچه ارومیه، دومین دریاچه شور جهان (حدود ۵۸۰۰ کیلومتر مربع و ۳۱ میلیارد متر مکعب در تراز کامل). با آمار حوضه آبریز از حدود سال آبی ۷۸-۱۳۷۷ تا ۸۷-۱۳۸۶، چهار عامل یک‌به‌یک بررسی شد: بارش (کاهش تا ۴۰٪ میانگین ۲۵ ساله در حاشیه دریاچه، از حدود ۲۵۰ به ۱۰۰ میلی‌متر)، جریان رودخانه‌ها (کاهش ۶۴٪ در سه سال اول خشکسالی و ۸۴٪ کمتر از میانگین در سال آبی ۸۷-۸۶)، تبخیر (افزایش تشت تبخیر کلاس A از حدود ۱۱۵۶ به ۱۵۸۶ میلی‌متر در سال) و افزایش مداوم دمای میانگین. هدف، یافتن نقاطی بود که اقدام مهندسی عملی بتواند اتلاف آب را کم کند.",
      tr: "Dünyanın en tuzlu ikinci gölü olan Urmiye Gölü’nün (tam seviyede yaklaşık 5.800 km² ve 31 milyar m³) neden kuruduğu üzerine bir araştırma. Yaklaşık 1998–2008 havza kayıtlarıyla dört etken tek tek incelendi: yağış (göl kıyısında 25 yıllık ortalamanın %40’ına kadar düşüş, ≈250 → 100 mm), nehir akışı (ilk kurak yıllarda ana nehirlerde %64 ve 2007–08’de ortalamanın %84 altında), buharlaşma (A sınıfı tava değerleri yılda yaklaşık 1.156’dan 1.586 mm’ye) ve sürekli artan ortalama sıcaklık. Amaç, su kaybını azaltmak için pratik mühendislik müdahalesinin nerede yapılabileceğini bulmaktı."
    },
    tags: ["Research", "Hydrology", "Climate Data", "Water Resources", "Lake Urmia"],
    phases: [
      { key: "concept", progress: 100, status: "completed" }
    ]
  },
  {
    slug: "persona-ai-assistant",
    thumbnail: "/images/projects/thumbs/persona-ai-assistant-sq.jpg",
    categories: ["ai", "software"],
    title: {
      en: "Persona — AI Persona Builder",
      fa: "پرسونا — سازنده پرسونای هوش مصنوعی",
      tr: "Persona — Yapay Zekâ Persona Oluşturucu"
    },
    summary: {
      en: "An AI persona builder: it turns a person's books, speeches and articles into a conversational persona that answers in their voice and style, with long-term memory and context awareness. It works end to end and runs online on a VPS; the current low-cost server makes it slow, so performance is the next step.",
      fa: "سازنده پرسونای هوش مصنوعی: کتاب‌ها، سخنرانی‌ها و مقالات یک شخص را به پرسونایی گفت‌وگومحور تبدیل می‌کند که با لحن و سبک او پاسخ می‌دهد و حافظه بلندمدت و درک کانتکست دارد. به‌طور کامل کار می‌کند و روی یک VPS آنلاین است؛ سرور ارزان فعلی آن را کند کرده و گام بعدی بهبود سرعت است.",
      tr: "Bir yapay zekâ persona oluşturucu: bir kişinin kitaplarını, konuşmalarını ve makalelerini, onun sesi ve üslubuyla yanıt veren, uzun süreli hafızası ve bağlam farkındalığı olan bir sohbet personasına dönüştürür. Uçtan uca çalışıyor ve bir VPS üzerinde çevrimiçi; mevcut düşük maliyetli sunucu onu yavaşlatıyor, sıradaki adım performans."
    },
    tags: ["AI Agents", "LLM", "Orchestration", "Context Memory", "Automation", "TypeScript", "Python"],
    phases: [
      { key: "market_research", progress: 100, status: "completed" },
      { key: "architecture_design", progress: 100, status: "completed" },
      { key: "core_backend", progress: 100, status: "completed" },
      { key: "ai_pipeline_rag", progress: 100, status: "completed" },
      { key: "ui_integration", progress: 80, status: "in_progress" },
      { key: "evaluation_qa", progress: 50, status: "in_progress" },
      { key: "deployment_scale", progress: 40, status: "in_progress" }
    ],
    bottlenecks: [
      {
        task: {
          en: "Context window degradation and token budget management in long-running sessions",
          fa: "افت کیفیت پنجره کانتکست و مدیریت بودجه توکن در نشست‌های طولانی‌مدت",
          tr: "Uzun süreli oturumlarda bağlam penceresi bozulması ve token bütçesi yönetimi"
        },
        isSolved: false
      },
      {
        task: {
          en: "Latency in multi-agent routing and inter-agent task handoffs",
          fa: "تأخیر در مسیریابی چندعاملی و تحویل وظایف بین عامل‌ها",
          tr: "Çoklu ajan yönlendirmesinde ve ajanlar arası görev devrinde gecikme"
        },
        isSolved: false
      }
    ],
    resources: [
      { title: "LangGraph — Multi-Agent Orchestration", url: "https://langchain-ai.github.io/langgraph/" },
      { title: "Chroma — Vector DB for RAG", url: "https://www.trychroma.com" },
      { title: "FastMCP — Model Context Protocol Framework", url: "https://gofastmcp.com" },
      { title: "Next.js", url: "https://nextjs.org" }
    ]
    },
  {
    slug: "menchineh-mobile-game",
    thumbnail: "/images/projects/thumbs/menchineh-mobile-game-logo-sq.jpg",
    categories: ["software", "toys_fun"],
    title: {
      en: "Menchineh — Mench (Ludo) Mobile Game",
      fa: "منچینه — بازی موبایلی منچ",
      tr: "Menchineh — Kızma Birader (Ludo) Mobil Oyunu"
    },
    summary: {
      en: "A mobile Mench (Ludo) game with a classic wooden-board look and menus in Turkish, English and Persian. Offline play against the computer or on the same phone is free classic Mench; online Menchineh adds special powers, coin-entry rooms, friends and private rooms. It runs on its own game server, has guest and \"Login with Bazaar\" sign-in, and version 1.0 has been submitted to Cafe Bazaar; Google Play is next.",
      fa: "بازی موبایلی منچ با ظاهر تخته چوبی کلاسیک و منوهای ترکی، انگلیسی و فارسی. بازی آفلاین با کامپیوتر یا روی یک گوشی، منچ کلاسیک و رایگان است؛ منچینه آنلاین قدرت‌های ویژه، اتاق‌های با ورودی سکه، دوستان و اتاق خصوصی دارد. روی سرور اختصاصی بازی اجرا می‌شود، ورود مهمان و «ورود با بازار» دارد و نسخه ۱.۰ برای کافه‌بازار ارسال شده است؛ گوگل‌پلی مرحله بعد است.",
      tr: "Klasik ahşap tahta görünümlü, Türkçe, İngilizce ve Farsça menülü bir mobil Kızma Birader (Ludo) oyunu. Bilgisayara karşı veya aynı telefonda çevrimdışı oyun ücretsiz klasik oyundur; çevrimiçi Menchineh özel güçler, jetonla girilen odalar, arkadaşlar ve özel odalar ekler. Kendi oyun sunucusunda çalışır, misafir ve \"Bazaar ile giriş\" desteği vardır; 1.0 sürümü Cafe Bazaar'a gönderildi, sırada Google Play var."
    },
    tags: ["Mobile Game", "Android", "Online Multiplayer", "Game Server", "In-App Purchases", "Cafe Bazaar", "Multilingual"],
    phases: [
      { key: "market_research", progress: 100, status: "completed" },
      { key: "architecture_design", progress: 100, status: "completed" },
      { key: "core_backend", progress: 100, status: "completed" },
      { key: "ui_integration", progress: 100, status: "completed" },
      { key: "evaluation_qa", progress: 80, status: "in_progress" },
      { key: "deployment_scale", progress: 50, status: "in_progress" }
    ],
    media: [
      { type: "image", url: "/images/projects/menchineh/menchineh-logo.jpg", alt: "Menchineh logo", caption: { en: "Menchineh app icon", fa: "آیکون بازی منچینه", tr: "Menchineh uygulama simgesi" } },
      { type: "image", url: "/images/projects/menchineh/menchineh-1.jpg", alt: "Menchineh screenshot 1", caption: { en: "Main menu: offline (free) or online with friends", fa: "منوی اصلی: آفلاین رایگان یا آنلاین با دوستان", tr: "Ana menü: çevrimdışı (ücretsiz) veya arkadaşlarla çevrimiçi" } },
      { type: "image", url: "/images/projects/menchineh/menchineh-2.jpg", alt: "Menchineh screenshot 2", caption: { en: "Classic Mench on a 3D wooden board", fa: "منچ کلاسیک روی صفحه سه‌بعدی چوبی", tr: "3D ahşap tahtada klasik oyun" } },
      { type: "image", url: "/images/projects/menchineh/menchineh-3.jpg", alt: "Menchineh screenshot 3", caption: { en: "Rostam's Hand: a power that turns the game around", fa: "دست رستم: ابرقدرتی که ورق بازی را برمی‌گرداند", tr: "Rüstem'in Eli: oyunu tersine çeviren bir güç" } },
      { type: "image", url: "/images/projects/menchineh/menchineh-4.jpg", alt: "Menchineh screenshot 4", caption: { en: "Troublemaker donkey steals an opponent's piece", fa: "شرخر: مهره حریف را می‌دزدد", tr: "Belalı eşek: rakibin taşını çalar" } },
      { type: "image", url: "/images/projects/menchineh/menchineh-5.jpg", alt: "Menchineh screenshot 5", caption: { en: "Zeppelin drops bombs from the sky", fa: "زپلین: از آسمان بمب می‌ریزد", tr: "Zeplin: gökten bomba yağdırır" } },
      { type: "image", url: "/images/projects/menchineh/menchineh-6.jpg", alt: "Menchineh screenshot 6", caption: { en: "Sniper ambushes opponent pieces", fa: "تک‌تیرانداز: در کمین مهره‌های حریف", tr: "Keskin nişancı: rakip taşları pusuda bekler" } },
      { type: "image", url: "/images/projects/menchineh/menchineh-7.jpg", alt: "Menchineh screenshot 7", caption: { en: "4 vs 4: eight-player team game", fa: "۴ در برابر ۴: بازی هشت‌نفره و تیمی", tr: "4'e 4: sekiz kişilik takım oyunu" } },
      { type: "image", url: "/images/projects/menchineh/menchineh-8.jpg", alt: "Menchineh screenshot 8", caption: { en: "Different boards: classic, monkey and beach", fa: "صفحه‌های مختلف: کلاسیک، میمون و ساحل", tr: "Farklı tahtalar: klasik, maymun ve plaj" } }
    ]
  },
  {
    slug: "all-utility-v1",
    thumbnail: "/images/projects/thumbs/all-utility-v1-sq.jpg",
    categories: ["trading", "software"],
    title: {
      en: "All Utility V1 — MetaTrader 4/5 Trading Panel",
      fa: "All Utility V1 — پنل معامله‌گری متاتریدر ۴ و ۵",
      tr: "All Utility V1 — MetaTrader 4/5 İşlem Paneli"
    },
    summary: {
      en: "All Utility V1 puts seven trading modules in one panel on the MetaTrader chart. TRADE sizes each trade from your risk and manages it with several take profits, breakeven and trailing stop. PROTECT closes trades when a daily loss, drawdown or profit target rule is reached. COPY copies trades between MT4 and MT5 terminals on the same computer and reads signals from Telegram channels. JOURNAL shows your statistics, CHART adds news, a market scanner and Renko charts, SIM lets you practise on past prices, and SETUP saves your settings as profiles. Both versions are on the MQL5 Market with a free demo. The panel is a tool and does not promise any result.",
      fa: "All Utility V1 هفت ماژول معاملاتی را در یک پنل روی چارت متاتریدر جمع کرده است. TRADE حجم هر معامله را از ریسک شما حساب می‌کند و آن را با چند حد سود، سربه‌سر و حد ضرر متحرک مدیریت می‌کند. PROTECT با رسیدن به حد زیان روزانه، افت سرمایه یا هدف سود، معاملات را می‌بندد. COPY معاملات را بین ترمینال‌های MT4 و MT5 روی یک کامپیوتر کپی می‌کند و سیگنال‌ها را از کانال‌های تلگرام می‌خواند. JOURNAL آمار شما را نشان می‌دهد، CHART اخبار، اسکنر بازار و چارت رنکو را اضافه می‌کند، SIM امکان تمرین روی قیمت‌های گذشته را می‌دهد و SETUP تنظیمات را به صورت پروفایل ذخیره می‌کند. هر دو نسخه با دموی رایگان در MQL5 Market موجود است. این پنل یک ابزار است و هیچ نتیجه‌ای را تضمین نمی‌کند.",
      tr: "All Utility V1, yedi işlem modülünü MetaTrader grafiğindeki tek bir panelde toplar. TRADE her işlemin lotunu riskinize göre hesaplar ve işlemi birden çok kâr al, başabaş ve iz süren stop ile yönetir. PROTECT, günlük zarar, düşüş veya kâr hedefi kuralına ulaşıldığında işlemleri kapatır. COPY, aynı bilgisayardaki MT4 ve MT5 terminalleri arasında işlem kopyalar ve Telegram kanallarındaki sinyalleri okur. JOURNAL istatistiklerinizi gösterir, CHART haberler, piyasa tarayıcısı ve Renko grafikleri ekler, SIM geçmiş fiyatlarla pratik yapmanızı sağlar, SETUP ise ayarlarınızı profil olarak kaydeder. İki sürüm de ücretsiz demosuyla MQL5 Market'te. Panel bir araçtır ve herhangi bir sonuç vaat etmez."
    },
    buyLinks: ALL_UTILITY_LINKS,
    relatedPage: {
      path: "/technolog-link",
      label: { en: "Get Technolog Link", fa: "دریافت تکنولاگ لینک", tr: "Technolog Link'i indir" },
      note: { en: "Free Windows app for Telegram signals", fa: "برنامهٔ رایگان ویندوز برای سیگنال‌های تلگرام", tr: "Telegram sinyalleri için ücretsiz Windows uygulaması" }
    },
    tags: ["MQL4", "MQL5", "MetaTrader", "Risk Management", "Trade Copier", "Telegram Signals", "News Filter", "Expert Advisor"],
    phases: [
      { key: "market_research", progress: 100, status: "completed" },
      { key: "architecture_design", progress: 100, status: "completed" },
      { key: "core_backend", progress: 100, status: "completed" },
      { key: "ui_integration", progress: 100, status: "completed" },
      { key: "evaluation_qa", progress: 100, status: "completed" },
      { key: "deployment_scale", progress: 100, status: "completed" }
    ],
    media: [
      { type: "image", url: "/images/projects/all-utility-v1/au-trade.jpg", alt: "All Utility V1: Trade tab", caption: { en: "TRADE: lot size from your risk, with entry, SL and TP lines you drag on the chart", fa: "TRADE: حجم بر اساس ریسک شما، با خطوط ورود، حد ضرر و حد سود که روی چارت می‌کشید", tr: "TRADE: riskinize göre lot ve grafikte sürüklediğiniz giriş, SL ve TP çizgileri" } },
      { type: "image", url: "/images/projects/all-utility-v1/au-tps.jpg", alt: "All Utility V1: Take profits tab", caption: { en: "TPs: up to three targets, each closing its own share of the trade", fa: "TPs: تا سه هدف که هرکدام بخشی از معامله را می‌بندد", tr: "TPs: her biri işlemin bir bölümünü kapatan en fazla üç hedef" } },
      { type: "image", url: "/images/projects/all-utility-v1/au-protect.jpg", alt: "All Utility V1: Protect tab", caption: { en: "PROTECT: daily loss, drawdown and profit target rules for the whole account", fa: "PROTECT: قوانین زیان روزانه، افت سرمایه و هدف سود برای کل حساب", tr: "PROTECT: tüm hesap için günlük zarar, düşüş ve kâr hedefi kuralları" } },
      { type: "image", url: "/images/projects/all-utility-v1/au-copy.jpg", alt: "All Utility V1: Copy tab", caption: { en: "COPY: copies trades between MT4 and MT5 terminals on the same computer", fa: "COPY: کپی معاملات بین ترمینال‌های MT4 و MT5 روی یک کامپیوتر", tr: "COPY: aynı bilgisayardaki MT4 ve MT5 terminalleri arasında işlem kopyalar" } },
      { type: "image", url: "/images/projects/all-utility-v1/au-signals.jpg", alt: "All Utility V1: Signals tab", caption: { en: "SIGNALS: trades signals from Telegram channels, including follow-up messages", fa: "SIGNALS: معاملهٔ سیگنال‌های کانال‌های تلگرام، همراه با پیام‌های بعدی آن‌ها", tr: "SIGNALS: Telegram kanallarındaki sinyalleri, takip mesajlarıyla birlikte işleme dönüştürür" } },
      { type: "image", url: "/images/projects/all-utility-v1/au-news.jpg", alt: "All Utility V1: News tab", caption: { en: "NEWS: pauses new trades around events and marks them on the chart", fa: "NEWS: توقف معاملات جدید در اطراف اخبار و نمایش آن‌ها روی چارت", tr: "NEWS: haberler çevresinde yeni işlemleri durdurur ve haberleri grafikte gösterir" } },
      { type: "image", url: "/images/projects/all-utility-v1/au-scan.jpg", alt: "All Utility V1: Scan tab", caption: { en: "SCAN: RSI and EMA signals for every symbol in Market Watch", fa: "SCAN: سیگنال‌های RSI و EMA برای همهٔ نمادهای Market Watch", tr: "SCAN: Market Watch'taki tüm semboller için RSI ve EMA sinyalleri" } },
      { type: "image", url: "/images/projects/all-utility-v1/au-renko.jpg", alt: "All Utility V1: Renko chart", caption: { en: "CUSTOM: Renko, range and tick charts", fa: "CUSTOM: چارت‌های رنکو، رنج و تیک", tr: "CUSTOM: Renko, range ve tick grafikleri" } },
      { type: "image", url: "/images/projects/all-utility-v1/au-sim.jpg", alt: "All Utility V1: Sim tab", caption: { en: "SIM: practise by hand on past prices in the Strategy Tester", fa: "SIM: تمرین معاملهٔ دستی روی قیمت‌های گذشته در Strategy Tester", tr: "SIM: Strategy Tester'da geçmiş fiyatlarla elle işlem pratiği" } }
    ]
  },
  {
    slug: "technolog-link",
    path: "/technolog-link",
    thumbnail: "/images/projects/thumbs/technolog-link-sq.jpg",
    categories: ["trading", "software"],
    title: {
      en: "Technolog Link — Telegram Signals to MetaTrader",
      fa: "تکنولاگ لینک — سیگنال‌های تلگرام در متاتریدر",
      tr: "Technolog Link — Telegram Sinyalleri MetaTrader'da"
    },
    summary: {
      en: "A free Windows app that reads the Telegram channels you are in, private ones too, and passes new signals to the All Utility V1 panel, which trades them in MetaTrader 4 or 5.",
      fa: "برنامهٔ رایگان ویندوز که پیام‌های کانال‌های تلگرام شما، حتی کانال‌های خصوصی، را می‌خواند و سیگنال‌های جدید را به پنل All Utility V1 می‌فرستد تا در متاتریدر ۴ یا ۵ معامله شوند.",
      tr: "Üyesi olduğunuz Telegram kanallarını, özel olanlar dahil, okuyan ve yeni sinyalleri All Utility V1 paneline ileten ücretsiz Windows uygulaması. Panel bu sinyalleri MetaTrader 4 veya 5'te işleme dönüştürür."
    },
    tags: ["Telegram", "Windows", "Python", "MetaTrader", "Trading Signals"],
    phases: [
      { key: "market_research", progress: 100, status: "completed" },
      { key: "architecture_design", progress: 100, status: "completed" },
      { key: "core_backend", progress: 100, status: "completed" },
      { key: "ui_integration", progress: 100, status: "completed" },
      { key: "evaluation_qa", progress: 100, status: "completed" },
      { key: "deployment_scale", progress: 100, status: "completed" }
    ]
  }
];
