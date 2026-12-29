// Homepage copy. EN is approved-draft; AR (Emirati dialect) awaits Fadi's approval.
export interface HomeCopy {
  title: string; description: string;
  kicker: string; h1a: string; h1b: string; lead: string;
  ctaWa: string; ctaApps: string;
  trust: [string, string][]; ratingLabel: string;
  browserLabel: string; chipSub: string;
  whyEyebrow: string; whyH2: string; whyP: string; pains: [string, string][];
  appsEyebrow: string; appsH2: string; appsP: string; explore: string;
  hwLine: string; hwRest: string; soonLabel: string; soon: string[];
  stats: [string, string][]; statsLabel: string;
  svcEyebrow: string; svcH2: string; svcP: string; services: { h: string; p: string; t: string; href: string }[];
  inclEyebrow: string; inclH2: string; inclP: string; inclCta: string; included: [string, string][];
  valEyebrow: string; valH2: string; valP: string; why: [string, string][];
  quoteEyebrow: string; quoteH2: string; quote: string; quoteBy: string; quoteRole: string;
  faqTitle: string; faq: [string, string][];
  ctaTitle: string; ctaText: string; ctaCall: string;
  apps: Record<string, { for: string; problem: string; features: string[]; platform: string; priceNote: string; renewal: string; shotAlt: string }>;
  aed: string;
}

export const MANAGER_CARD = {
  en: { label: 'Accounting and business management', text: 'For UAE companies: sales, purchases, bank, stock, VAT, e-invoicing, payroll, contracts and online store links, in Arabic and English.', price: 'From 2,000 AED for the first year, then 500 AED / year', btn: 'Explore MarkZone Manager' },
  ar: { label: 'برنامج محاسبة وإدارة أعمال', text: 'لشركات الإمارات: المبيعات والمشتريات والبنك والمخزون والضريبة والفوترة الإلكترونية والرواتب والعقود والربط مع المتاجر، بالعربي والإنجليزي.', price: 'من 2,000 درهم لأول سنة، وبعدها 500 درهم في السنة', btn: 'اعرف أكثر عن MarkZone Manager' },
};

export const WMS_CARD = {
  en: { label: 'Warehouse management system', text: 'Know what you have, where it is and what to pick next: shelves, barcode scanning, batches and expiry, picking and packing, couriers and online stores.', price: 'Free plan, then from 99 AED / month', btn: 'Explore MarkZone WMS' },
  ar: { label: 'نظام إدارة المستودعات والمخازن', text: 'اعرف شو عندك ووين مكانه وشو تجهّز بعده: رفوف وباركود وتشغيلات وصلاحية وتجهيز وتغليف وشركات توصيل ومتاجر إلكترونية.', price: 'باقة مجانية، وبعدها من 99 درهم في الشهر', btn: 'اعرف أكثر عن MarkZone WMS' },
};

