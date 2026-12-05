// /customers — proof. Quotes are rendered from TESTIMONIALS (verbatim, approved
// 2026-08-30); the MyBizBay figures come from MYBIZBAY with source, window and limits.
// The page lists delivered work per client without implying every client uses Catalyst.
import { MYBIZBAY } from './shared.js';

export default {
  path: '/customers',
  updatedIso: '2026-12-05',
  schema: 'customers',
  testimonials: true,
  related: ['/whatsapp-ai-assistant', '/pricing', '/industries', '/about', '/audit'],
  ar: {
    crumb: 'عملاؤنا',
    seoTitle: 'تجارب عملاء BznsFlow في عُمان والخليج: آراء ونتائج موثّقة',
    description:
      'آراء عملاء BznsFlow كما وافقوا على نشرها، ونتيجة موثّقة من سجلات Twilio: 242 استفساراً على واتساب في شهرين، رُد على 241 منها.',
    h1: 'ماذا يقول عملاؤنا، وما الذي قسناه فعلاً',
    updated: 'آخر تحديث: ٥ ديسمبر ٢٠٢٦',
    lead: 'نعمل مع أعمال صغيرة ومتوسطة في عُمان والبحرين وغيرهما من دول الخليج: عقارات، ومتاجر إلكترونية، ومطاعم، وخدمات صحية، ونشر رقمي. الآراء أدناه منشورة بنصّها كما وافق عليها أصحابها في 30 أغسطس 2026، ومعها نتيجة واحدة قسناها من سجلات الرسائل مع مصدرها وحدودها.',
    sections: [
      {
        h: 'نتيجة موثّقة: mybizbay.com',
        p: [
          `بين ${MYBIZBAY.windowIso[0]} و${MYBIZBAY.windowIso[1]}، تلقّى متجر mybizbay.com في البحرين ${MYBIZBAY.inquiries} استفساراً من العملاء على واتساب. رُدّ على ${MYBIZBAY.answered} منها. كان الوسيط لزمن الرد الأول ${MYBIZBAY.medianSeconds} ثانية، ورُدّ على ${MYBIZBAY.within30sPercent}% من الاستفسارات خلال 30 ثانية.`,
          'المصدر: سجلات Twilio للرقم المرسِل خلال هذه الفترة. هذه نتيجة عميل واحد في فترة محددة، وتصف الرد على الرسائل الواردة. لا نعدّها وعداً بنتيجة مماثلة لكل نشاط.',
        ],
      },
      {
        h: 'ما الذي نقدّمه لعملائنا؟',
        p: [
          'تختلف أعمالنا من عميل لآخر: الرد على الاستفسارات وتأهيلها على واتساب، وتلخيص سنوات من المحادثات في ملف لكل عميل، ومواقع عربية أولاً، وتسليم الطلبات الرقمية تلقائياً. ما يتفق عليه كل عميل مكتوب في نطاق عمله الخاص.',
        ],
        links: [
          { label: 'خدماتنا ونطاقها', path: '/services' },
          { label: 'الأسعار', path: '/pricing' },
        ],
      },
    ],
    faq: [
      {
        q: 'هل هذه الآراء حقيقية؟',
        a: 'نعم. كل رأي منشور بنصّه واسم صاحبه بعد موافقته في 30 أغسطس 2026، ولا نعدّل النص دون موافقة جديدة.',
      },
      {
        q: 'هل سأحصل على نفس النتيجة؟',
        a: 'لا نعد بذلك. النتيجة تعتمد على نشاطك وعدد الاستفسارات وإعدادك. في التدقيق المجاني نراجع وضعك الحالي ونخبرك بما نتوقعه بصراحة.',
      },
    ],
  },
  en: {
    crumb: 'Customers',
    seoTitle: 'BznsFlow customer stories in Oman & GCC: quotes and results',
    description:
      'What BznsFlow clients say, in the words they approved, plus one measured result from Twilio logs: 242 WhatsApp inquiries in two months, 241 answered.',
    h1: 'What our clients say, and what we actually measured',
    updated: 'Updated 5 December 2026',
    lead: 'We work with small and medium businesses in Oman, Bahrain and elsewhere in the GCC: real estate, online stores, restaurants, health services and digital publishing. The quotes below are published word for word, as their owners approved them on 30 August 2026, together with one result we measured from message logs, with its source and limits.',
    sections: [
      {
        h: 'A measured result: mybizbay.com',
        p: [
          `Between ${MYBIZBAY.windowIso[0]} and ${MYBIZBAY.windowIso[1]}, mybizbay.com in Bahrain received ${MYBIZBAY.inquiries} customer inquiries on WhatsApp. ${MYBIZBAY.answered} were answered. The median first reply took ${MYBIZBAY.medianSeconds} seconds, and ${MYBIZBAY.within30sPercent}% of inquiries were answered within 30 seconds.`,
          'Source: Twilio logs for the sending number over that window. This is one client over a stated period and describes replies to incoming messages. We do not present it as a promise of the same result for every business.',
        ],
      },
      {
        h: 'What do we deliver for clients?',
        p: [
          'The work differs by client: answering and qualifying inquiries on WhatsApp, turning years of chats into one file per client, Arabic-first websites, and automatic delivery of digital orders. What each client agreed is written into their own scope.',
        ],
        links: [
          { label: 'Our services and scope', path: '/services' },
          { label: 'Pricing', path: '/pricing' },
        ],
      },
    ],
    faq: [
      {
        q: 'Are these quotes real?',
        a: 'Yes. Each quote is published word for word with the business’s name after its approval on 30 August 2026, and we do not edit the wording without new approval.',
      },
      {
        q: 'Will I get the same result?',
        a: 'We do not promise that. Results depend on your business, inquiry volume and setup. On the free audit we review your current situation and tell you honestly what to expect.',
      },
    ],
  },
};
