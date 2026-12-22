export type LinkLocale = 'en' | 'fa' | 'tr';

interface LinkContent {
  metaTitle: string;
  title: string;
  intro: string;
  download: string;
  guide: string;
  version: string;
  system: string;
  needs: string;
  startTitle: string;
  steps: { title: string; body: string }[];
  doesTitle: string;
  does: string[];
  safeTitle: string;
  safe: string[];
  checksum: string;
  risk: string;
  shotMain: string;
  shotChats: string;
}

export const content: Record<LinkLocale, LinkContent> = {
  en: {
    metaTitle: 'Copy Telegram signals to MetaTrader',
    title: 'Copy signals from any Telegram channel you are in',
    intro:
      'Technolog Link is a small Windows app that reads your Telegram channels, private ones too, and passes new messages to the All Utility V1 panel. The panel trades them in MetaTrader 4 or 5.',
    download: 'Download for Windows',
    guide: 'Read the guide (PDF)',
    version: 'Version',
    system: 'Windows 10 or later, 64-bit',
    needs: 'Technolog Link does not trade by itself. It needs the All Utility V1 panel, which is coming to the MQL5 Market.',
    startTitle: 'Get started',
    steps: [
      { title: 'Open the app', body: 'Put it on the same computer or VPS as MetaTrader. There is nothing to install.' },
      { title: 'Connect Telegram', body: 'Add your free Telegram API key and sign in with your phone number. The guide shows each step.' },
      { title: 'Choose the channels', body: 'Tick the channels whose signals you want to trade.' },
      { title: 'Set up the panel', body: 'In All Utility V1, open COPY, then SIGNALS, and choose VIA MY ACCOUNT. Start in TEST mode, which places no trades.' },
    ],
    doesTitle: 'What gets copied',
    does: [
      'New signals, with the symbol, entry, stop loss and up to five take profits.',
      'Follow-up messages, such as close, close half and move the stop to entry.',
      'Edits. When the channel changes a signal, its open trades are updated.',
      'Messages posted while the app is open. Leave it running while you trade.',
    ],
    safeTitle: 'Your Telegram account',
    safe: [
      'The app only reads messages. It never posts or sends anything.',
      'Your sign-in and API key stay on your computer. They are not sent to us.',
      'You can sign out at any time, in the app or on your phone.',
      'Windows may say it does not recognise the app. Continue only if you downloaded it from this page.',
    ],
    checksum: 'To check your download, compare its SHA-256 with this one:',
    risk: 'Trading can lose all the money in your account. Technolog Link carries over the signals you choose and gives no investment advice. Try it on a demo account first.',
    shotMain: 'Technolog Link listening to a channel and showing its latest messages',
    shotChats: 'The channel list in Technolog Link, with one channel ticked',
  },
  fa: {
    metaTitle: 'کپی سیگنال‌های تلگرام در متاتریدر',
    title: 'سیگنال هر کانال تلگرامی را که عضو آن هستید کپی کنید',
    intro:
      'تکنولاگ لینک یک برنامهٔ کوچک ویندوز است که پیام‌های کانال‌های تلگرام شما، حتی کانال‌های خصوصی، را می‌خواند و به پنل All Utility V1 می‌فرستد. پنل آن‌ها را در متاتریدر ۴ یا ۵ معامله می‌کند.',
    download: 'دانلود برای ویندوز',
    guide: 'راهنما (PDF انگلیسی)',
    version: 'نسخهٔ',
    system: 'ویندوز ۱۰ یا جدیدتر، ۶۴ بیتی',
    needs: 'تکنولاگ لینک به‌تنهایی معامله نمی‌کند. برای کار با آن به پنل All Utility V1 نیاز دارید که به‌زودی در MQL5 Market عرضه می‌شود.',
    startTitle: 'شروع کار',
    steps: [
      { title: 'برنامه را باز کنید', body: 'آن را روی همان کامپیوتر یا VPS بگذارید که متاتریدر روی آن است. نیازی به نصب ندارد.' },
      { title: 'به تلگرام وصل شوید', body: 'کلید API رایگان تلگرام خود را وارد کنید و با شمارهٔ موبایل وارد شوید. راهنما همهٔ مراحل را نشان می‌دهد.' },
      { title: 'کانال‌ها را انتخاب کنید', body: 'کانال‌هایی را که می‌خواهید سیگنالشان معامله شود تیک بزنید.' },
      { title: 'پنل را تنظیم کنید', body: 'در All Utility V1 به COPY و سپس SIGNALS بروید و VIA MY ACCOUNT را انتخاب کنید. با حالت TEST شروع کنید که هیچ معامله‌ای باز نمی‌کند.' },
    ],
    doesTitle: 'چه چیزهایی کپی می‌شود',
    does: [
      'سیگنال‌های جدید، همراه با نماد، نقطهٔ ورود، حد ضرر و حداکثر پنج حد سود.',
      'پیام‌های بعدی، مانند بستن، بستن نیمی از حجم و بردن حد ضرر به نقطهٔ ورود (به انگلیسی).',
      'ویرایش‌ها. وقتی کانال سیگنالی را تغییر دهد، معاملات باز آن به‌روز می‌شوند.',
      'پیام‌هایی که هنگام باز بودن برنامه ارسال شوند. تا وقتی معامله می‌کنید برنامه را باز نگه دارید.',
    ],
    safeTitle: 'حساب تلگرام شما',
    safe: [
      'برنامه فقط پیام‌ها را می‌خواند و هرگز چیزی ارسال نمی‌کند.',
      'اطلاعات ورود و کلید API فقط روی کامپیوتر شما می‌ماند و برای ما فرستاده نمی‌شود.',
      'هر زمان بخواهید می‌توانید از داخل برنامه یا از گوشی خود خارج شوید.',
      'ممکن است ویندوز بگوید برنامه را نمی‌شناسد. فقط اگر آن را از همین صفحه دانلود کرده‌اید ادامه دهید.',
    ],
    checksum: 'برای بررسی فایل دانلودشده، SHA-256 آن را با این مقدار مقایسه کنید:',
    risk: 'معامله‌گری می‌تواند به از دست رفتن تمام پول حساب شما منجر شود. تکنولاگ لینک فقط سیگنال‌هایی را که انتخاب می‌کنید منتقل می‌کند و توصیهٔ سرمایه‌گذاری نمی‌دهد. ابتدا آن را روی حساب دمو امتحان کنید.',
    shotMain: 'تکنولاگ لینک در حال خواندن یک کانال و نمایش آخرین پیام‌ها',
    shotChats: 'فهرست کانال‌ها در تکنولاگ لینک با یک کانال تیک‌خورده',
  },
  tr: {
    metaTitle: "Telegram sinyallerini MetaTrader'a kopyalayın",
    title: 'Üyesi olduğunuz her Telegram kanalından sinyal kopyalayın',
    intro:
      "Technolog Link, özel kanallar dahil Telegram kanallarınızı okuyan ve yeni mesajları All Utility V1 paneline ileten küçük bir Windows uygulamasıdır. Panel bu sinyalleri MetaTrader 4 veya 5'te işleme çevirir.",
    download: 'Windows için indir',
    guide: 'Kılavuz (İngilizce PDF)',
    version: 'Sürüm',
    system: 'Windows 10 veya üzeri, 64 bit',
    needs: "Technolog Link tek başına işlem açmaz. Yakında MQL5 Market'te satışa çıkacak All Utility V1 paneliyle birlikte çalışır.",
    startTitle: 'Başlangıç',
    steps: [
      { title: 'Uygulamayı açın', body: "MetaTrader'ın çalıştığı bilgisayara veya VPS'e koyun. Kurulum gerekmez." },
      { title: "Telegram'a bağlanın", body: 'Ücretsiz Telegram API anahtarınızı girin ve telefon numaranızla oturum açın. Kılavuz her adımı gösterir.' },
      { title: 'Kanalları seçin', body: 'Sinyallerini kullanmak istediğiniz kanalları işaretleyin.' },
      { title: 'Paneli ayarlayın', body: "All Utility V1'de COPY, ardından SIGNALS sekmesini açın ve VIA MY ACCOUNT seçeneğini seçin. İşlem açmayan TEST moduyla başlayın." },
    ],
    doesTitle: 'Neler kopyalanır',
    does: [
      'Yeni sinyaller: sembol, giriş, zarar durdur ve en fazla beş kâr al seviyesi.',
      'Kapat, yarısını kapat ve stopu girişe taşı gibi takip mesajları (İngilizce).',
      'Düzenlemeler. Kanal bir sinyali değiştirdiğinde açık işlemleri de güncellenir.',
      'Uygulama açıkken gönderilen mesajlar. İşlem yaptığınız sürece açık bırakın.',
    ],
    safeTitle: 'Telegram hesabınız',
    safe: [
      'Uygulama yalnızca mesajları okur. Hiçbir zaman mesaj göndermez.',
      'Oturum bilgileriniz ve API anahtarınız bilgisayarınızda kalır. Bize gönderilmez.',
      'İstediğiniz zaman uygulamadan veya telefonunuzdan oturumu kapatabilirsiniz.',
      'Windows uygulamayı tanımadığını söyleyebilir. Yalnızca bu sayfadan indirdiyseniz devam edin.',
    ],
    checksum: 'İndirdiğiniz dosyayı kontrol etmek için SHA-256 değerini bununla karşılaştırın:',
    risk: 'İşlem yapmak hesabınızdaki tüm parayı kaybettirebilir. Technolog Link yalnızca seçtiğiniz sinyalleri aktarır, yatırım tavsiyesi vermez. Önce demo hesapta deneyin.',
    shotMain: 'Bir kanalı dinleyen ve son mesajları gösteren Technolog Link',
    shotChats: "Technolog Link'te bir kanalın işaretlendiği kanal listesi",
  },
};
