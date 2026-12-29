/** Downloads page data (EN + AR). To publish a new version, change `version`, `file`, `size`, `date` and `url` below. */
export const MANAGER_DESKTOP = {
  version: '1.0.4',
  file: 'MarkZone-Manager_1.0.4_x64-setup.exe',
  size: '4 MB',
  date: '2026-12-23',
  url: 'https://github.com/MarkZoneTech/markzone-manager-releases/releases/download/v1.0.4/MarkZone-Manager_1.0.4_x64-setup.exe',
  releases: 'https://github.com/MarkZoneTech/markzone-manager-releases/releases/latest',
};

/** Printer drivers hosted on the site (public/downloads). */
export const DRIVERS = [
  { id: 'e-pos-printer-driver', file: 'E-POS-Printer-Driver.exe', url: '/downloads/E-POS-Printer-Driver.exe', size: '3 MB', sha256: '30ea08cbd905d031925cd16815fa22f630503860f06b4d6992ee40009cd359f7', name: 'E-POS Printer Driver', type: 'EXE',
    en: 'Windows installer for the E-POS printer driver. Open the file and follow the steps on screen.',
    ar: 'ملف تثبيت تعريف طابعة E-POS لويندوز. افتح الملف وكمّل الخطوات اللي تظهر لك.' },
  { id: 'easypos-printer-driver', file: 'EasyPOS-Printer-Driver.exe', url: '/downloads/EasyPOS-Printer-Driver.exe', size: '3 MB', sha256: '94c7e79dcbbe75aff4638363546ed01cc124ecf04e9ebfa0ff6956b3ac21f5a1', name: 'EasyPOS Printer Driver', type: 'EXE',
    en: 'Windows installer for the EasyPOS printer driver (English setup). Open the file and follow the steps on screen.',
    ar: 'ملف تثبيت تعريف طابعة EasyPOS لويندوز (إعداد بالإنجليزي). افتح الملف وكمّل الخطوات اللي تظهر لك.' },
];