export const EN: HomeCopy = {
  title: 'MarkZone Technology | Business Apps, POS & Websites in Dubai, UAE',
  description: 'Dubai software company for UAE SMEs: POS for shops, salons and tailors, accounting software, warehouse management, and websites in 2 weeks.',
  kicker: 'Business software for UAE SMEs · Since 2019',
  h1a: 'Organize your business.', h1b: 'Grow your sales.',
  lead: 'Apps made for how UAE shops, salons and tailors actually work. Sales, stock, staff and reports in one place, set up the same day, with real local support on WhatsApp.',
  ctaWa: 'Chat on WhatsApp', ctaApps: 'Explore our apps',
  trust: [['400+', 'businesses since 2019'], ['All 7', 'emirates']], ratingLabel: 'on Google ({n} reviews)',
  browserLabel: 'OxPOS · Inventory', chipSub: 'Salons & spas',
  whyEyebrow: 'Why we exist',
  whyH2: 'Most SMEs don’t struggle because of marketing. They struggle because the business isn’t organized.',
  whyP: 'We started MarkZone after seeing UAE businesses pay too much for software and get poor support afterwards. Along the way we learned something bigger: disorganization quietly costs shops their sales and their leads. Organizing the business became the core of every app we build.',
  pains: [
    ['Stock you can’t see', 'You find out an item is finished when a customer asks for it.'],
    ['Numbers in five places', 'Sales in one notebook, expenses in another, salaries in someone’s phone.'],
    ['Staff you can’t track', 'Commissions, shifts and cash drawers argued about at month end.'],
  ],
  appsEyebrow: 'Our apps', appsH2: 'One app for your industry. Not a generic system.',
  appsP: 'Each app is built around one type of business, in Arabic and English, with VAT-ready reports in AED.',
  explore: 'Explore {name}',
  hwLine: 'Compatible hardware available.', hwRest: 'All our apps work on the devices you already have.',
  soonLabel: 'Coming Soon', soon: ['MadaPOS · Restaurants & cafés', 'AqarOS · Real estate agencies'],
  statsLabel: 'MarkZone in numbers',
  stats: [['400+', 'businesses have trusted MarkZone since 2019'], ['15+', 'businesses on our new-generation apps in their first months'], ['7', 'emirates served, including Al Ain'], ['< 2 hrs', 'typical setup, often as quick as 45 minutes']],
  svcEyebrow: 'What we do', svcH2: 'Software that fits your flow',
  svcP: 'We create, deploy, sell and support software, from ready-made apps to websites and fully custom systems.',
  services: [
    { h: 'Business management apps', p: 'Ready-made apps for each industry, set up and running the same day.', t: 'From 1,000 AED', href: '#apps' },
    { h: 'Websites & web design', p: 'A professional website for your business, delivered within 2 weeks.', t: 'From 1,000 AED', href: '/websites' },
    { h: 'Custom software', p: 'Web systems built around exactly how you work, from about 2 months depending on size.', t: 'Quote on request', href: '/custom-software' },
    { h: 'Mobile apps', p: 'Your own app for customers, staff or owners, built on top of your web app. Adds about 1 month.', t: 'Quote on request', href: '/mobile-apps' },
  ],
  inclEyebrow: 'Included with every app', inclH2: 'Outstanding service is the standard. Never an upgrade.',
  inclP: 'Whether you choose a ready-made app or a custom system, every client gets the same support from day one.', inclCta: 'Talk to us',
  included: [
    ['Onboarding & setup', 'We install, configure and train your team.'],
    ['Data migration from Excel', 'Bring your existing items and customers with you, where available. A very big menu should be sent to us in Excel.'],
    ['Full WhatsApp support', 'Real people in the UAE, daily 10 AM – 10 PM. Sunday off.'],
    ['On-site visits', 'When the situation needs someone at your shop, we come.'],
  ],
  valEyebrow: 'Why MarkZone', valH2: 'Smart software. Fair price. Real support.',
  valP: 'Unlike expensive, complicated systems, our apps are built to be affordable for SMEs and easy for any staff member to use.',
  why: [
    ['Built for UAE businesses', 'Arabic & English, VAT-ready reports, AED throughout.'],
    ['Made for your industry', 'Retail, salons and tailoring each get their own app, not a generic system.'],
    ['Fast delivery', 'Apps running the same day, websites in 2 weeks, custom software from about 2 months.'],
    ['Fair, clear pricing', 'One-time setup with the first year included, then a low yearly renewal. No hidden costs.'],
    ['Real local support', 'WhatsApp support every day except Sunday, plus on-site visits when needed.'],
    ['Everything in one place', 'Sales, stock, purchases, expenses, staff and reports together.'],
  ],
  quoteEyebrow: 'Customer story', quoteH2: 'What our customers say',
  quote: 'This is the cashier for my fifth shop, and it has been almost four years. I have no complaints. Thank you for the well-organized work and the good service.',
  quoteBy: 'Hamad Al Qamzi', quoteRole: 'Owner, Hashi Al Dar',
  faqTitle: 'Questions owners ask us',
  faq: [
    ['How much does OxPOS cost?', 'OxPOS is 1,500 AED including the first year of maintenance, then 500 AED per year. ZainaApp is priced the same. TexPOS is 1,000 AED for the first year, then 500 AED per year.'],
    ['How long does setup take?', 'Most businesses are up and running the same day. Setup usually takes between 45 minutes and 2 hours.'],
    ['Do you have accounting and warehouse software?', 'Yes. MarkZone Manager is accounting software for UAE companies, from 2,000 AED for the first year. MarkZone WMS is a warehouse management system with a free plan and paid plans from 99 AED a month. They work alone or together.'],
    ['Do you have a free subscription POS app?', 'Yes, for new small shops: a free subscription POS app (third-party) inside our Starter Packages, from 2,500 AED one-time with the hardware. It is limited to 1 user and 1 month of sales history, with no purchases or user management.'],
    ['Do I need to buy new hardware?', 'Not necessarily. All our apps work on any device. Compatible hardware is available if you need it.'],
    ['Which emirates do you serve?', 'We are based in Dubai and serve businesses in all 7 emirates, including Al Ain.'],
    ['What support do I get?', 'Full WhatsApp support daily from 10 AM to 10 PM (Sunday off), plus on-site visits when needed.'],
  ],
  ctaTitle: 'Ready to get your business organized?',
  ctaText: 'Tell us what you sell and how you work. We’ll show you the right app on WhatsApp, same day.', ctaCall: 'Call us',
  aed: 'AED',
  apps: {
    oxpos: { for: 'Retail shops', problem: 'Inventory, purchases, salaries and expenses scattered everywhere. OxPOS puts them in one place, with the reports to match.', features: ['Fast point of sale with barcode scanning, split payments and returns', 'Full inventory control with low-stock and expiry alerts', 'Consignment module for stores hosting small vendors', 'Each branch added as a new shop, managed from the same platform, with staff roles and permissions'], platform: 'Works on any device.', priceNote: 'Includes first-year maintenance', renewal: 'then 500 AED / year', shotAlt: 'OxPOS products screen with stock levels and prices' },
    zainaapp: { for: 'Salons & spas', problem: 'Messy appointment books and staff commissions nobody can track. ZainaApp organizes both.', features: ['Calendar by employee, walk-ins and one screen for every sale', 'Your own online booking website, with group and home bookings', 'Client ratings by QR code, with a score for each employee', 'Commissions, attendance and payroll worked out for you'], platform: 'Works on any device.', priceNote: 'Includes first-year maintenance', renewal: 'then 500 AED / year', shotAlt: 'ZainaApp Today page with sales, clients in the salon and coming bookings' },
    texpos: { for: 'Tailoring shops', problem: 'Measurements and order details get lost between the counter and the tailor. TexPOS keeps every detail with the order.', features: ['Saved customer measurements, including shaila and ghutra', 'Job orders with sketch, printed or sent to the tailor on WhatsApp', 'Deposits, partial payments and overdue tracking', 'Fabric by the meter, items by the piece'], platform: "Works on any device. No hardware needed.", priceNote: 'First year', renewal: 'then 500 AED / year', shotAlt: 'TexPOS saved customer measurements on a phone' },
  },
};

