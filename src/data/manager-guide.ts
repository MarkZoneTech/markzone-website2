/**
 * MarkZone Manager user manual: section names and page text.
 * Topics live in src/content/manager-guide/{en,ar}/<topic>.md (same file name in both languages).
 * The app opens /manager-guide/embed/<topic> (or /ar/...) in its help panel, so a topic's file name is its id:
 * never rename one without adding a redirect in public/_redirects and updating the app's topic map.
 */
import type { GUIDE_SECTIONS } from '../content.config';

type Section = (typeof GUIDE_SECTIONS)[number];

export const GUIDE_SECTION_NAMES: Record<Section, { en: string; ar: string }> = {
  start: { en: 'Getting started', ar: 'البداية' },
  sales: { en: 'Sales & customers', ar: 'المبيعات والعملاء' },
  purchases: { en: 'Purchases & suppliers', ar: 'المشتريات والموردين' },
  banking: { en: 'Banking & cash', ar: 'البنوك والنقدية' },
  inventory: { en: 'Inventory', ar: 'المخزون' },
  contracts: { en: 'Contracts & field service', ar: 'العقود والخدمة الميدانية' },
  vat: { en: 'VAT', ar: 'الضريبة' },
  payroll: { en: 'Payroll & attendance', ar: 'الرواتب والحضور' },
  accounting: { en: 'Accounting', ar: 'المحاسبة' },
  reports: { en: 'Reports', ar: 'التقارير' },
  settings: { en: 'Settings', ar: 'الإعدادات' },
};

export const GUIDE_TEXT = {
  en: {
    name: 'MarkZone Manager User Manual',
    short: 'User manual',
    home: 'Home',
    product: 'MarkZone Manager',
    seoTitle: 'MarkZone Manager User Manual | MarkZone',
    seoDesc: 'Step-by-step help for MarkZone Manager, the UAE accounting app: sign in, set up your business, invite users, and use every section.',
    lead: 'Step-by-step help for every section of MarkZone Manager. In the app, the ⓘ button on each page opens the matching topic here.',
    search: 'Search the manual',
    noResults: 'No topics match your search.',
    topics: 'Topics',
    updated: 'Updated',
    prev: 'Previous',
    next: 'Next',
    soon: 'More topics are added section by section.',
    help: 'Still stuck? Message our support team on WhatsApp.',
    wa: 'Hello MarkZone, I need help with MarkZone Manager:',
    waBtn: 'WhatsApp support',
    menu: 'Manual topics',
  },
  ar: {
    name: 'دليل استخدام MarkZone Manager',
    short: 'دليل الاستخدام',
    home: 'الرئيسية',
    product: 'MarkZone Manager',
    seoTitle: 'دليل استخدام MarkZone Manager | ماركزون',
    seoDesc: 'شرح خطوة بخطوة لبرنامج المحاسبة MarkZone Manager: الدخول، تجهيز نشاطك التجاري، دعوة المستخدمين، واستخدام كل الأقسام.',
    lead: 'شرح خطوة بخطوة لكل قسم في MarkZone Manager. داخل البرنامج، زر ⓘ في كل صفحة يفتح لك الشرح الخاص فيها هني.',
    search: 'دوّر في الدليل',
    noResults: 'ما في شروحات تطابق البحث.',
    topics: 'المواضيع',
    updated: 'آخر تحديث',
    prev: 'السابق',
    next: 'التالي',
    soon: 'نضيف شروحات جديدة قسم بعد قسم.',
    help: 'بعدك محتاج مساعدة؟ كلّم فريق الدعم على واتساب.',
    wa: 'مرحبا ماركزون، أحتاج مساعدة في MarkZone Manager:',
    waBtn: 'الدعم على واتساب',
    menu: 'مواضيع الدليل',
  },
} as const;

export const guidePath = (lang: 'en' | 'ar', topic?: string, embed = false) =>
  `${lang === 'ar' ? '/ar' : ''}/manager-guide${embed ? '/embed' : ''}${topic ? `/${topic}` : ''}`;
