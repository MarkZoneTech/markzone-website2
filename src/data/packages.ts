// POS packages (hardware + app) — facts from the Master File, approved 11 Dec 2026.
// Starter packages: never name the third-party app, never call it ours or "in-house",
// no card payment claims, no extras or accessory prices, no VAT wording, no Tamara.
type L = 'en' | 'ar';
export interface PackText {
  name: string; tag: string; title: string; desc: string; lead: string; card: string; priceNote: string;
  hardware: [string, string][]; includes: string[]; limits?: string[]; excluded?: string[];
  note?: string; faq: [string, string][]; waText: string; alt: string;
}
export interface Pack { slug: string; group: 'business' | 'starter'; price: string; priceValue: number; image: string; en: PackText; ar: PackText }

// ---- Shared Starter Package wording ----
const S = {
  en: {
    includes: ['Free subscription POS app (third-party)', 'Follow your sales online, as the owner', 'VAT support in the app', 'First installation and training, up to 2 hours, in all 7 emirates', 'Setup of the app and your shop menu', 'A very big menu should be sent to us in Excel', 'Data migration from Excel (where available)', 'Free phone and WhatsApp support for as long as you need it, daily 10 AM – 10 PM, Sunday off', 'One-year dealer warranty on the hardware'],
    limits: ['1 user', '1 month of sales history', 'No purchases', 'No user management'],
    excluded: ['Paper rolls (you can get them from book shops)', 'On-site visits after the first installation'],
    note: 'Support covers the package devices and app use. The third-party app’s features and terms may change.',
    priceNote: 'One-time price. No yearly renewal.',
    faq: [
      ['Is there anything else to pay later?', 'Nothing more to pay to MarkZone: it is a one-time package price with no yearly renewal.'],
      ['How do I pay?', '50% in advance and 50% after installation.'],
      ['Can I move to a bigger system later?', 'Yes. You can move up to MarkZone apps and keep the same hardware.'],
    ] as [string, string][],
  },
  ar: {
    includes: ['تطبيق كاشير باشتراك مجاني (من طرف ثالث)', 'تتابع مبيعاتك أونلاين وانت صاحب المحل', 'التطبيق يدعم ضريبة القيمة المضافة', 'أول تركيب وتدريب، لين ساعتين، في الإمارات السبع', 'إعداد التطبيق ومنيو المحل', 'إذا المنيو كبير وايد، لازم ترسله لنا في ملف Excel', 'نقل البيانات من Excel (إذا متوفر)', 'دعم مجاني بالتلفون والواتساب طول ما تحتاجه، يومياً من 10 الصبح لين 10 الليل، والأحد إجازة', 'ضمان سنة من الموزّع على الأجهزة'],
    limits: ['مستخدم واحد', 'سجل مبيعات لشهر واحد', 'ما فيه مشتريات', 'ما فيه إدارة مستخدمين'],
    excluded: ['رولات الورق (تحصلها في المكتبات)', 'الزيارات للمحل بعد أول تركيب'],
    note: 'الدعم يشمل أجهزة الباقة واستخدام التطبيق. ومزايا وشروط تطبيق الطرف الثالث ممكن تتغيّر.',
    priceNote: 'تدفع مرة وحدة، وما فيه تجديد سنوي.',
    faq: [
      ['فيه شي ثاني أدفعه بعدين؟', 'ما تدفع أي شي زيادة لـ MarkZone: سعر الباقة مرة وحدة وبدون تجديد سنوي.'],
      ['كيف أدفع؟', '50% مقدّم و50% بعد التركيب.'],
      ['أقدر أنتقل لنظام أكبر بعدين؟', 'هيه. تقدر تنتقل لتطبيقات MarkZone على نفس الأجهزة.'],
    ] as [string, string][],
  },
};
const starter = (lang: L, t: Omit<PackText, 'includes' | 'limits' | 'excluded' | 'note' | 'priceNote' | 'faq'> & { faq: [string, string][] }): PackText => ({
  ...t, includes: S[lang].includes, limits: S[lang].limits, excluded: S[lang].excluded, note: S[lang].note, priceNote: S[lang].priceNote,
  faq: [...t.faq, ...S[lang].faq],
});

