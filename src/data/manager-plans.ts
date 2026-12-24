// MarkZone Manager plans and add-ons, shown on /markzone-manager.
export interface Plan { name: string; price?: string; quote?: string; unit?: string; after?: string; who: string; items: string[]; best?: string }
export interface PlanSet {
  unit: string; vat: string; plans: Plan[];
  addonsH: string; addonsP: string; addonsUnit: string; addons: [name: string, price: string, note: string][];
  notesH?: string; notes?: string[];
}

export const MANAGER_PLANS: Record<'en' | 'ar', PlanSet> = {
  en: {
    unit: 'AED first year', vat: 'Prices do not include 5% VAT.',
    plans: [
      { name: 'Basic', price: '2,000', after: 'then 500 AED / year', who: 'Small shop or service company', items: ['1 business, 3 users', 'Sales, purchases, bank and cheques', 'Inventory, VAT201 and all reports', 'Payroll, WPS and portals', 'Set-up, data move and training'] },
      { name: 'Business', price: '3,500', after: 'then 1,200 AED / year', who: 'Growing company', items: ['Everything in Basic', '7 users', '1 connection: a cashier app or an online store', 'AI assistant'] },
      { name: 'Pro', price: '6,000', after: 'then 2,500 AED / year', who: 'Owner with branches', best: 'Most complete', items: ['Everything in Business', 'Up to 3 businesses, 20 users', 'Branches, approvals and API', 'Contracts and field service', 'MarkZone WMS Growth', 'CRM', '3 connections'] },
      { name: 'Enterprise', price: '10,000', unit: 'AED first year, starting from', after: 'renewal by quote', who: 'Groups of companies', items: ['Everything in Pro', 'Group reports', 'Intercompany entries', 'Single sign-on', 'Test company'] },
      { name: 'Accountant / Firm', price: '1,000', unit: 'AED set-up', after: 'then 300 AED / year for each client business (minimum 5)', who: 'Accounting firms', items: ['Basic features for each client', 'Unlimited staff for the firm', 'All clients in one list'] },
    ],
    addonsH: 'Add only what you need', addonsP: 'Any plan can be extended. Prices are for one year.', addonsUnit: 'AED / year',
    addons: [
      ['E-invoicing (PINT-AE)', '500', '+ 0.40 AED per e-invoice. The first 100 each year are free.'],
      ['AI assistant', '200', 'Included in Business and Pro'],
      ['Contracts and field service', '600', 'Included in Pro'],
      ['Cashier connection (Loyverse, ZainaApp, TexPOS)', '400', '1 branch included, + 150 for each extra branch'],
      ['Online store connection (Shopify, WooCommerce, Salla, Zid, noon, Amazon.ae)', '500', '2 channels included, + 250 for each extra channel'],
      ['MarkZone WMS Starter', '400', ''],
      ['MarkZone WMS Growth', '1,150', 'Included in Pro'],
      ['MarkZone WMS Pro', '2,800', ''],
      ['CRM', '250', 'Included in Pro'],
      ['Extra user', '100', ''],
      ['Extra business', '250', ''],
    ],
    notesH: 'Good to know',
    notes: [
      'The first-year price covers set-up, moving your data from Excel or your old software, training and the first year of use.',
      'When you move to a higher plan you pay only the difference in the yearly renewal. No first-year price again.',
      'Prefer to pay monthly? The renewal can be divided over 12 months with 15% added.',
      'Support is the same in every plan: WhatsApp, 10 AM – 10 PM, Monday to Saturday.',
    ],
  },
  ar: {
    unit: 'درهم أول سنة', vat: 'الأسعار ما تشمل ضريبة القيمة المضافة 5%.',
    plans: [
      { name: 'Basic', price: '2,000', after: 'وبعدها 500 درهم في السنة', who: 'محل صغير أو شركة خدمات', items: ['شركة وحدة و3 مستخدمين', 'المبيعات والمشتريات والبنك والشيكات', 'المخزون وتقرير VAT201 وكل التقارير', 'الرواتب وWPS والبوابات', 'التجهيز ونقل البيانات والتدريب'] },
      { name: 'Business', price: '3,500', after: 'وبعدها 1,200 درهم في السنة', who: 'شركة تكبر', items: ['كل اللي في Basic', '7 مستخدمين', 'ربط واحد: كاشير أو متجر إلكتروني', 'مساعد الذكاء الاصطناعي'] },
      { name: 'Pro', price: '6,000', after: 'وبعدها 2,500 درهم في السنة', who: 'صاحب شغل عنده فروع', best: 'الأكمل', items: ['كل اللي في Business', 'لين 3 شركات و20 مستخدم', 'الفروع والموافقات وAPI', 'العقود والخدمة الميدانية', 'MarkZone WMS Growth', 'إدارة علاقات العملاء CRM', '3 عمليات ربط'] },
      { name: 'Enterprise', price: '10,000', unit: 'درهم أول سنة، ابتداءً من', after: 'والتجديد حسب العرض', who: 'مجموعات الشركات', items: ['كل اللي في Pro', 'تقارير المجموعة', 'المعاملات بين الشركات', 'الدخول الموحد', 'شركة تجريبية'] },
      { name: 'Accountant / Firm', price: '1,000', unit: 'درهم للتجهيز', after: 'وبعدها 300 درهم في السنة لكل شركة عميل (أقل شي 5)', who: 'مكاتب المحاسبة', items: ['مميزات Basic لكل عميل', 'موظفين المكتب بدون حد', 'كل العملاء في قائمة وحدة'] },
    ],
    addonsH: 'أضف بس اللي تحتاجه', addonsP: 'كل باقة تقدر تزيد عليها. الأسعار لسنة كاملة.', addonsUnit: 'درهم / سنة',
    addons: [
      ['الفوترة الإلكترونية (PINT-AE)', '500', '+ 0.40 درهم لكل فاتورة إلكترونية. وأول 100 في السنة مجاناً.'],
      ['مساعد الذكاء الاصطناعي', '200', 'داخل في Business وPro'],
      ['العقود والخدمة الميدانية', '600', 'داخلة في Pro'],
      ['ربط الكاشير (Loyverse وZainaApp وTexPOS)', '400', 'يشمل فرع واحد، + 150 لكل فرع زيادة'],
      ['ربط المتجر الإلكتروني (Shopify وWooCommerce وسلة وزد ونون وأمازون)', '500', 'يشمل قناتين، + 250 لكل قناة زيادة'],
      ['MarkZone WMS Starter', '400', ''],
      ['MarkZone WMS Growth', '1,150', 'داخل في Pro'],
      ['MarkZone WMS Pro', '2,800', ''],
      ['إدارة علاقات العملاء CRM', '250', 'داخلة في Pro'],
      ['مستخدم إضافي', '100', ''],
      ['شركة إضافية', '250', ''],
    ],
    notesH: 'مهم تعرف',
    notes: [
      'سعر السنة الأولى يشمل التجهيز ونقل بياناتك من Excel أو برنامجك القديم والتدريب وأول سنة استخدام.',
      'إذا انتقلت لباقة أعلى تدفع بس فرق التجديد السنوي، وما تدفع سعر السنة الأولى مرة ثانية.',
      'تفضّل الدفع الشهري؟ التجديد ينقسم على 12 شهر مع زيادة 15%.',
      'الدعم واحد في كل الباقات: واتساب من 10 الصبح لين 10 الليل، من الاثنين للسبت.',
    ],
  },
};
