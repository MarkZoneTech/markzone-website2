// Product page content — every feature and number is from the approved Master File.
export interface Product {
  slug: string; name: string; accent: string; tone: string; logo: string;
  seoTitle: string; seoDesc: string;
  kicker: string; h1: string; lead: string;
  forList: string[]; problem: string;
  features: { h: string; p: string }[];
  platform: string; platformNote?: string;
  price: string; priceNote: string; renewal: string;
  desktop: { src: string; alt: string }[];
  mobile: { src: string; alt: string }[];
  faq: [string, string][];
  track: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'oxpos', name: 'OxPOS', accent: '#DF7F36', tone: 'ox', logo: '/img/oxpos-logo.webp',
    seoTitle: 'OxPOS | Retail POS & Inventory Software in Dubai, UAE | MarkZone',
    seoDesc: 'OxPOS retail software for UAE shops: fast POS, inventory, purchases, expenses, salaries, consignment and VAT reports. 1,500 AED with year one included.',
    kicker: 'Retail management',
    h1: 'Run your whole shop from one system',
    lead: 'OxPOS brings your sales, stock, purchases, expenses and salaries into one place, with the reports to see exactly where your money goes.',
    forList: ['Supermarkets', 'Garment & fashion stores', 'Cosmetics & makeup shops', 'Consignment & multi-vendor stores'],
    problem: 'In most shops, inventory lives in one place, purchases in another, and salaries and expenses somewhere else. Nobody sees the full picture until it is too late. OxPOS puts it all in one system, with dedicated reports for each part of the business.',
    features: [
      { h: 'Fast point of sale', p: 'Barcode scanning, split payments, parked sales, returns, and item or invoice discounts.' },
      { h: 'Full inventory control', p: 'Low-stock alerts, expiry tracking, size and color variants, and weighed products.' },
      { h: 'Purchases & suppliers', p: 'Purchase invoices, supplier records and supplier reports.' },
      { h: 'Expenses & salaries', p: 'Track running costs and staff salaries in the same system as your sales.' },
      { h: 'Consignment module', p: 'Built for stores hosting home businesses and small vendors.' },
      { h: 'Shift & cash control', p: 'Opening and closing cash, expected vs. actual, and end-of-day reports.' },
      { h: 'Reports that answer questions', p: 'Sales by item, employee and receipt; P&L; VAT; stock value; payment types. Export to PDF or Excel.' },
      { h: 'Branches as new shops', p: 'Add each branch as a new shop and manage them all from the same platform, with staff roles and permissions.' },
      { h: 'Customer accounts', p: 'Customer balances and full purchase history.' },
      { h: 'Arabic & English', p: 'Thermal receipts plus a custom label and invoice designer.' },
    ],
    platform: 'Works on any device.',
    price: '1,500', priceNote: 'Includes first-year maintenance', renewal: 'then 500 AED / year',
    desktop: [
      { src: '/img/screens/oxpos-inventory.webp', alt: 'OxPOS inventory management with stock value, low-stock and out-of-stock counts' },
      { src: '/img/screens/oxpos-reorder.webp', alt: 'OxPOS reorder screen with low-stock suggestions' },
      { src: '/img/screens/oxpos-purchases.webp', alt: 'OxPOS purchase management and supplier invoices' },
      { src: '/img/screens/oxpos-employees.webp', alt: 'OxPOS employee management with payroll and advances' },
    ],
    mobile: [
      { src: '/img/screens/oxpos-inventory-m.webp', alt: 'OxPOS inventory on a phone' },
      { src: '/img/screens/oxpos-consignment-m.webp', alt: 'OxPOS consignment delivery notes on a phone' },
      { src: '/img/screens/oxpos-reorder-m.webp', alt: 'OxPOS reorder suggestions on a phone' },
    ],
    faq: [
      ['How much does OxPOS cost?', 'OxPOS is 1,500 AED, which includes the first year of maintenance. After that, the renewal is 500 AED per year.'],
      ['What kind of shops is OxPOS for?', 'Any retail shop, including supermarkets, garment and fashion stores, cosmetics and makeup shops, and consignment or multi-vendor stores.'],
      ['Can OxPOS handle consignment stock?', 'Yes. OxPOS has a consignment module for stores that host home businesses and small vendors.'],
      ['Does OxPOS support more than one branch?', 'Yes. Each branch is added as a new shop, and you manage all your shops from the same platform, with staff roles and permissions.'],
      ['Are the reports VAT-ready?', 'Yes. OxPOS includes VAT reports alongside sales, P&L, stock value and payment-type reports, all exportable to PDF or Excel.'],
      ['How fast can we start?', 'Most shops are running the same day. Setup takes between 45 minutes and 2 hours, and we can migrate your items from Excel where available.'],
      ['Is there a free trial?', 'Yes. We offer a free 1-hour trial on a Zoom call, where we walk you through the app live.'],
    ],
    track: '12+ shops within about 6 months of launch.',
  },
  {
    slug: 'zainaapp', name: 'ZainaApp', accent: '#B8862F', tone: 'zaina', logo: '/img/zaina-logo.webp',
    seoTitle: 'ZainaApp | Salon & Spa Software in Dubai, UAE | MarkZone',
    seoDesc: 'ZainaApp salon and spa software for the UAE: calendar, online booking website, sales, staff commissions and client ratings. 1,500 AED, year one included.',
    kicker: 'Salon & spa management',
    h1: 'A calmer salon, from booking to commission',
    lead: 'ZainaApp runs your bookings, sales, clients and team from one screen, gives your salon its own booking website, and works out every commission for you.',
    forList: ["Ladies' salons", 'Barbershops', 'Spas', 'Beauty lounges'],
    problem: 'Appointment books get messy, walk-ins get lost, and staff commissions on services and products are hard to track fairly. ZainaApp keeps bookings, clients and commissions in one organized system.',
    features: [], // every feature is explained in src/data/zaina-features.ts
    platform: 'Every feature is included in the one price. It works on phone, tablet and computer, in Arabic and English.',
    price: '1,500', priceNote: 'Includes first-year maintenance', renewal: 'then 500 AED / year',
    desktop: [
      { src: '/img/screens/zaina-today.webp', alt: 'ZainaApp Today page: sales, clients in the salon, coming bookings and team' },
      { src: '/img/screens/zaina-calendar.webp', alt: 'ZainaApp calendar with one column for each employee' },
      { src: '/img/screens/zaina-sale.webp', alt: 'ZainaApp new sale with services and a product on one bill' },
      { src: '/img/screens/zaina-ratings.webp', alt: 'ZainaApp client ratings with a score for each employee' },
    ],
    mobile: [
      { src: '/img/screens/zaina-booking-m.webp', alt: 'Online booking website: the client chooses the services' },
      { src: '/img/screens/zaina-rate-m.webp', alt: 'Rating page opened from the QR code' },
      { src: '/img/screens/zaina-today-m.webp', alt: 'ZainaApp Today page on a phone' },
    ],
    faq: [
      ['How much does ZainaApp cost?', 'ZainaApp is 1,500 AED, which includes the first year of maintenance. After that, the renewal is 500 AED per year.'],
      ['Can clients book online?', 'Yes. Your salon gets its own booking website with your colours, photos and services. Clients choose the service, the employee and a free time, for themselves, for a group or for a home visit. You accept bookings automatically or approve each one.'],
      ['Does ZainaApp send WhatsApp messages and reminders?', 'Yes. Booking messages and reminders are sent automatically by WhatsApp, SMS or email from your salon’s own accounts, once they are connected. We help you with the connection.'],
      ['Is there a desktop version?', 'ZainaApp opens in the browser on any computer, tablet or phone. The desktop app for Windows has its own place on our Downloads page, which always shows whether a version is ready to download.'],
      ['Can clients rate my employees?', 'Yes. They scan a QR code in the salon or on the receipt, and rate the employee, the service and the cleanliness in less than a minute. You see a score for each employee and who needs a follow-up.'],
      ['Can it calculate staff commissions?', 'Yes. ZainaApp works out commissions on services and products for each employee and adds them to the payroll with salary, tips, overtime and deductions.'],
      ['Is it only for ladies’ salons?', 'No. ZainaApp works for ladies’ salons, barbershops, spas, beauty lounges and similar beauty businesses.'],
      ['Is ZainaApp compatible with UAE VAT requirements?', 'Yes. ZainaApp is fully compatible with UAE VAT requirements.'],
      ['Is there a free trial?', 'Yes. We offer a free 1-hour trial on a Zoom call, where we walk you through the app live.'],
    ],
    track: '2 salons within about 2 months of launch.',
  },
  {
    slug: 'texpos', name: 'TexPOS', accent: '#BF9B30', tone: 'tex', logo: '/img/texpos-logo.webp',
    seoTitle: 'TexPOS | Tailoring Shop Management App in the UAE | MarkZone',
    seoDesc: 'TexPOS tailoring app for the UAE: saved measurements incl. shaila and ghutra, job orders to the tailor on WhatsApp, deposits and fabric stock. 1,000 AED.',
    kicker: 'Bespoke tailoring management',
    h1: 'Every measurement, every order, in one place',
    lead: 'TexPOS keeps measurements and order details together from the counter to the tailor, so mistakes and remakes stop costing you.',
    forList: ['Custom tailoring', 'Ready-made items', 'Alterations'],
    problem: 'Measurements and order details get lost between the counter and the tailor. That means mistakes, remakes and unhappy customers. TexPOS saves every detail with the order and sends it straight to the tailor.',
    features: [
      { h: 'Easy order screen', p: 'Simple enough for any staff member to use.' },
      { h: 'Custom or ready-made orders', p: 'Fabric, model, lining, buttons and size on every order.' },
      { h: 'Saved measurements', p: 'Customer measurements are saved, including shaila and ghutra.' },
      { h: 'Job orders to the tailor', p: 'Job orders with a sketch, printed or sent to the tailor’s WhatsApp.' },
      { h: 'Invoices', p: 'Send invoices by print or on WhatsApp.' },
      { h: 'Payments & deposits', p: 'Partial payments, deposits, overdue tracking and payment history.' },
      { h: 'Inventory', p: 'Fabric by the meter and items by the piece, with low-stock alerts.' },
      { h: 'Purchases & expenses', p: 'Keep costs in the same app as your sales.' },
      { h: 'Customer source tracking', p: 'See which channel each customer came from.' },
      { h: 'Reports', p: 'Sales reports, including payment-gateway fees, visible only to you and never to the customer.' },
      { h: 'Multi-shop management', p: 'Staff permissions, each branch added as a new shop on the same platform, Arabic & English.' },
    ],
    platform: 'Works on any device, so no hardware is needed.',
    price: '1,000', priceNote: 'First year', renewal: 'then 500 AED / year',
    desktop: [],
    mobile: [
      { src: '/img/screens/texpos-measurements-m.webp', alt: 'TexPOS saved customer measurements with body diagram' },
      { src: '/img/screens/texpos-inventory-m.webp', alt: 'TexPOS tailoring inventory with fabric and models' },
      { src: '/img/screens/texpos-reports-m.webp', alt: 'TexPOS sales reports' },
      { src: '/img/screens/texpos-menu-m.webp', alt: 'TexPOS main menu' },
    ],
    faq: [
      ['How much does TexPOS cost?', 'TexPOS is 1,000 AED for the first year, then 500 AED per year. That works out to under 3 AED a day in the first year.'],
      ['Do I need a computer or special hardware?', 'No. TexPOS works on any device, so no hardware is needed.'],
      ['Can TexPOS save shaila and ghutra measurements?', 'Yes. Customer measurements are saved, including shaila and ghutra.'],
      ['How do orders reach the tailor?', 'Each job order includes a sketch and can be printed or sent to the tailor’s WhatsApp.'],
      ['Can customers pay a deposit?', 'Yes. TexPOS handles deposits, partial payments, overdue tracking and payment history.'],
      ['Is TexPOS compatible with UAE VAT requirements?', 'Yes. TexPOS is fully compatible with UAE VAT requirements.'],
      ['Is there a free trial?', 'Yes. We offer a free 1-hour trial on a Zoom call, where we walk you through the app live.'],
    ],
    track: 'Live in its first shop, with more expected soon.',
  },
];
