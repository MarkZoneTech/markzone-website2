/** Downloads page data (EN + AR). To publish a new version, change `version`, `file`, `size`, `date` and `url` below. */
export const MANAGER_DESKTOP = {
  version: '1.0.0',
  file: 'MarkZone-Manager_1.0.0_x64-setup.exe',
  size: '4 MB',
  date: '2026-12-07',
  url: 'https://github.com/MarkZoneTech/markzone-manager-releases/releases/download/v1.0.0/MarkZone-Manager_1.0.0_x64-setup.exe',
  releases: 'https://github.com/MarkZoneTech/markzone-manager-releases/releases/latest',
};

/** Printer drivers hosted on the site (public/downloads). */
export const DRIVERS = [
  { id: 'e-pos-printer-driver', file: 'E-POS-Printer-Driver.exe', url: '/downloads/E-POS-Printer-Driver.exe', size: '3 MB', sha256: '30ea08cbd905d031925cd16815fa22f630503860f06b4d6992ee40009cd359f7', name: 'E-POS Printer Driver', type: 'EXE',
    en: 'Windows installer for the E-POS printer driver. Open the file and follow the steps on screen.',
    ar: 'ملف تثبيت تعريف طابعة E-POS لويندوز. افتح الملف وكمّل الخطوات اللي تظهر لك.' },
  { id: 'easypos-printer-driver', file: 'EasyPOS-Printer-Driver.daa', url: '/downloads/EasyPOS-Printer-Driver.daa', size: '21 MB', sha256: 'a3131b2f6241460e37d406bd601e751113e142668966a1c7cd776bfed84fdc9d', name: 'EasyPOS Printer Driver', type: 'DAA',
    en: 'EasyPOS printer driver as a DAA disc image (PowerISO format). Open it with PowerISO or a similar tool, then run the installer inside.',
    ar: 'تعريف طابعة EasyPOS بصيغة DAA (صورة قرص من PowerISO). افتحه ببرنامج PowerISO أو برنامج مشابه، وبعدها شغّل ملف التثبيت اللي داخله.' },
  { id: 'pos80-printer-driver', file: 'POS80-Printer-Driver.exe', url: '/downloads/POS80-Printer-Driver.exe', size: '3 MB', sha256: '94c7e79dcbbe75aff4638363546ed01cc124ecf04e9ebfa0ff6956b3ac21f5a1', name: 'POS80 Printer Driver', type: 'EXE',
    en: 'Windows installer for the POS80 printer driver (English setup, 2019 release). Open the file and follow the steps on screen.',
    ar: 'ملف تثبيت تعريف طابعة POS80 لويندوز (إعداد بالإنجليزي، إصدار 2019). افتح الملف وكمّل الخطوات اللي تظهر لك.' },
];

export const DOWNLOADS = {
  en: {
    title: 'Downloads | MarkZone Technology',
    description: 'Download MarkZone Manager for Windows and printer drivers (E-POS, EasyPOS). Direct links, no form, no sign-up.',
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
      ['Which computers does the desktop app run on?', 'The current version is for Windows 64-bit. Other systems are not available yet. MarkZone Manager also runs in the browser on computer, tablet and phone.'],
      ['Do I need an account to use the app?', 'Yes. Anyone can download the installer, but you sign in with a MarkZone Manager account. MarkZone creates your account and sends you an invitation.'],
      ['How much is MarkZone Manager?', '2,000 AED the first time, including the first year, then 500 AED per year, with all features included.'],
      ['Where do I get help?', 'Message us on WhatsApp daily 10 AM – 10 PM, except Sunday.'],
    ] as [string, string][],
  },
  ar: {
    title: 'التحميلات | ماركزون تكنولوجي',
    description: 'حمّل MarkZone Manager لويندوز وتعريفات الطابعات (E-POS وEasyPOS). روابط مباشرة بدون نموذج ولا تسجيل.',
    crumb: 'التحميلات', eyebrow: 'التحميلات',
    h1: 'حمّل تطبيقات ماركزون',
    lead: 'كل اللي تقدر تحمّله من ماركزون في مكان واحد. روابط مباشرة، بدون تعبئة نموذج ولا تسجيل.',
    items: [
      {
        id: 'markzone-manager', name: 'MarkZone Manager', kind: 'تطبيق سطح المكتب لويندوز',
        desc: 'محاسبة وإدارة أعمال لشركات الإمارات: المبيعات والمشتريات والبنك والمخزون وإقرار VAT201 والرواتب والعقود، بالعربي والإنجليزي.',
        btn: 'حمّل لويندوز', meta: ['الإصدار', 'ويندوز 64-bit', 'حجم الملف'],
        all: 'كل الإصدارات على GitHub', page: 'تعرّف على MarkZone Manager',
      },
    ],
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
      ['على أي جهاز يشتغل تطبيق سطح المكتب؟', 'الإصدار الحالي لويندوز 64-bit. الأنظمة الثانية مب متوفرة للحين. وMarkZone Manager يشتغل بعد من المتصفح على الكمبيوتر والتابلت والتلفون.'],
      ['أحتاج حساب عشان أستخدم التطبيق؟', 'هيه. أي أحد يقدر ينزّل ملف التثبيت، بس تسجّل دخولك بحساب MarkZone Manager. ماركزون تسوي لك الحساب وتطرش لك دعوة.'],
      ['بكم MarkZone Manager؟', '2,000 درهم أول مرة وتشمل السنة الأولى، وبعدها 500 درهم بالسنة، وكل المزايا داخلة.'],
      ['وين ألقى مساعدة؟', 'راسلنا على الواتساب يومياً من 10 الصبح إلى 10 الليل، ما عدا الأحد.'],
    ] as [string, string][],
  },
};