export const DOWNLOADS = {
  en: {
    title: 'Downloads | MarkZone Technology',
    description: 'MarkZone desktop apps and printer drivers in one place: MarkZone Manager and ZainaApp for Windows, E-POS and EasyPOS drivers. No form, no sign-up.',
    crumb: 'Downloads', eyebrow: 'Downloads',
    h1: 'Download MarkZone apps',
    lead: 'Everything you can download from MarkZone, in one place. Direct links, no form and no sign-up.',
    items: [
      {
        id: 'markzone-manager', name: 'MarkZone Manager', kind: 'Desktop app for Windows',
        desc: 'Accounting and business management for UAE companies: sales, purchases, bank, stock, VAT201, payroll and contracts, in Arabic and English.',
        btn: 'Download for Windows', meta: ['Version', 'Windows 64-bit', 'File size'],
        all: 'All versions on GitHub', page: 'About MarkZone Manager',
      },
    ],
    zaina: {
      kind: 'Desktop app for salons and spas',
      desc: 'Salon and spa management: calendar, sales, online bookings, staff commissions and client ratings, in Arabic and English. The desktop app opens ZainaApp in its own window and updates itself.',
      page: 'About ZainaApp',
      stepsH: 'How to install ZainaApp',
      steps: ['Download the installer with the button above, once it appears.', 'Open the file and follow the steps on screen, in Arabic or English.', 'Open ZainaApp from the desktop and sign in with your usual email and password. Your bookings and clients are already there.'],
      note: 'Windows may show a blue “Windows protected your PC” message the first time. If you downloaded the file from this page, choose “More info”, then “Run anyway”.',
    },
    stepsH: 'How to install MarkZone Manager',
    steps: ['Download the installer with the button above.', 'Open the downloaded file and follow the steps on screen.', 'Open MarkZone Manager and sign in with the account MarkZone created for you.'],
    noAcct: "Don't have an account yet? MarkZone creates it for you and sends an invitation. Message us on WhatsApp to start, or book a free 1-hour trial on Zoom.",
    wa: "Hi MarkZone, I'd like to get MarkZone Manager",
    waBtn: 'Message us on WhatsApp',
    drvH: 'Printer drivers', drvLead: 'Drivers for receipt printers used with MarkZone POS apps. Direct download, no form.', dlBtn: 'Download', sizeL: 'Size', fileL: 'File',
    moreH: 'Looking for another file?',
    more: 'Product catalogues and brochures will be added to this page. If you need something now, message us and we will send it.',
    faqH: 'Common questions',
    faq: [
      ['Which computers do the desktop apps run on?', 'Windows 64-bit. MarkZone Manager and ZainaApp also run in the browser on any computer, tablet and phone.'],
      ['Do I need an account to use the apps?', 'Yes. Anyone can download an installer, but you sign in with the account MarkZone created for you.'],
      ['Do I lose anything if I use the browser instead?', 'No. The desktop app and the browser show the same account and the same data. The desktop app gives you an icon on the desktop and its own window.'],
      ['How do I get a new version?', 'The ZainaApp desktop app updates itself. For any app you can also download the latest installer from this page and install it over the old one. Your data is not affected.'],
      ['How much is MarkZone Manager?', 'Plans start at 2,000 AED for the first year, with set-up and training, then 500 AED per year. See all plans on the MarkZone Manager page.'],
      ['Where do I get help?', 'Message us on WhatsApp daily 10 AM – 10 PM, except Sunday.'],
    ] as [string, string][],
  },
  ar: {
    title: 'التحميلات | ماركزون تكنولوجي',
    description: 'تطبيقات ماركزون لسطح المكتب وتعريفات الطابعات في مكان واحد: MarkZone Manager وZainaApp لويندوز، وتعريفات E-POS وEasyPOS. بدون نموذج ولا تسجيل.',
    crumb: 'التحميلات', eyebrow: 'التحميلات',
    h1: 'حمّل تطبيقات ماركزون',
    lead: 'كل اللي تقدر تحمّله من ماركزون في مكان واحد. روابط مباشرة، بدون تعبئة نموذج ولا تسجيل.',
    items: [
      {
        id: 'markzone-manager', name: 'MarkZone Manager', kind: 'تطبيق سطح المكتب لويندوز',
        desc: 'محاسبة وإدارة أعمال لشركات الإمارات: المبيعات والمشتريات والبنك والمخزون وإقرار VAT201 والرواتب والعقود، بالعربي والإنجليزي.',
        btn: 'حمّل لويندوز', meta: ['الإصدار', 'Windows 64-bit', 'حجم الملف'],
        all: 'كل الإصدارات على GitHub', page: 'تعرّف على MarkZone Manager',
      },
    ],
    zaina: {
      kind: 'تطبيق سطح المكتب للصالونات والسبا',
      desc: 'إدارة الصالونات والسبا: التقويم والمبيعات والحجز أونلاين وعمولات الموظفين وتقييم العملاء، بالعربي والإنجليزي. تطبيق سطح المكتب يفتح ZainaApp في نافذة بروحه ويحدّث نفسه بنفسه.',
      page: 'تعرّف على ZainaApp',
      stepsH: 'كيف تثبّت ZainaApp؟',
      steps: ['حمّل ملف التثبيت من الزر فوق، أول ما يظهر.', 'افتح الملف وكمّل الخطوات اللي تظهر لك، بالعربي أو الإنجليزي.', 'افتح ZainaApp من سطح المكتب وسجّل دخولك بنفس الإيميل وكلمة السر. حجوزاتك وعملاءك بتلقاهم موجودين.'],
      note: 'يمكن ويندوز يطلع لك أول مرة رسالة زرقا «Windows protected your PC». إذا منزّل الملف من هالصفحة، اضغط «More info» وعقبها «Run anyway».',
    },
    stepsH: 'كيف تثبّت MarkZone Manager؟',
    steps: ['حمّل ملف التثبيت من الزر فوق.', 'افتح الملف اللي نزّلته وكمّل الخطوات اللي تظهر لك.', 'افتح MarkZone Manager وسجّل دخولك بالحساب اللي سوّيناه لك.'],
    noAcct: 'ما عندك حساب للحين؟ ماركزون تسوي لك الحساب وتطرش لك دعوة. راسلنا على الواتساب عشان تبدأ، أو احجز تجربة مجانية ساعة على Zoom.',
    wa: 'هلا ماركزون، أبا MarkZone Manager',
    waBtn: 'راسلنا على الواتساب',
    drvH: 'تعريفات الطابعات', drvLead: 'تعريفات طابعات الإيصالات اللي تشتغل مع تطبيقات ماركزون للكاشير. تحميل مباشر بدون نموذج.', dlBtn: 'تحميل', sizeL: 'الحجم', fileL: 'الملف',
    moreH: 'تدور على ملف ثاني؟',
    more: 'بنضيف في هالصفحة كتالوجات المنتجات والبروشورات. وإذا تحتاج شي الحين راسلنا ونطرشه لك.',
    faqH: 'أسئلة شائعة',
    faq: [
      ['على أي كمبيوتر تشتغل تطبيقات سطح المكتب؟', 'ويندوز 64-bit. وMarkZone Manager وZainaApp يشتغلون بعد من المتصفح على أي كمبيوتر وتابلت وتلفون.'],
      ['أحتاج حساب عشان أستخدم التطبيقات؟', 'هيه. أي أحد يقدر ينزّل ملف التثبيت، بس تسجّل دخولك بالحساب اللي سوته لك ماركزون.'],
      ['ينقص علي شي إذا استخدمت المتصفح؟', 'لا. تطبيق سطح المكتب والمتصفح يعرضون نفس الحساب ونفس البيانات. التطبيق يعطيك أيقونة على سطح المكتب ونافذة بروحه.'],
      ['كيف يوصلني الإصدار اليديد؟', 'تطبيق ZainaApp لسطح المكتب يحدّث نفسه بنفسه. وأي تطبيق تقدر بعد تنزّل آخر إصدار له من هالصفحة وتثبته فوق القديم، وبياناتك ما تتأثر.'],
      ['بكم MarkZone Manager؟', 'الباقات تبدأ من 2,000 درهم لأول سنة مع التجهيز والتدريب، وبعدها 500 درهم بالسنة. شوف كل الباقات في صفحة MarkZone Manager.'],
      ['وين ألقى مساعدة؟', 'راسلنا على الواتساب يومياً من 10 الصبح إلى 10 الليل، ما عدا الأحد.'],
    ] as [string, string][],
  },
};