export const PACKS: Pack[] = [
  {
    slug: 'business', group: 'business', price: '3,500', priceValue: 3500, image: '/img/packages/business.webp',
    en: {
      name: 'Business Package', tag: 'With OxPOS or ZainaApp',
      title: 'Business POS Package: 3,500 AED | MarkZone',
      desc: 'POS terminal, receipt printer, cash drawer and one year of OxPOS or ZainaApp for 3,500 AED, then 500 AED a year. All 7 emirates.',
      lead: 'The POS hardware and your app together: OxPOS for retail shops, or ZainaApp for salons and spas.',
      card: 'POS terminal, receipt printer and cash drawer with the first year of OxPOS or ZainaApp.',
      priceNote: 'Hardware and the first year of one app. Then 500 AED a year.',
      hardware: [['Pro1 PT-45 POS terminal', '15.6" touch screen, Intel Core i5 (6th generation), 8GB RAM, 256GB SSD, metal housing'], ['E-PoS TEP-300 receipt printer', '80mm, auto cutter, prints Arabic'], ['E-PoS ECH-410 cash drawer', 'Steel, 41 × 42 × 10 cm']],
      includes: ['The first year of OxPOS or ZainaApp', 'Onboarding and setup', 'Setup of the app and your shop menu', 'A very big menu should be sent to us in Excel', 'Data migration from Excel (where available)', 'WhatsApp support daily 10 AM – 10 PM, Sunday off', 'On-site visits when the situation requires', 'One-year dealer warranty on the hardware'],
      faq: [
        ['Which apps come with the Business Package?', 'You choose one: OxPOS for retail shops, or ZainaApp for salons, barbershops and spas.'],
        ['What do I pay after the first year?', '500 AED a year.'],
        ['Can I try the app first?', 'Yes. We give a free 1-hour trial of the app on a Zoom call.'],
        ['How do I pay?', '50% in advance and 50% after installation.'],
        ['Can I buy the app without the hardware?', 'Yes. OxPOS and ZainaApp are also sold on their own.'],
      ],
      waText: 'Hi, I want to know more about the Business Package (3,500 AED).',
      alt: 'Pro1 POS terminal showing the OxPOS and ZainaApp logos, with a receipt printer and cash drawer',
    },
    ar: {
      name: 'باقة الأعمال', tag: 'مع OxPOS أو ZainaApp',
      title: 'جهاز كاشير مع برنامج نقاط البيع: 3,500 درهم | ماركزون',
      desc: 'جهاز كاشير وطابعة فواتير ودرج نقود وأول سنة من OxPOS أو ZainaApp بـ 3,500 درهم، وبعدها 500 درهم بالسنة. في الإمارات السبع.',
      lead: 'جهاز كاشير وبرنامج نقاط البيع في باقة وحدة: OxPOS لمحلات التجزئة، أو ZainaApp للصالونات والسبا.',
      card: 'جهاز كاشير وطابعة فواتير ودرج نقود، مع أول سنة من OxPOS أو ZainaApp.',
      priceNote: 'الأجهزة وأول سنة من تطبيق واحد. وبعدها 500 درهم بالسنة.',
      hardware: [['جهاز الكاشير Pro1 PT-45', 'شاشة لمس 15.6 إنش، معالج Intel Core i5 (الجيل السادس)، رام 8GB، تخزين SSD 256GB، هيكل معدني'], ['طابعة الفواتير E-PoS TEP-300', 'مقاس 80mm، تقص الورق تلقائي، وتطبع عربي'], ['درج النقود E-PoS ECH-410', 'حديد، 41 × 42 × 10 سم']],
      includes: ['أول سنة من OxPOS أو ZainaApp', 'التجهيز والإعداد', 'إعداد التطبيق ومنيو المحل', 'إذا المنيو كبير وايد، لازم ترسله لنا في ملف Excel', 'نقل البيانات من Excel (إذا متوفر)', 'دعم واتساب يومياً من 10 الصبح لين 10 الليل، والأحد إجازة', 'زيارة للمحل إذا الوضع يحتاج', 'ضمان سنة من الموزّع على الأجهزة'],
      faq: [
        ['أي تطبيق ييني مع باقة الأعمال؟', 'تختار واحد: OxPOS لمحلات التجزئة، أو ZainaApp للصالونات والحلاقين والسبا.'],
        ['كم أدفع بعد السنة الأولى؟', '500 درهم بالسنة.'],
        ['أقدر أجرّب التطبيق قبل؟', 'هيه. نعطيك تجربة مجانية ساعة وحدة للتطبيق على Zoom.'],
        ['كيف أدفع؟', '50% مقدّم و50% بعد التركيب.'],
        ['أقدر آخذ التطبيق بدون الأجهزة؟', 'هيه. OxPOS وZainaApp ينباعون بروحهم بعد.'],
      ],
      waText: 'هلا، أبا أعرف أكثر عن باقة الأعمال (3,500 درهم).',
      alt: 'جهاز الكاشير Pro1 وعلى شاشته شعار OxPOS وZainaApp، مع طابعة فواتير ودرج نقود',
    },
  },
  {
    slug: 'counter', group: 'starter', price: '3,000', priceValue: 3000, image: '/img/packages/counter.webp',
    en: starter('en', {
      name: 'Counter Package', tag: 'Starter · big screen',
      title: 'Free Subscription POS App + Counter Package: 3,000 AED',
      desc: 'Starter POS for a new shop: 15.6" iMin Swan 2, 80mm receipt printer, cash drawer and a free subscription POS app. 3,000 AED one-time.',
      lead: 'A full counter setup for a new small shop: big screen, separate receipt printer and cash drawer.',
      card: '15.6" screen, separate 80mm receipt printer, cash drawer and a free subscription POS app.',
      hardware: [['iMin Swan 2', '15.6" screen'], ['E-PoS TEP-300 receipt printer', '80mm, auto cutter, prints Arabic'], ['E-PoS ECH-410 cash drawer', 'Steel, 41 × 42 × 10 cm']],
      faq: [['Who is the Counter Package for?', 'New, low-budget small shops that want a fixed counter with a big screen.']],
      waText: 'Hi, I want to know more about the Counter Package (3,000 AED).',
      alt: 'iMin Swan 2 POS screen with a receipt printer and cash drawer',
    }),
    ar: starter('ar', {
      name: 'باقة الكاونتر', tag: 'للبداية · شاشة كبيرة',
      title: 'تطبيق كاشير باشتراك مجاني + باقة الكاونتر: 3,000 درهم',
      desc: 'كاشير للمحل اليديد: جهاز iMin Swan 2 بشاشة 15.6 إنش، طابعة 80mm، درج نقود وتطبيق كاشير باشتراك مجاني. 3,000 درهم مرة وحدة.',
      lead: 'جهاز كاشير كامل للمحل الصغير اليديد: شاشة كبيرة وطابعة فواتير منفصلة ودرج نقود.',
      card: 'شاشة 15.6 إنش، طابعة فواتير 80mm منفصلة، درج نقود وتطبيق كاشير باشتراك مجاني.',
      hardware: [['جهاز iMin Swan 2', 'شاشة 15.6 إنش'], ['طابعة الفواتير E-PoS TEP-300', 'مقاس 80mm، تقص الورق تلقائي، وتطبع عربي'], ['درج النقود E-PoS ECH-410', 'حديد، 41 × 42 × 10 سم']],
      faq: [['باقة الكاونتر تناسب منو؟', 'المحلات الصغيرة اليديدة اللي ميزانيتها محدودة وتبا كاونتر ثابت بشاشة كبيرة.']],
      waText: 'هلا، أبا أعرف أكثر عن باقة الكاونتر (3,000 درهم).',
      alt: 'جهاز كاشير iMin Swan 2 مع طابعة فواتير ودرج نقود',
    }),
  },
  {
    slug: 'compact', group: 'starter', price: '2,500', priceValue: 2500, image: '/img/packages/compact.webp',
    en: starter('en', {
      name: 'Compact Package', tag: 'Starter · small counter',
      title: 'Free Subscription POS App + Compact Package: 2,500 AED',
      desc: 'Starter POS for a small counter: Sunmi D3 Mini with built-in 58mm printer, cash drawer and a free subscription POS app. 2,500 AED one-time.',
      lead: 'For a small counter: the screen and receipt printer in one device, plus a cash drawer.',
      card: '10.1" screen with built-in 58mm printer, cash drawer and a free subscription POS app.',
      hardware: [['Sunmi D3 Mini', '10.1" HD screen, built-in 58mm receipt printer, 3GB RAM, 32GB storage'], ['E-PoS ECH-410 cash drawer', 'Steel, 41 × 42 × 10 cm']],
      faq: [['Can I scan barcodes with it?', 'The device’s built-in scanner does not work with the free subscription app. If you sell with barcodes, tell us before you order.']],
      waText: 'Hi, I want to know more about the Compact Package (2,500 AED).',
      alt: 'Sunmi D3 Mini POS device with a cash drawer',
    }),
    ar: starter('ar', {
      name: 'الباقة المدمجة', tag: 'للبداية · كاونتر صغير',
      title: 'تطبيق كاشير باشتراك مجاني + الباقة المدمجة: 2,500 درهم',
      desc: 'كاشير للكاونتر الصغير: جهاز Sunmi D3 Mini بطابعة 58mm مدمجة، درج نقود وتطبيق كاشير باشتراك مجاني. 2,500 درهم مرة وحدة.',
      lead: 'جهاز كاشير للكاونتر الصغير: الشاشة وطابعة الفواتير في جهاز واحد، ومعاهم درج نقود.',
      card: 'شاشة 10.1 إنش بطابعة 58mm مدمجة، درج نقود وتطبيق كاشير باشتراك مجاني.',
      hardware: [['جهاز Sunmi D3 Mini', 'شاشة HD 10.1 إنش، طابعة فواتير 58mm مدمجة، رام 3GB، تخزين 32GB'], ['درج النقود E-PoS ECH-410', 'حديد، 41 × 42 × 10 سم']],
      faq: [['أقدر أقرا الباركود فيه؟', 'قارئ الباركود المدمج في الجهاز ما يشتغل مع تطبيق الاشتراك المجاني. إذا تبيع بالباركود خبّرنا قبل لا تطلب.']],
      waText: 'هلا، أبا أعرف أكثر عن الباقة المدمجة (2,500 درهم).',
      alt: 'جهاز كاشير Sunmi D3 Mini مع درج نقود',
    }),
  },
  {
    slug: 'mobile', group: 'starter', price: '2,500', priceValue: 2500, image: '/img/packages/mobile.webp',
    en: starter('en', {
      name: 'Mobile Package', tag: 'Starter · handheld',
      title: 'Free Subscription POS App, Handheld Package: 2,500 AED',
      desc: 'Handheld Sunmi V3 Mix, built-in 80mm printer, camera barcode scanning and a free subscription POS app. 2,500 AED one-time.',
      lead: 'Sell anywhere in the shop: a handheld device with the receipt printer built in.',
      card: 'Handheld 10.1" device with built-in 80mm printer and a free subscription POS app. No cash drawer.',
      hardware: [['Sunmi V3 Mix handheld', '10.1" HD screen, built-in 80mm receipt printer, 4GB RAM, 32GB storage, removable battery, camera barcode scanning']],
      faq: [['Does it come with a cash drawer?', 'No. The Mobile Package is the handheld device only, with its built-in printer.'], ['Can I scan barcodes with it?', 'Yes, with the device camera.']],
      waText: 'Hi, I want to know more about the Mobile Package (2,500 AED).',
      alt: 'Sunmi V3 Mix handheld POS device with built-in receipt printer',
    }),
    ar: starter('ar', {
      name: 'الباقة المتنقلة', tag: 'للبداية · جهاز محمول',
      title: 'تطبيق كاشير باشتراك مجاني + كاشير محمول: 2,500 درهم',
      desc: 'كاشير محمول: جهاز Sunmi V3 Mix بشاشة 10.1 إنش وطابعة 80mm مدمجة وقراءة باركود بالكاميرا وتطبيق باشتراك مجاني. 2,500 درهم.',
      lead: 'جهاز نقاط بيع محمول، تبيع فيه من أي مكان في المحل، وطابعة الفواتير مدمجة فيه.',
      card: 'جهاز محمول 10.1 إنش بطابعة 80mm مدمجة وتطبيق كاشير باشتراك مجاني. بدون درج نقود.',
      hardware: [['جهاز Sunmi V3 Mix المحمول', 'شاشة HD 10.1 إنش، طابعة فواتير 80mm مدمجة، رام 4GB، تخزين 32GB، بطارية تنشال، وقراءة الباركود بالكاميرا']],
      faq: [['ييني معاه درج نقود؟', 'لا. الباقة المتنقلة هي الجهاز المحمول وطابعته المدمجة بس.'], ['أقدر أقرا الباركود فيه؟', 'هيه، بكاميرا الجهاز.']],
      waText: 'هلا، أبا أعرف أكثر عن الباقة المتنقلة (2,500 درهم).',
      alt: 'جهاز الكاشير المحمول Sunmi V3 Mix بطابعة فواتير مدمجة',
    }),
  },
];