export const AR: HomeCopy = {
  title: 'برامج كاشير ومحاسبة ومخازن في الإمارات | ماركزون تكنولوجي',
  description: 'شركة برمجة في دبي: نظام نقاط البيع للمحلات، برنامج محاسبة، نظام إدارة المستودعات، برامج الصالونات والخياطة، وتصميم مواقع خلال أسبوعين.',
  kicker: 'نظّم شغلك وكبّر مبيعاتك · من 2019',
  h1a: 'برامج كاشير ومحاسبة ومخازن', h1b: 'لشركات الإمارات',
  lead: 'تطبيقات مسوية على طريقة شغل المحلات والصالونات والخياطين في الإمارات. المبيعات والمخزون والموظفين والتقارير في مكان واحد، تشتغل من نفس اليوم، ودعم محلي حقيقي على الواتساب.',
  ctaWa: 'كلمنا واتساب', ctaApps: 'شوف تطبيقاتنا',
  trust: [['+400', 'شركة وثقت فينا من 2019'], ['كل', 'الإمارات السبع']], ratingLabel: 'على جوجل ({n} تقييم)',
  browserLabel: 'OxPOS · المخزون', chipSub: 'صالونات وسبا',
  whyEyebrow: 'ليش بدينا',
  whyH2: 'أغلب الشركات الصغيرة ما تتعب بسبب التسويق.. تتعب لأن شغلها مب منظم.',
  whyP: 'بدينا ماركزون لما شفنا الشركات في الإمارات تدفع وايد على البرامج، وبعدها ما تلقى دعم عدل. ومع الوقت فهمنا شي أكبر: الفوضى في الشغل تضيّع على المحلات مبيعاتها وعملاءها بدون ما تحس. عشان جي، تنظيم الشغل صار أساس كل تطبيق نسويه.',
  pains: [
    ['مخزون ما تشوفه', 'تدري إن الصنف خلص لما الزبون يسأل عنه.'],
    ['أرقامك في خمس أماكن', 'المبيعات في دفتر، والمصاريف في دفتر ثاني، والرواتب في تلفون واحد من الموظفين.'],
    ['موظفين ما تقدر تتابعهم', 'العمولات والشفتات والكاش.. نقاش كل آخر شهر.'],
  ],
  appsEyebrow: 'تطبيقاتنا', appsH2: 'تطبيق لمجال شغلك.. مب نظام عام.',
  appsP: 'كل تطبيق مبني لنوع واحد من الشغل، بالعربي والإنجليزي، وتقاريره جاهزة للضريبة وبالدرهم.',
  explore: 'تعرّف على {name}',
  hwLine: 'الأجهزة المتوافقة متوفرة.', hwRest: 'وكل تطبيقاتنا تشتغل على الأجهزة اللي عندك.',
  soonLabel: 'قريباً', soon: ['MadaPOS · مطاعم وكافيهات', 'AqarOS · مكاتب العقارات'],
  statsLabel: 'ماركزون بالأرقام',
  stats: [['+400', 'شركة وثقت في ماركزون من 2019'], ['+15', 'شركة على تطبيقاتنا الجديدة من أول شهورها'], ['7', 'إمارات نخدمها، ومنها العين'], ['أقل من ساعتين', 'وقت التشغيل عادةً، وأحياناً 45 دقيقة بس']],
  svcEyebrow: 'شو نسوي', svcH2: 'برامج على مقاس شغلك',
  svcP: 'نصمم ونركّب ونبيع وندعم البرامج، من التطبيقات الجاهزة لين المواقع والأنظمة الخاصة.',
  services: [
    { h: 'برامج الكاشير وإدارة الأعمال', p: 'برامج جاهزة لكل مجال، تتركب وتشتغل من نفس اليوم.', t: 'من 1,000 درهم', href: '#apps' },
    { h: 'تصميم المواقع الإلكترونية', p: 'موقع احترافي لشغلك، يتسلم خلال أسبوعين.', t: 'من 1,000 درهم', href: '/ar/websites' },
    { h: 'برمجة برامج حسب الطلب', p: 'أنظمة ويب مبنية على طريقة شغلك بالضبط، من حوالي شهرين حسب حجم المشروع.', t: 'عرض الأسعار', href: '/ar/custom-software' },
    { h: 'تصميم تطبيقات الجوال', p: 'تطبيق خاص فيك للعملاء أو الموظفين أو المالك، يتبني فوق تطبيق الويب حقك. يزيد حوالي شهر.', t: 'عرض الأسعار', href: '/ar/mobile-apps' },
  ],
  inclEyebrow: 'مشمول مع كل تطبيق', inclH2: 'الخدمة الممتازة هي الأساس.. مب إضافة بفلوس.',
  inclP: 'سواء اخترت تطبيق جاهز أو نظام خاص، كل عميل ياخذ نفس الدعم من أول يوم.', inclCta: 'تكلّم ويانا',
  included: [
    ['التجهيز والتركيب', 'نركّب النظام ونجهزه وندرّب فريقك.'],
    ['نقل البيانات من الإكسل', 'جيب أصنافك وعملاءك وياك، إذا كانت موجودة. إذا المنيو كبير وايد، لازم ترسله لنا في ملف Excel.'],
    ['دعم كامل على الواتساب', 'ناس حقيقيين في الإمارات، يومياً من 10 الصبح لين 10 الليل. الأحد إجازة.'],
    ['زيارات للموقع', 'إذا احتاج الموضوع حد يجيك المحل، نجيك.'],
  ],
  valEyebrow: 'ليش ماركزون', valH2: 'برامج ذكية، سعر عادل، ودعم حقيقي',
  valP: 'مب مثل الأنظمة الغالية والمعقدة، تطبيقاتنا مسوية عسب تكون في متناول الشركات الصغيرة وسهلة على أي موظف.',
  why: [
    ['مسوية لشركات الإمارات', 'عربي وإنجليزي، تقارير جاهزة للضريبة، وكل شي بالدرهم.'],
    ['مصممة لمجال شغلك', 'التجزئة والصالونات والخياطة، كل واحد له تطبيقه، مب نظام عام.'],
    ['تسليم سريع', 'التطبيقات تشتغل من نفس اليوم، المواقع خلال أسبوعين، والبرامج الخاصة من حوالي شهرين.'],
    ['أسعار واضحة وعادلة', 'تدفع مرة وحدة للتجهيز والسنة الأولى مشمولة، وبعدها تجديد سنوي بسيط. بدون تكاليف مخفية.'],
    ['دعم محلي حقيقي', 'دعم على الواتساب كل يوم ما عدا الأحد، وزيارات للموقع إذا احتجت.'],
    ['كل شي في مكان واحد', 'المبيعات والمخزون والمشتريات والمصاريف والموظفين والتقارير مع بعض.'],
  ],
  quoteEyebrow: 'رأي عميل', quoteH2: 'شو يقولون عملاؤنا',
  quote: 'هذا الكاشير الخامس لمحل، وكملنا تقريباً أربع سنوات. ما أشتكي من شي. مشكورين على الترتيب والخدمة الطيبة، ما قصّرتوا.',
  quoteBy: 'حمد القمزي', quoteRole: 'صاحب محل حاشي الدار',
  faqTitle: 'أسئلة يسألونا عنها أصحاب المحلات',
  faq: [
    ['بكم OxPOS؟', 'OxPOS بـ 1,500 درهم وتشمل صيانة السنة الأولى، وبعدها 500 درهم بالسنة. ZainaApp بنفس السعر. TexPOS بـ 1,000 درهم للسنة الأولى، وبعدها 500 درهم بالسنة.'],
    ['التركيب ياخذ كم وقت؟', 'أغلب الشركات تشتغل من نفس اليوم. التجهيز عادةً ياخذ من 45 دقيقة لين ساعتين.'],
    ['عندكم برنامج محاسبة وبرنامج مخازن؟', 'هيه. MarkZone Manager برنامج محاسبة لشركات الإمارات من 2,000 درهم لأول سنة. وMarkZone WMS نظام إدارة المستودعات فيه باقة مجانية وباقات من 99 درهم في الشهر. كل واحد يشتغل بروحه أو مع بعض.'],
    ['عندكم تطبيق كاشير باشتراك مجاني؟', 'هيه، للمحلات الصغيرة اليديدة: تطبيق كاشير باشتراك مجاني (من طرف ثالث) ضمن باقات البداية، من 2,500 درهم مرة وحدة مع الأجهزة. وله حدود: مستخدم واحد وسجل مبيعات شهر واحد، بدون مشتريات أو إدارة مستخدمين.'],
    ['لازم أشتري أجهزة جديدة؟', 'مب شرط. كل تطبيقاتنا تشتغل على أي جهاز. وإذا تحتاج أجهزة، الأجهزة المتوافقة متوفرة.'],
    ['أي إمارات تخدمون؟', 'مقرنا في دبي ونخدم الشركات في كل الإمارات السبع، ومنها العين.'],
    ['شو الدعم اللي بحصّله؟', 'دعم كامل على الواتساب يومياً من 10 الصبح لين 10 الليل (الأحد إجازة)، وزيارات للموقع إذا احتاج الأمر.'],
  ],
  ctaTitle: 'جاهز ترتّب شغلك؟',
  ctaText: 'قول لنا شو تبيع وكيف تشتغل، ونوريك التطبيق المناسب على الواتساب في نفس اليوم.', ctaCall: 'اتصل بنا',
  aed: 'درهم',
  apps: {
    oxpos: { for: 'محلات التجزئة', problem: 'المخزون والمشتريات والرواتب والمصاريف متفرقة في كل مكان. OxPOS يجمعها في مكان واحد مع التقارير اللي تحتاجها.', features: ['نقطة بيع سريعة مع الباركود وتقسيم الدفع والمرتجعات', 'تحكم كامل في المخزون مع تنبيهات النقص وانتهاء الصلاحية', 'نظام بضاعة الأمانة للمحلات اللي تعرض منتجات المشاريع المنزلية والبياعين الصغار', 'كل فرع ينضاف كمحل جديد وتديره من نفس المنصة، مع صلاحيات لكل موظف'], platform: 'يشتغل على أي جهاز.', priceNote: 'تشمل صيانة السنة الأولى', renewal: 'وبعدها 500 درهم بالسنة', shotAlt: 'شاشة المنتجات في OxPOS مع الكميات والأسعار' },
    zainaapp: { for: 'صالونات وسبا', problem: 'دفتر مواعيد ملخبط وعمولات موظفين محد يقدر يحسبها. ZainaApp ينظم الثنتين.', features: ['تقويم لكل موظفة، وزبائن بدون موعد، وشاشة وحدة لكل بيعة', 'موقع حجز أونلاين خاص فيك، مع حجز جماعي وخدمة منزلية', 'تقييم العملاء برمز QR ونتيجة لكل موظفة', 'العمولات والحضور والرواتب تنحسب عنك'], platform: 'يشتغل على أي جهاز.', priceNote: 'تشمل صيانة السنة الأولى', renewal: 'وبعدها 500 درهم بالسنة', shotAlt: 'صفحة اليوم في ZainaApp: المبيعات والعملاء والحجوزات القادمة' },
    texpos: { for: 'محلات الخياطة', problem: 'المقاسات وتفاصيل الطلب تضيع بين الكاونتر والخياط. TexPOS يحفظ كل تفصيل مع الطلب.', features: ['حفظ مقاسات الزباين، ومنها الشيلة والغترة', 'أوامر شغل مع رسمة، تنطبع أو تنرسل للخياط على الواتساب', 'العربون والدفعات الجزئية ومتابعة المتأخر', 'القماش بالمتر والقطع بالحبة'], platform: 'يشتغل على أي جهاز، وما يحتاج أجهزة.', priceNote: 'السنة الأولى', renewal: 'وبعدها 500 درهم بالسنة', shotAlt: 'مقاسات الزبون محفوظة في TexPOS على التلفون' },
  },
};
