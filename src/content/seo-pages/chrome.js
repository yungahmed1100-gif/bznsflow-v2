import { AUDIT_SLOT_MIN } from '../../../config/audit.js';

// The navigation, footer and interface words around the buyer-intent pages.
// Every public page has a name here, so related links and the footer never
// hand-write a label twice. tests/seo-pages.test.mjs checks every linked path has one.

/** The pages in the header, in order. */
export const SEO_NAV = [
  { path: '/pricing', ar: 'الأسعار', en: 'Pricing' },
  { path: '/whatsapp-ai-assistant', ar: 'ليلى على واتساب', en: 'WhatsApp assistant' },
  { path: '/industries', ar: 'القطاعات', en: 'Industries' },
  { path: '/customers', ar: 'عملاؤنا', en: 'Customers' },
  { path: '/guides', ar: 'أدلة', en: 'Guides' },
];

/** The footer, grouped. */
export const SEO_FOOTER = [
  {
    ar: 'الخدمة',
    en: 'Service',
    paths: ['/whatsapp-ai-assistant', '/instagram-ai-assistant', '/pricing', '/industries', '/apex'],
  },
  {
    ar: 'تعلّم',
    en: 'Learn',
    paths: ['/guides', '/whatsapp-link-generator', '/whatsapp-business-api', '/compare', '/customers', '/playbook'],
  },
  {
    ar: 'الشركة',
    en: 'Company',
    paths: ['/about', '/contact', '/services', '/support', '/audit'],
  },
  {
    ar: 'السياسات',
    en: 'Policies',
    paths: ['/privacy', '/terms', '/refund', '/data-deletion'],
  },
];

const names = (entries, lang) => Object.fromEntries(entries.map(([path, ar, en]) => [path, lang === 'ar' ? ar : en]));

const PAGE_NAMES = [
  ['/', 'الرئيسية', 'Home'],
  ['/pricing', 'الأسعار', 'Pricing'],
  ['/whatsapp-ai-assistant', 'رد آلي ذكي على واتساب', 'WhatsApp AI assistant'],
  ['/instagram-ai-assistant', 'رد تلقائي على إنستغرام', 'Instagram DM assistant'],
  ['/whatsapp-business-api', 'ما هو واتساب API؟', 'WhatsApp Business API explained'],
  ['/compare', 'مقارنة الخيارات', 'Compare options'],
  ['/industries', 'القطاعات', 'Industries'],
  ['/industries/real-estate', 'العقارات', 'Real estate'],
  ['/industries/retail', 'المتاجر', 'Retail & e-commerce'],
  ['/industries/automotive', 'ورش السيارات', 'Car workshops'],
  ['/industries/air-conditioning', 'التكييف', 'Air conditioning'],
  ['/industries/fitness', 'الصالات الرياضية', 'Gyms & fitness'],
  ['/customers', 'عملاؤنا', 'Customers'],
  ['/about', 'عن BznsFlow', 'About BznsFlow'],
  ['/whatsapp-link-generator', 'إنشاء رابط واتساب مجاناً', 'Free WhatsApp link generator'],
  ['/guides', 'أدلة واتساب للأعمال', 'WhatsApp Business guides'],
  ['/guides/click-to-whatsapp-ads', 'إعلانات واتساب', 'Click-to-WhatsApp ads'],
  ['/guides/whatsapp-business-verification', 'توثيق واتساب للأعمال', 'WhatsApp business verification'],
  ['/guides/whatsapp-message-templates', 'قوالب رسائل واتساب', 'WhatsApp message templates'],
  ['/guides/whatsapp-greeting-away-messages', 'رسالة الترحيب والغياب', 'Greeting and away messages'],
  ['/guides/whatsapp-api-pricing-oman', 'أسعار واتساب API في عُمان', 'WhatsApp API pricing in Oman'],
  ['/guides/ramadan-eid-away-messages', 'رسائل غياب رمضان والعيد', 'Ramadan and Eid away messages'],
  ['/contact', 'التواصل', 'Contact'],
  ['/services', 'نطاق الخدمات', 'Service scope'],
  ['/support', 'المساعدة والدعم', 'Help & support'],
  ['/audit', 'التدقيق المجاني', 'Free audit'],
  ['/apex', 'أبيكس للشركات', 'Apex for companies'],
  ['/playbook', 'دليل التشغيل المجاني', 'Free operating playbook'],
  ['/privacy', 'سياسة الخصوصية', 'Privacy policy'],
  ['/terms', 'شروط الخدمة', 'Terms of service'],
  ['/refund', 'سياسة الاسترداد', 'Refund policy'],
  ['/data-deletion', 'حذف البيانات', 'Data deletion'],
];

export const SEO_UI = {
  ar: {
    home: 'الرئيسية',
    skip: 'انتقل إلى المحتوى',
    navLabel: 'الصفحات الرئيسية',
    breadcrumb: 'مسار التنقل',
    otherLanguage: 'English',
    otherLanguageShort: 'EN',
    audit: 'احجز التدقيق المجاني',
    auditShort: 'تدقيق مجاني',
    whatsapp: 'تحدّث معنا على واتساب',
    waMessage: 'مرحباً BznsFlow، أريد أن أعرف أكثر عن ليلى لنشاطي.',
    inShort: 'باختصار',
    keyFacts: 'أهم المعلومات',
    plans: 'الخطط',
    readMore: 'اقرأ المزيد',
    testimonials: 'آراء العملاء بنصّها',
    faq: 'أسئلة شائعة',
    nextStep: 'الخطوة التالية',
    bandTitle: `ابدأ بتدقيق مجاني مدته ${AUDIT_SLOT_MIN} دقيقة`,
    bandText: 'نراجع معك ما يحدث لاستفسارات عملائك اليوم، ونقترح ما يناسب نشاطك. مجاناً ودون التزام.',
    related: 'صفحات ذات صلة',
    pageNames: names(PAGE_NAMES, 'ar'),
  },
  en: {
    home: 'Home',
    skip: 'Skip to content',
    navLabel: 'Main pages',
    breadcrumb: 'Breadcrumb',
    otherLanguage: 'العربية',
    otherLanguageShort: 'ع',
    audit: 'Book the free audit',
    auditShort: 'Free audit',
    whatsapp: 'Chat with us on WhatsApp',
    waMessage: 'Hi BznsFlow, I would like to know more about Layla for my business.',
    inShort: 'In short',
    keyFacts: 'Key facts',
    plans: 'Plans',
    readMore: 'Read more',
    testimonials: 'Client quotes, word for word',
    faq: 'Frequently asked questions',
    nextStep: 'Next step',
    bandTitle: `Start with a free ${AUDIT_SLOT_MIN}-minute audit`,
    bandText:
      'We review what happens to your customer inquiries today and suggest what fits your business. Free, with no commitment.',
    related: 'Related pages',
    pageNames: names(PAGE_NAMES, 'en'),
  },
};