// ---- Optional add-on devices (prices public since 11 Dec 2026) ----
export interface AddOn { id: string; price: string; image?: string; businessOnly?: boolean; hideOn?: string[]; en: [string, string]; ar: [string, string] }
export const ADDONS: AddOn[] = [
  { id: 'scanner', price: '250', image: '/img/addons/barcode-scanner.webp', en: ['Barcode scanner with stand', 'Pro1 PR-3206: wired, reads barcodes and QR codes.'], ar: ['ماسح باركود مع ستاند', 'Pro1 PR-3206: بسلك، ويقرا الباركود ورمز QR.'] },
  { id: 'printer', price: '500', image: '/img/addons/receipt-printer.webp', en: ['Extra printer', 'E-PoS TEP-300, 80mm. Works with all package models.'], ar: ['طابعة إضافية', 'E-PoS TEP-300، مقاس 80 ملم. تشتغل مع كل أجهزة الباقات.'] },
  // The drawer does not work with the Mobile Package handheld (Fadi, 11 Dec 2026).
  { id: 'drawer', price: '200', image: '/img/addons/cash-drawer.webp', hideOn: ['mobile'], en: ['Cash drawer', 'E-PoS ECH-410: steel, 41 × 42 × 10 cm. Does not work with the Mobile package.'], ar: ['درج نقود', 'E-PoS ECH-410: حديد، 41 × 42 × 10 سم. ما يشتغل مع الباقة المتنقلة.'] },
  { id: 'tablet', price: '600', image: '/img/addons/tablet.webp', en: ['Extra tablet', 'Samsung Galaxy Tab A11+.'], ar: ['تابلت إضافي', 'سامسونج Galaxy Tab A11+.'] },
  // Confirmed with OxPOS only, so it is not offered on the starter pages.
  { id: 'label', price: '850', image: '/img/addons/label-printer.webp', businessOnly: true, en: ['Barcode label printer', 'GoDEX EZ120: up to 108mm wide, USB. Works with OxPOS only.'], ar: ['طابعة ملصقات الباركود', 'GoDEX EZ120: عرض الطباعة لين 108 ملم، وتتوصل USB. تشتغل مع OxPOS بس.'] },
];

