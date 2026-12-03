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
    slug: "ang-gas-storage-mof",
    categories: ["energy_storage", "mechatronics"],
    title: {
      fa: "ذخیره‌سازی متان روی MOFها (ANG)",
      en: "Adsorbed Natural Gas (ANG) via MOFs",
      tr: "MOF'lar Üzerinde Metan Depolama (ANG)"
    },
    summary: {
      fa: "پروژه ANG یک سیستم پیشرفته ذخیره‌سازی گاز طبیعی است که به‌جای تکیه صرف بر فشار بالا، از فناوری جذب سطحی روی چارچوب‌های فلزی-آلی (MOF) استفاده می‌کند. این روش با افزایش چگالی ذخیره‌سازی، ایمنی مخازن را بهبود داده و نیاز به فشارهای کاری بسیار بالا را به‌طور قابل‌توجهی کاهش می‌دهد. در این پروژه، ما فرآیند کامل شامل انتخاب و سنتز جاذب‌های نانومتخلخل، طراحی سیستم‌های مکانیکی و ابزار دقیق، تا ساخت پایلوت و نمونه نهایی صنعتی را پیش می‌بریم. چالش اصلی در این مسیر، بهینه‌سازی بستر جاذب برای توزیع یکنواخت گاز و مدیریت حرارتی در حین فرآیند واجذب است. هدف نهایی، دستیابی به یک محصول صنعتی قابل‌اطمینان است که جایگزین بهینه‌ای برای مخازن CNG فعلی باشد. این طرح شامل بررسی‌های فنی دقیق برای تجاری‌سازی و تست‌های میدانی جهت اطمینان از عملکرد سیستم در شرایط واقعی است.",
      en: "The ANG project is an advanced natural gas storage system that utilizes Adsorbed Natural Gas (ANG) technology via Metal-Organic Frameworks (MOFs) instead of high-pressure compression alone. By increasing storage density, this method enhances tank safety and reduces the required working pressures significantly. Throughout this project, we move from the selection and synthesis of nanoporous adsorbents and the design of mechanical and instrumentation systems to the development of a pilot and the final industrial prototype. The primary technical challenge lies in optimizing the adsorbent bed for uniform gas distribution and effective thermal management during the desorption process. The ultimate goal is to deliver a reliable industrial product that serves as an efficient alternative to conventional CNG tanks. This plan encompasses rigorous technical validation for commercialization and field tests to ensure operational reliability under real-world conditions.",
      tr: "ANG projesi, sadece yüksek basınçlı sıkıştırma yerine Metal-Organik Çerçeveler (MOF) aracılığıyla Adsorbe Edilmiş Doğal Gaz (ANG) teknolojisini kullanan gelişmiş bir doğal gaz depolama sistemidir. Bu yöntem, depolama yoğunluğunu artırarak tank güvenliğini iyileştirmekte ve gerekli çalışma basınçlarını önemli ölçüde düşürmektedir. Proje boyunca, nanoporlu adsorbentlerin seçimi ve sentezinden, mekanik ve enstrümantasyon sistemlerinin tasarımına, pilot üretimden nihai endüstriyel prototip geliştirilmesine kadar ilerlemekteyiz. Temel teknik zorluk, gazın homojen dağılımı için adsorbent yatağının optimize edilmesi ve desorpsiyon işlemi sırasında termal yönetimin sağlanmasıdır. Nihai hedef, geleneksel CNG tanklarına verimli bir alternatif oluşturan güvenilir bir endüstriyel ürün sunmaktır. Bu plan, ticarileştirme için titiz teknik validasyonları ve gerçek dünya koşullarında operasyonel güvenilirliği sağlamak için saha testlerini kapsamaktadır."
    },
    tags: ["MOF", "Natural Gas", "Energy Storage", "Nanomaterials", "Process Engineering"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 80, status: "in_progress" },
      { key: "prototyping", progress: 0, status: "pending" }
    ],
    feasibility: {
      estimatedCost: "Medium-High", // به دلیل هزینه‌های ساخت کپسول و جاذب MOF
      marketReadiness: 'pilot',
      roiPotential: "High", // به دلیل جایگزینی ایمن‌تر با CNG
      notes: "پتانسیل بالا در بازار حمل‌ونقل عمومی و سامانه‌های توزیع گاز صنعتی. گلوگاه اقتصادی، هزینه‌ی سنتز MOF در مقیاس صنعتی است."
    },
    bottlenecks: [
      { task: 'Synthesizing industrial-grade MOFs', isSolved: false },
      { task: 'Manifold system design', isSolved: true },
      { task: 'Thermal management during desorption', isSolved: false }
    ]
  },
  {
    slug: "pricing-bot-automation",
    categories: ["software", "ai"],
    title: {
      en: "FastAPI Automated Crypto Pricing Engine",
      fa: "موتور خودکار استعلام قیمت صرافی با FastAPI",
      tr: "FastAPI Otomatik Kripto Fiyat Motoru"
    },
    summary: {
      en: "High-performance pricing service running systemd on VPS, querying APIs with scheduled tasks and SQLite persistence.",
      fa: "سرویس توزیع داده و استعلام لحظه‌ای قیمت روی VPS لینوکس با پردازش پس‌زمینه و ثبت SQLite.",
      tr: "Linux VPS üzerinde systemd ile çalışan, SQLite ve zamanlanmış görevlerle fiyat takip servisi."
    },
    tags: ["FastAPI", "Python", "SQLite", "Systemd"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "firmware", progress: 100, status: "completed" },
      { key: "field_testing", progress: 85, status: "in_progress" }
    ]
  },
  {
    slug: "smart-pet-fountain",
    categories: ["mechatronics", "3d-printing", "pet_supplies", "pump_compressor"],
    title: {
      en: "Smart Hydroponic Pet Water Fountain",
      fa: "فواره هوشمند آب حیوانات خانگی",
      tr: "Akıllı Evcil Hayvan Su Çeşmesi"
    },
    summary: {
      en: "Custom 3D-designed 200mm circular pet fountain with integrated filtration, silent pump mount, and flow optimization.",
      fa: "طراحی و نمونه‌سازی مهندسی بدنه دایره‌ای ۲۰۰ میلی‌متری با جریان آب بهینه و فیلتراسیون یکپارچه.",
      tr: "Entegre filtreleme ve optimize edilmiş su akışına sahip 200 mm 3D tasarımlı evcil hayvan çeşmesi."
    },
    tags: ["FreeCAD", "3D Printing", "Rapid Prototyping"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "prototyping", progress: 60, status: "in_progress" },
      { key: "field_testing", progress: 0, status: "pending" }
    ]
  },
  {
    slug: "vacuum-wax-degasser",
    categories: ["mechatronics", "workshop_tools", "pump_compressor"],
    title: {
      en: "Precision Wax Casting Bubble Removal Chamber",
      fa: "محفظه حباب‌گیری وکیوم قالب‌گیری موم",
      tr: "Hassas Mum Döküm Vakum Gaz Giderme Odası"
    },
    summary: {
      en: "Custom chamber engineering to eliminate micro-bubbles during high-detail casting and resin curing.",
      fa: "طراحی محفظه خلأ جهت حذف حباب‌های میکروسکوپی در فرایند ریخته‌گری دقیق موم و رزین.",
      tr: "Hassas döküm işlemlerinde mikro kabarcıkları yok etmek için tasarlanmış vakum odası."
    },
    tags: ["Mechanical Design", "Vacuum Systems", "Casting"],
    phases: [
      { key: "concept", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "prototyping", progress: 40, status: "in_progress" },
      { key: "field_testing", progress: 0, status: "pending" }
    ]
  },
  {
    slug: "smart-gantry-dispenser",
    categories: ["mechatronics", "workshop_tools", "ai", "microcontroller"],
    title: {
      en: "Precision Automated Gantry Dispenser",
      fa: "سیستم هوشمند گنتری توزیع دقیق مایعات صنعتی",
      tr: "Hassas Otomatik Sıvı Dağıtım Gantry Sistemi"
    },
    summary: {
      en: "High-precision 3-axis CNC dispenser with AI surface scanning, closed-loop stepper control, and automated fluid dynamic tuning.",
      fa: "سیستم سه‌محوره صنعتی با اسکن هوشمند سطح، کنترل حلقه بسته استپر موتورها و بهینه‌سازی دینامیک سیالات در مقیاس صنعتی.",
      tr: "AI yüzey tarama, kapalı döngü step motor kontrolü ve akışkan dinamiği optimizasyonuna sahip 3 eksenli hassas dispenser."
    },
    tags: ["Mechatronics", "CNC", "Embedded Systems", "CFD", "Computer Vision"],
    phases: [
      { key: "ai_research", progress: 100, status: "completed" },
      { key: "concept", progress: 100, status: "completed" },
      { key: "simulation", progress: 100, status: "completed" },
      { key: "cad_design", progress: 100, status: "completed" },
      { key: "electronics", progress: 100, status: "completed" },
      { key: "firmware", progress: 100, status: "completed" },
      { key: "prototyping", progress: 100, status: "completed" },
      { key: "industrial_scale", progress: 65, status: "in_progress" },
      { key: "field_testing", progress: 0, status: "pending" }
    ]
  },
  {
    slug: "persona-ai-assistant",
    categories: ["ai", "software"],
    title: {
      en: "Persona — Autonomous Interactive AI Assistant",
      fa: "پرسونا — دستیار تعاملی خودکار هوش مصنوعی",
      tr: "Persona — Otonom Etkileşimli Yapay Zeka Asistanı"
    },
    summary: {
      en: "A modular AI persona framework integrating natural conversational memory, contextual awareness, task execution pipelines, and local multi-agent orchestration for productivity and automated operations.",
      fa: "چارچوب ماژولار هوش مصنوعی پرسونال با حافظه بلندمدت تعاملی، درک عمیق کانتکست، پایپ‌لاین اجرای خودکار تسک‌ها و مدیریت چندعاملی محلی برای اتوماسیون شخصی و شرکتی.",
      tr: "Uzun vadeli konuşma hafızası, bağlamsal farkındalık, görev yürütme ardışık düzenleri ve yerel çoklu ajan orkestrasyonunu birleştiren modüler yapay zeka persona çerçevesi."
    },
    tags: ["AI Agents", "LLM", "Orchestration", "Context Memory", "Automation", "TypeScript", "Python"],
    phases: [
      { key: "market_research", progress: 100, status: "completed" },
      { key: "architecture_design", progress: 95, status: "in_progress" },
      { key: "core_backend", progress: 80, status: "in_progress" },
      { key: "ai_pipeline_rag", progress: 65, status: "in_progress" },
      { key: "ui_integration", progress: 40, status: "in_progress" },
      { key: "evaluation_qa", progress: 20, status: "in_progress" },
      { key: "deployment_scale", progress: 10, status: "in_progress" }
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
    ],
    media: [
      {
        type: "image",
        url: "/images/projects/persona/hero.webp",
        alt: "Persona AI assistant",
        caption: {
          en: "Persona — autonomous interactive AI assistant",
          fa: "پرسونا — دستیار تعاملی خودکار هوش مصنوعی",
          tr: "Persona — otonom etkileşimli yapay zeka asistanı"
        }
      }
    ]
  }
];
