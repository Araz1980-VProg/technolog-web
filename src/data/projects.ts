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
  { id: "lighting", label: { fa: "روشنایی", en: "Lighting", tr: "Aydınlatma" } },
  { id: "toys_fun", label: { fa: "اسباب بازی و سرگرمی", en: "Toys & Gadgets", tr: "Oyuncak ve Hobi" } },
];

export interface Project {
  slug: string;
  categories: string[];
  title: { fa: string; en: string; tr: string };
  summary: { fa: string; en: string; tr: string };
  tags: string[];
  phases?: ProjectPhase[];
  // فیلدهای جدید:
  bottlenecks?: Bottleneck[];
  resources?: Resource[];
  media?: MediaContent[];
  feasibility?: Feasibility; // بخش جدید
}

export const projects: Project[] = [
  {
    slug: "technolog-smart-farm-nodes",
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
    ]
  },
  {
    slug: "enercrop-mini-proportional-valve",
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
    ]
  },
  {
    slug: "enercrop-mass-flow-controller",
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
    ]
  },
  {
    slug: "enercrop-pressure-controller",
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
    ]
  },
  {
    slug: "windcrop-urban-wind-turbine",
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
    tags: ["HAWT", "SolidWorks", "Axial-Flux PMSG", "Wind Energy", "Telemonitoring"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "simulation", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "prototyping", progress: 0, status: "pending" }
    ]
  },
  {
    slug: "axial-flux-generator-design-app",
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
    ]
  },
  {
    slug: "technolog-minimal-lamp",
    categories: ["lighting", "home_appliances", "3d-printing"],
    title: {
      en: "Technolog Minimal Reading Lamp",
      fa: "چراغ مطالعه مینیمال تکنولاگ",
      tr: "Technolog Minimal Okuma Lambası"
    },
    summary: {
      en: "A minimal desk reading lamp designed and built by Technolog, from design to packaging. Units are produced and boxed, ready for sale.",
      fa: "یک چراغ مطالعه رومیزی مینیمال که تکنولاگ از طراحی تا بسته‌بندی آن را ساخته است. نمونه‌ها تولید و بسته‌بندی شده و آماده فروش هستند.",
      tr: "Technolog tarafından tasarımdan ambalaja kadar geliştirilen minimal bir masa okuma lambası. Üniteler üretildi ve kutulandı; satışa hazır."
    },
    tags: ["Product Design", "LED", "3D Printing", "Packaging"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "prototyping", progress: 100, status: "completed" },
      { key: "industrial_scale", progress: 50, status: "in_progress" }
    ]
  },
  {
    slug: "archimedes-wind-turbine-10w",
    categories: ["wind_turbine", "energy_generation", "3d-printing"],
    title: {
      en: "3D-Printed 10 W Archimedes Wind Turbine",
      fa: "توربین بادی ارشمیدسی ۱۰ واتی چاپ سه‌بعدی",
      tr: "3D Baskılı 10 W Arşimet Rüzgâr Türbini"
    },
    summary: {
      en: "A small Archimedes spiral wind turbine (about 10 W) printed in 3D: a quiet, compact generator idea for small off-grid loads such as farm sensor nodes.",
      fa: "یک توربین بادی کوچک مارپیچ ارشمیدسی (حدود ۱۰ وات) که با چاپ سه‌بعدی ساخته شده؛ ایده‌ای کم‌صدا و فشرده برای تأمین برق مصرف‌کننده‌های کوچک مستقل از شبکه مانند ماژول‌های حسگر مزرعه.",
      tr: "3D baskıyla üretilmiş küçük bir Arşimet spiral rüzgâr türbini (yaklaşık 10 W): tarım sensör modülleri gibi şebekeden bağımsız küçük yükler için sessiz ve kompakt bir jeneratör fikri."
    },
    tags: ["Wind Energy", "3D Printing", "Off-grid", "Renewable Energy"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "prototyping", progress: 70, status: "in_progress" },
      { key: "field_testing", progress: 0, status: "pending" }
    ]
  },
  {
    slug: "mini-stirling-engine",
    categories: ["energy_generation", "mechatronics"],
    title: {
      en: "Mini Stirling Engine — Built Prototype",
      fa: "موتور استرلینگ کوچک — نمونه ساخته‌شده",
      tr: "Mini Stirling Motoru — Üretilmiş Prototip"
    },
    summary: {
      en: "A small hot-air (Stirling) engine designed in SolidWorks through several versions (V0.1 → V1.0) with full part drawings, then machined from brass and aluminum and run as a working prototype in 2016. It was a hands-on study of heat engines for small off-grid power and solar heat use.",
      fa: "یک موتور هوای گرم (استرلینگ) کوچک که طی چند نسخه (V0.1 ← V1.0) با نقشه کامل قطعات در SolidWorks طراحی شد، سپس از برنج و آلومینیوم ماشین‌کاری و در سال ۲۰۱۶ به‌عنوان نمونه کارا راه‌اندازی شد. یک مطالعه عملی روی موتورهای حرارتی برای تولید برق کوچک مستقل از شبکه و استفاده از گرمای خورشید.",
      tr: "SolidWorks’te birkaç sürümde (V0.1 → V1.0) tüm parça çizimleriyle tasarlanan, ardından pirinç ve alüminyumdan işlenerek 2016’da çalışan prototip olarak çalıştırılan küçük bir sıcak hava (Stirling) motoru. Şebekeden bağımsız küçük güç üretimi ve güneş ısısı kullanımı için ısı motorları üzerine uygulamalı bir çalışma."
    },
    tags: ["Stirling Engine", "SolidWorks", "Machining", "Thermodynamics"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "prototyping", progress: 100, status: "completed" }
    ],
    media: [
      {
        type: "image",
        url: "/images/projects/mini-stirling.jpg",
        alt: "Machined brass mini Stirling engine",
        caption: { en: "The finished mini Stirling engine (2016)", fa: "موتور استرلینگ کوچک ساخته‌شده (۲۰۱۶)", tr: "Tamamlanmış mini Stirling motoru (2016)" }
      }
    ]
  },
  {
    slug: "ang-gas-storage-mof",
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
    ]
  },
  {
    slug: "instagram-price-bot",
    categories: ["software"],
    title: {
      en: "Instagram Shop Price Bot (USDT → Toman)",
      fa: "ربات قیمت‌گذاری فروشگاه اینستاگرام (تتر ← تومان)",
      tr: "Instagram Mağaza Fiyat Botu (USDT → Toman)"
    },
    summary: {
      en: "A small automation built for selling Technolog products on Instagram. The bot reads the live USDT-to-Toman rate from a website, recalculates product prices, and answers customers automatically when they ask for a price in DMs or with commands. It ran as a Python (FastAPI) service on a Linux VPS with systemd and SQLite.",
      fa: "یک اتوماسیون کوچک برای فروش محصولات تکنولاگ در اینستاگرام. ربات نرخ لحظه‌ای تتر به تومان را از یک وب‌سایت می‌خواند، قیمت محصولات را دوباره محاسبه می‌کند و وقتی مشتری در دایرکت یا با دستور قیمت می‌پرسد، خودکار پاسخ می‌دهد. به‌صورت سرویس پایتون (FastAPI) روی VPS لینوکس با systemd و SQLite اجرا می‌شد.",
      tr: "Technolog ürünlerini Instagram’da satmak için geliştirilmiş küçük bir otomasyon. Bot, canlı USDT-Toman kurunu bir web sitesinden okur, ürün fiyatlarını yeniden hesaplar ve müşteriler DM’de ya da komutla fiyat sorduğunda otomatik yanıt verir. Linux VPS üzerinde systemd ve SQLite ile Python (FastAPI) servisi olarak çalıştı."
    },
    tags: ["Python", "FastAPI", "Instagram", "SQLite", "systemd"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "firmware", progress: 100, status: "completed" },
      { key: "field_testing", progress: 100, status: "completed" }
    ]
  },
  {
    slug: "smart-pet-fountain",
    categories: ["3d-printing", "pet_supplies", "pump_compressor"],
    title: {
      en: "Pet Water Fountain (200 mm)",
      fa: "آبخوری چرخشی حیوانات خانگی (۲۰۰ میلی‌متر)",
      tr: "Evcil Hayvan Su Çeşmesi (200 mm)"
    },
    summary: {
      en: "A 200 mm round pet water fountain designed for 3D printing, with a built-in filter, a quiet pump mount and an optimized water flow path. The full design is ready in SolidWorks.",
      fa: "آبخوری دایره‌ای ۲۰۰ میلی‌متری برای حیوانات خانگی، طراحی‌شده برای چاپ سه‌بعدی، با فیلتر داخلی، محل نصب پمپ کم‌صدا و مسیر جریان بهینه. طراحی کامل در SolidWorks آماده است.",
      tr: "3D baskı için tasarlanmış, dahili filtreli, sessiz pompa yuvalı ve optimize su akış yollu 200 mm yuvarlak evcil hayvan su çeşmesi. Tam tasarım SolidWorks’te hazır."
    },
    tags: ["SolidWorks", "3D Printing", "Product Design"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "prototyping", progress: 0, status: "pending" }
    ]
  },
  {
    slug: "persona-ai-assistant",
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
  }
];