export const PACK_UI = {
  en: {
    nav: 'Packages', aed: 'AED', see: 'See the package', ask: 'Ask on WhatsApp',
    eyebrow: 'POS packages', homeH2: 'Hardware and app, in one package', homeP: 'Choose the Business Package with our own apps, or a Starter Package with a free subscription POS app for a new small shop.',
    title: 'POS Packages with a Free Subscription App | MarkZone', desc: 'UAE POS packages with hardware from 2,500 AED: starter packages with a free subscription app, or the Business Package.', h1: 'POS packages for UAE shops', lead: 'The devices and the app together, installed for you. All 7 emirates.',
    bizH: 'With our apps', bizP: 'For shops and salons that want the full system: stock, staff, reports and more.',
    startH: 'Small Shop Starter Packages', startP: 'For new shops on a low budget. A simple free subscription POS app (third-party) with limits: 1 user, 1 month of sales history, no purchases, no user management.',
    hw: 'What’s in the box', incl: 'What’s included', limits: 'App limits, please read', excl: 'Not included', ctaT: 'Not sure which package fits?', ctaP: 'Tell us what you sell and the size of your counter, and we’ll suggest one on WhatsApp.',
    more: 'Compare all packages', addH: 'Add-on devices', addP: 'Optional extras. They are not included in the package price.', appH: 'Need the hardware too?', appP: 'Get the POS terminal, receipt printer and cash drawer with the first year of this app: 3,500 AED.',
  },
  ar: {
    nav: 'الباقات', aed: 'درهم', see: 'شوف الباقة', ask: 'اسأل على الواتساب',
    eyebrow: 'باقات الكاشير', homeH2: 'الأجهزة والتطبيق في باقة وحدة', homeP: 'اختار باقة الأعمال مع تطبيقاتنا، أو باقة البداية بتطبيق كاشير باشتراك مجاني للمحل الصغير اليديد.',
    title: 'جهاز كاشير وجهاز نقاط البيع مع البرنامج: باقات | ماركزون', desc: 'باقات كاشير مع الأجهزة من 2,500 درهم: باقات بداية بتطبيق باشتراك مجاني، أو باقة الأعمال مع OxPOS أو ZainaApp.', h1: 'باقات جهاز الكاشير مع البرنامج لمحلات الإمارات', lead: 'الأجهزة والتطبيق مع بعض، ونركّبها لك. في الإمارات السبع.',
    bizH: 'مع تطبيقاتنا', bizP: 'للمحلات والصالونات اللي تبا النظام كامل: المخزون والموظفين والتقارير وغيرها.',
    startH: 'باقات البداية للمحلات الصغيرة', startP: 'للمحلات اليديدة اللي ميزانيتها محدودة. تطبيق كاشير باشتراك مجاني بسيط (من طرف ثالث) وله حدود: مستخدم واحد، سجل مبيعات شهر واحد، بدون مشتريات وبدون إدارة مستخدمين.',
    hw: 'شو في الباقة', incl: 'شو مشمول', limits: 'حدود التطبيق، اقراها', excl: 'مب مشمول', ctaT: 'مب متأكد أي باقة تناسبك؟', ctaP: 'قول لنا شو تبيع وكم حجم الكاونتر، ونقترح لك على الواتساب.',
    more: 'قارن كل الباقات', addH: 'أجهزة إضافية', addP: 'إضافات اختيارية، ومب داخلة في سعر الباقة.', appH: 'تحتاج الأجهزة بعد؟', appP: 'خذ جهاز الكاشير وطابعة الفواتير ودرج النقود مع أول سنة من هالتطبيق: 3,500 درهم.',
  },
};

