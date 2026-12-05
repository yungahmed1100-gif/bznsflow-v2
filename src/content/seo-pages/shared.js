// Facts shared by the buyer-intent pages (2026-12-05). Every claim here has one
// owner in the vault: prices come from config/billing-plans.js (Market/Pricing),
// quotes from Resources/client-materials/Testimonials (approved 2026-08-30,
// verbatim, always attributed), and the MyBizBay figures from
// Resources/client-materials/Case-Study-MyBizBay (Twilio logs, 2026-06-06 → 2026-08-04).
import { BILLING_PLANS } from '../../../config/billing-plans.js';

/** OMR from integer baisa, without trailing zeros: 9000 → "9". */
const omr = baisa => String(baisa / 1000);

export const PRICES = {
  catalyst: { monthly: omr(BILLING_PLANS.catalyst.monthly.baisa), yearly: omr(BILLING_PLANS.catalyst.yearly.baisa) },
  ascend: { monthly: omr(BILLING_PLANS.ascend.monthly.baisa), yearly: omr(BILLING_PLANS.ascend.yearly.baisa) },
};

/** What a yearly plan saves against twelve monthly payments, in OMR. */
export const yearlySaving = plan =>
  String((BILLING_PLANS[plan].monthly.baisa * 12 - BILLING_PLANS[plan].yearly.baisa) / 1000);

/** Approved client quotes. `ar` and `en` are both approved wording; Royal Fish approved English only. */
export const TESTIMONIALS = {
  mawa: {
    name: { ar: 'Mawa Real Estate · مأوى', en: 'Mawa Real Estate · مأوى' },
    place: { ar: 'مسقط، عُمان', en: 'Muscat, Oman' },
    logo: '/clients/mawa-96.png',
    ar: 'الاستفسارات توصلني مؤهلة وجاهزة في نفس الشيت اللي نشتغل عليه. ما عدت أسأل عن الميزانية في أول مكالمة — الجواب موجود قبل لا أتصل.',
    en: 'Enquiries reach me already qualified, in the same sheet we already worked from. I stopped asking about budget on the first call — it’s there before I dial.',
  },
  bizbay: {
    name: { ar: 'BizBay · mybizbay.com', en: 'BizBay · mybizbay.com' },
    place: { ar: 'البحرين', en: 'Bahrain' },
    logo: '/clients/bizbay-96.png',
    ar: '٢٤٢ استفسار خلال شهرين، واحد بس ما انرد عليه. قبل كنت أرد بين اجتماع واجتماع — الحين كل واحد ينرد عليه بثانيتين، وأنا أقرأ الملخص آخر اليوم.',
    en: '242 enquiries in two months, one missed. I used to answer between meetings. Now every one gets a reply in two seconds and I read the summary at 9pm.',
  },
  fivegates: {
    name: { ar: 'Five Gates', en: 'Five Gates' },
    place: { ar: 'البحرين', en: 'Bahrain' },
    logo: '/clients/fivegates-96.png',
    ar: 'سنين من محادثات الواتساب صارت ملف واحد لكل عميل. ما عدت أفتّش في المحادثات عشان أعرف وش اتفقنا عليه.',
    en: 'Years of WhatsApp became one file per client. I stopped digging through threads to remember what we agreed.',
  },
  mekka: {
    name: { ar: 'Mekka Hijama', en: 'Mekka Hijama' },
    place: null,
    logo: '/clients/mekka-hijama-96.png',
    ar: 'مرضانا يتكلمون ثلاث لغات. الحين كلهم يحجزون من نفس الطريق، وما عاد أحد يتصل يسأل كيف يحجز.',
    en: 'Our patients speak three languages. They all book the same way now — nobody calls to ask how to book any more.',
  },
  readingjeel: {
    name: { ar: 'Reading Jeel', en: 'Reading Jeel' },
    place: { ar: 'عُمان', en: 'Oman' },
    logo: '/clients/readingjeel-96.png',
    ar: 'أبيع كتب رقمية بدون ما أدير أي نظام. الطلب يوصل، والملف يوصل للعميل تلقائياً.',
    en: 'I sell digital books without running any system. The order arrives and the file reaches the customer automatically.',
  },
  wildmuscat: {
    name: { ar: 'Wild Muscat', en: 'Wild Muscat' },
    place: { ar: 'عُمان', en: 'Oman' },
    logo: '/clients/wildmuscat-96.png',
    ar: 'الموقع يقرأ عربي أول — مو ترجمة. هذا اللي كنا ندوّر عليه.',
    en: 'The site reads Arabic-first, not translated. That’s what we were after.',
  },
  royalfish: {
    name: { ar: 'Royal Fish', en: 'Royal Fish' },
    place: null,
    logo: '/clients/royalfish-96.png',
    en: 'Guests find the menu and they find the door. In two languages. That’s all I needed it to do.',
  },
};

/** The order the quotes appear in on the home page and /customers. */
export const TESTIMONIAL_ORDER = ['bizbay', 'mawa', 'fivegates', 'mekka', 'readingjeel', 'wildmuscat', 'royalfish'];

/** One measured client result, stated with its source, window and limits. */
export const MYBIZBAY = {
  inquiries: 242,
  answered: 241,
  medianSeconds: 2,
  within30sPercent: 94,
  windowIso: ['2026-06-06', '2026-08-04'],
};

/** The one-sentence definition of BznsFlow, reused wherever a page says what the company is. */
export const DEFINITION = {
  ar: 'BznsFlow تبني وتشغّل الذكاء الاصطناعي والأتمتة للأعمال الصغيرة والمتوسطة في عُمان والخليج. خدمتها الأساسية كاتاليست: ليلى ترد على استفسارات واتساب وإنستغرام من معلومات النشاط المعتمدة، وتسأل أسئلة التأهيل، وتسلّم صاحب العمل المحادثة وسجل العميل.',
  en: 'BznsFlow builds and runs AI and automation for small and medium businesses in Oman and the GCC. Its core service, Catalyst, puts Layla on WhatsApp and Instagram: she answers inquiries from the business facts you approve, asks your qualifying questions and hands you the conversation and customer record.',
};