// ---- "Free subscription app" page (search and AI answers) ----
export const FREE_APP = {
  slug: 'free-subscription-pos-app',
  en: {
    link: 'Free subscription POS app', more: 'What does the free subscription app include?',
    title: 'Free Subscription POS App for New Shops in UAE | MarkZone',
    desc: 'A free subscription POS app for new UAE shops, in hardware packages from 2,500 AED one-time. See what it does and its limits.',
    eyebrow: 'For new small shops', h1: 'Free subscription POS app for new shops in the UAE',
    lead: 'The app has no subscription fee. You pay once for the hardware package, from 2,500 AED, with installation and training.',
    h2: 'What “free subscription app” means',
    body: [
      'MarkZone Technology, a software company in Dubai, offers a free subscription POS app with its Small Shop Starter Packages. It is a third-party app, not one of MarkZone’s own apps.',
      'You buy a package with the devices for a one-time price. There is no yearly renewal and nothing more to pay to MarkZone. We install it, train you for up to 2 hours, and support you by phone and WhatsApp.',
      'It suits a new shop on a low budget that needs to sell, print receipts and follow sales online. It is simple on purpose, so read the limits before you order.',
    ],
    packsH: 'Choose a package',
    faq: [
      ['Is the POS app really free?', 'The app has no subscription fee. The hardware package is paid once: 2,500 or 3,000 AED, depending on the package.'],
      ['What are the limits of the free subscription app?', '1 user, 1 month of sales history, no purchases and no user management.'],
      ['Do I need to buy hardware?', 'MarkZone offers it as part of a hardware package: Counter, Compact or Mobile.'],
      ['Is support free?', 'Yes. Phone and WhatsApp support is free for as long as you need it, daily 10 AM – 10 PM, Sunday off. It covers the package devices and app use.'],
      ['What if my shop needs more?', 'You can move up to MarkZone apps, such as OxPOS for retail or ZainaApp for salons, and keep the same hardware.'],
    ] as [string, string][],
  },
  ar: {
    link: 'تطبيق كاشير باشتراك مجاني', more: 'شو يشمل تطبيق الاشتراك المجاني؟',
    title: 'برنامج كاشير باشتراك مجاني للمحلات اليديدة | ماركزون',
    desc: 'تطبيق كاشير باشتراك مجاني للمحلات اليديدة في الإمارات، ضمن باقات أجهزة من 2,500 درهم مرة وحدة. شوف شو يسوي وشو حدوده.',
    eyebrow: 'للمحلات الصغيرة اليديدة', h1: 'برنامج كاشير باشتراك مجاني للمحلات اليديدة في الإمارات',
    lead: 'التطبيق ما عليه رسوم اشتراك. تدفع مرة وحدة لباقة الأجهزة، من 2,500 درهم، ومعاها التركيب والتدريب.',
    h2: 'شو يعني «تطبيق باشتراك مجاني»؟',
    body: [
      'ماركزون تكنولوجي، شركة برمجيات في دبي، توفّر تطبيق كاشير باشتراك مجاني ضمن باقات البداية للمحلات الصغيرة. التطبيق من طرف ثالث، مب من تطبيقات MarkZone.',
      'تشتري باقة فيها الأجهزة بسعر مرة وحدة. ما فيه تجديد سنوي، وما تدفع أي شي زيادة لـ MarkZone. نركّب لك، وندربك لين ساعتين، وندعمك بالتلفون والواتساب.',
      'يناسب المحل اليديد اللي ميزانيته محدودة ويبا يبيع ويطبع فواتير ويتابع مبيعاته أونلاين. هو بسيط بقصد، فاقرا حدوده قبل لا تطلب.',
    ],
    packsH: 'اختار باقتك',
    faq: [
      ['برنامج الكاشير مجاني صدق؟', 'التطبيق ما عليه رسوم اشتراك. باقة الأجهزة تدفعها مرة وحدة: 2,500 أو 3,000 درهم حسب الباقة.'],
      ['شو حدود تطبيق الاشتراك المجاني؟', 'مستخدم واحد، سجل مبيعات لشهر واحد، بدون مشتريات وبدون إدارة مستخدمين.'],
      ['لازم أشتري أجهزة؟', 'MarkZone توفّره ضمن باقة أجهزة: الكاونتر أو المدمجة أو المتنقلة.'],
      ['الدعم مجاني؟', 'هيه. الدعم بالتلفون والواتساب مجاني طول ما تحتاجه، يومياً من 10 الصبح لين 10 الليل، والأحد إجازة. ويشمل أجهزة الباقة واستخدام التطبيق.'],
      ['وإذا محلي احتاج أكثر؟', 'تقدر تنتقل لتطبيقات MarkZone، مثل OxPOS للمحلات أو ZainaApp للصالونات، على نفس الأجهزة.'],
    ] as [string, string][],
  },
};
