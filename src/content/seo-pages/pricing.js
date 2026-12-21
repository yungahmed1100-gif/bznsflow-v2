// /pricing — the cost questions (largest buyer cluster, 2026-12-05 keyword harvest).
// Terms: vault Market/Pricing (Catalyst 2026-10-18: no setup fee, no minimum term,
// 3-day grace; Ascend 29/289, messaging pass-through unresolved — not stated).
import { PRICES, yearlySaving } from './shared.js';
import { AUDIT_SLOT_MIN } from '../../../config/audit.js';

const c = PRICES.catalyst;
const a = PRICES.ascend;

export default {
  path: '/pricing',
  updatedIso: '2026-12-05',
  schema: 'pricing',
  related: [
    '/whatsapp-ai-assistant',
    '/compare',
    '/guides/whatsapp-api-pricing-oman',
    '/industries',
    '/customers',
    '/audit',
  ],
  ar: {
    crumb: 'الأسعار',
    seoTitle: 'أسعار الرد الآلي على واتساب وإنستغرام في عُمان | BznsFlow',
    description: `كاتاليست ${c.monthly} ر.ع شهرياً أو ${c.yearly} ر.ع سنوياً، بدون رسوم إعداد ولا حد أدنى للاشتراك. أسيند ${a.monthly} ر.ع شهرياً. اعرف ما يشمله كل اشتراك.`,
    h1: 'كم يكلّف الرد الذكي على واتساب وإنستغرام؟',
    updated: 'آخر تحديث: ٥ ديسمبر ٢٠٢٦',
    lead: `اشتراك كاتاليست يكلّف ${c.monthly} ريالات عُمانية في الشهر، أو ${c.yearly} ريالاً لسنة كاملة تدفعها مقدماً وتوفّر ${yearlySaving('catalyst')} ريالاً. لا توجد رسوم إعداد ولا حد أدنى لمدة الاشتراك. أسيند، النظام الكامل حسب القطاع، يكلّف ${a.monthly} ريالاً في الشهر أو ${a.yearly} ريالاً في السنة. أبيكس للشركات بسعر مخصّص بعد دراسة الاحتياج. الدفع إلكتروني بالبطاقة عبر Paymob.`,
    prices: [
      {
        name: 'كاتاليست',
        price: `${c.monthly} ر.ع / شهرياً`,
        alt: `أو ${c.yearly} ر.ع / سنوياً — توفير ${yearlySaving('catalyst')} ر.ع`,
        points: [
          'ليلى على واتساب أو إنستغرام أو كليهما',
          'ردود من معلوماتك وأسعارك المعتمدة',
          'أسئلة التأهيل التي تختارها',
          'المحادثة وسجل العميل في لوحة واحدة',
          'استلام أي محادثة في أي وقت',
        ],
      },
      {
        name: 'أسيند',
        price: `${a.monthly} ر.ع / شهرياً`,
        alt: `أو ${a.yearly} ر.ع / سنوياً — توفير ${yearlySaving('ascend')} ر.ع`,
        points: [
          'كل ما في كاتاليست',
          'موقع لجمع الاستفسارات هدية، مع نطاق وبريد عمل',
          'مساحة عمل لقطاعك تتابع العمل والمدفوعات المسجّلة',
          'عروض أسعار جاهزة لاعتمادك',
          'ربط بوابة الدفع Paymob لعملائك',
        ],
      },
      {
        name: 'أبيكس',
        price: 'سعر مخصّص',
        alt: 'بعد دراسة الاحتياج',
        points: [
          'كل ما في أسيند',
          'وكلاء للمهام التي تحدّدها شركتك',
          'أمثلة: الربط مع Odoo وأنظمة ERP، وتوزيع العمل بين الفروع',
        ],
      },
    ],
    sections: [
      {
        h: 'ماذا يشمل اشتراك كاتاليست؟',
        p: [
          'كاتاليست هو الخدمة التي تبدأ بها معظم الأعمال. تربط حساب واتساب للأعمال أو إنستغرام، وتعتمد معلومات نشاطك وأسعارك، وتختار الأسئلة التي تريد أن تُطرح على كل عميل. بعدها ترد ليلى على الاستفسارات بالعربية أو الإنجليزية حسب لغة العميل، وتجمع إجاباته، وتضع المحادثة وبيانات العميل أمامك.',
          'يمكنك استلام أي محادثة من لوحتك متى شئت، وحذف بيانات أي عميل عند طلبه. الاشتراك شهري أو سنوي، وتختار المدة عند الدفع. عند انتهاء المدة المدفوعة تحصل على ثلاثة أيام إضافية مع تنبيه داخل اللوحة قبل إيقاف الوصول.',
        ],
        links: [{ label: 'كيف تعمل ليلى على واتساب', path: '/whatsapp-ai-assistant' }],
      },
      {
        h: 'ما الفرق بين كاتاليست وأسيند؟',
        p: [
          'كاتاليست يغطي الاستفسارات: الرد والتأهيل والتسليم. أسيند يكمل ما بعد الاستفسار: متابعة العمل في مساحة مخصّصة لقطاعك، وعروض أسعار تجهّزها أديبة وتعتمدها أنت، وموقع لنشاطك يُسلَّم مع نطاق وصندوق بريد عمل، وربط بوابة Paymob لاستقبال مدفوعات عملائك.',
          'أسيند متاح للقطاعات التي لها مساحة عمل جاهزة. إن لم يكن قطاعك ضمنها، أخبرنا على واتساب وسننصحك بما يناسبك.',
        ],
        table: {
          head: ['', 'كاتاليست', 'أسيند'],
          rows: [
            ['السعر الشهري', `${c.monthly} ر.ع`, `${a.monthly} ر.ع`],
            ['السعر السنوي', `${c.yearly} ر.ع`, `${a.yearly} ر.ع`],
            ['ليلى على واتساب وإنستغرام', 'نعم', 'نعم'],
            ['مساحة عمل حسب القطاع', '—', 'نعم'],
            ['عروض أسعار لاعتمادك', '—', 'نعم'],
            ['موقع ونطاق وبريد عمل', '—', 'نعم'],
          ],
        },
        links: [{ label: 'القطاعات المتاحة', path: '/industries' }],
      },
      {
        h: 'هل هناك تكاليف أخرى؟',
        p: [
          'لا توجد رسوم إعداد لكاتاليست ولا حد أدنى للاشتراك. تحدّد Meta رسومها الخاصة لبعض رسائل واتساب، وهي منفصلة عن اشتراكك معنا؛ نوضّح لك كيف تنطبق على رقمك قبل البدء. رسوم مزوّد الدفع على مدفوعات عملائك، في أسيند، تخضع لشروط Paymob.',
          'لا نعد بضمان مبيعات أو استرداد عام. ما نتفق عليه لنشاطك يُكتب قبل البدء، وسياسة الاسترداد منشورة على الموقع.',
        ],
        links: [
          { label: 'شرح واتساب API ورسوم Meta', path: '/whatsapp-business-api' },
          { label: 'سياسة الاسترداد', path: '/refund' },
        ],
      },
      {
        h: 'أيهما أوفر: ليلى أم موظف للرد؟',
        p: [
          `سنة كاملة من كاتاليست تكلّف ${c.yearly} ريالاً. هذا لا يلغي حاجتك لفريقك: ليلى ترد وتؤهل وتسلّم، وأنت أو فريقك تتخذون الخطوة التالية. المقارنة الصحيحة هي الوقت الذي يقضيه فريقك اليوم في تكرار الإجابات نفسها وجمع البيانات من المحادثات.`,
        ],
        links: [{ label: 'مقارنة الخيارات بالتفصيل', path: '/compare' }],
      },
    ],
    faq: [
      {
        q: 'كم سعر الرد الآلي على واتساب لنشاطي؟',
        a: `كاتاليست ${c.monthly} ر.ع شهرياً أو ${c.yearly} ر.ع سنوياً، ويشمل ليلى على واتساب أو إنستغرام أو كليهما. لا رسوم إعداد ولا حد أدنى للاشتراك.`,
      },
      {
        q: 'هل يمكنني الدفع شهرياً والإلغاء متى شئت؟',
        a: 'نعم. تشتري شهراً أو اثني عشر شهراً، ولا يتجدّد الاشتراك دون أن تدفع. بعد انتهاء المدة لديك ثلاثة أيام قبل إيقاف الوصول.',
      },
      { q: 'كيف أدفع؟', a: 'إلكترونياً بالبطاقة عبر Paymob، بعد تسجيل الدخول إلى حسابك.' },
      {
        q: 'هل رسوم Meta لواتساب مشمولة؟',
        a: 'رسوم Meta منفصلة عن اشتراكك وتحدّدها Meta. نوضّح لك كيف تنطبق على رقمك قبل البدء.',
      },
      {
        q: 'لا أعرف أي خطة تناسبني، ماذا أفعل؟',
        a: `احجز التدقيق المجاني: ${AUDIT_SLOT_MIN} دقيقة نراجع فيها ما يحدث لاستفسارات عملائك، ونقترح ما يناسب نشاطك دون التزام.`,
      },
    ],
  },
  en: {
    crumb: 'Pricing',
    seoTitle: 'WhatsApp & Instagram AI assistant pricing, Oman | BznsFlow',
    description: `Catalyst is OMR ${c.monthly} a month or OMR ${c.yearly} a year, with no setup fee and no minimum term. Ascend is OMR ${a.monthly} a month. See what each plan includes.`,
    h1: 'How much does an AI assistant for WhatsApp and Instagram cost?',
    updated: 'Updated 5 December 2026',
    lead: `Catalyst costs OMR ${c.monthly} a month, or OMR ${c.yearly} for a full year paid upfront, which saves OMR ${yearlySaving('catalyst')}. There is no setup fee and no minimum term. Ascend, the full system for your sector, costs OMR ${a.monthly} a month or OMR ${a.yearly} a year. Apex is quoted per company after scoping. You pay online by card through Paymob.`,
    prices: [
      {
        name: 'Catalyst',
        price: `OMR ${c.monthly} / month`,
        alt: `or OMR ${c.yearly} / year — save OMR ${yearlySaving('catalyst')}`,
        points: [
          'Layla on WhatsApp, Instagram or both',
          'Answers from the facts and prices you approve',
          'The qualifying questions you choose',
          'Conversation and customer record in one dashboard',
          'Take over any chat at any time',
        ],
      },
      {
        name: 'Ascend',
        price: `OMR ${a.monthly} / month`,
        alt: `or OMR ${a.yearly} / year — save OMR ${yearlySaving('ascend')}`,
        points: [
          'Everything in Catalyst',
          'A lead capture website as a gift, with a domain and business mailbox',
          'A sector workspace for work in progress and recorded payments',
          'Quotes ready for your approval',
          'Paymob gateway set up for your own customers',
        ],
      },
      {
        name: 'Apex',
        price: 'Custom quote',
        alt: 'after scoping',
        points: [
          'Everything in Ascend',
          'Agents built for the functions your company names',
          'Examples: Odoo and ERP connection, branch routing',
        ],
      },
    ],
    sections: [
      {
        h: 'What does Catalyst include?',
        p: [
          'Catalyst is where most businesses start. You connect your WhatsApp Business or Instagram account, approve your business facts and prices, and choose the questions every customer should be asked. Layla then answers inquiries in Arabic or English, in the language the customer writes in, collects their answers and puts the conversation and customer details in front of you.',
          'You can take over any conversation from your dashboard and delete a customer’s data on request. You buy one month or twelve. When a paid period ends you get three more days, with a warning in the dashboard, before access stops.',
        ],
        links: [{ label: 'How Layla works on WhatsApp', path: '/whatsapp-ai-assistant' }],
      },
      {
        h: 'What is the difference between Catalyst and Ascend?',
        p: [
          'Catalyst covers inquiries: answering, qualifying and handing over. Ascend covers what comes after: a workspace built for your sector, quotes Adiba prepares for you to approve, a website for your business delivered with a domain and a business mailbox, and a Paymob gateway so your customers can pay you.',
          'Ascend is available for the sectors that have a ready workspace. If yours is not listed, message us on WhatsApp and we will advise.',
        ],
        table: {
          head: ['', 'Catalyst', 'Ascend'],
          rows: [
            ['Monthly price', `OMR ${c.monthly}`, `OMR ${a.monthly}`],
            ['Yearly price', `OMR ${c.yearly}`, `OMR ${a.yearly}`],
            ['Layla on WhatsApp and Instagram', 'Yes', 'Yes'],
            ['Sector workspace', '—', 'Yes'],
            ['Quotes for your approval', '—', 'Yes'],
            ['Website, domain and mailbox', '—', 'Yes'],
          ],
        },
        links: [{ label: 'Supported industries', path: '/industries' }],
      },
      {
        h: 'Are there any other costs?',
        p: [
          'Catalyst has no setup fee and no minimum term. Meta sets its own charges for some WhatsApp messages; they are separate from your plan, and we explain how they apply to your number before you start. On Ascend, payment-provider fees on your customers’ payments follow Paymob’s terms.',
          'We do not promise sales or offer a general refund guarantee. What we agree for your business is written down before we start, and our refund policy is published.',
        ],
        links: [
          { label: 'WhatsApp API and Meta charges explained', path: '/whatsapp-business-api' },
          { label: 'Refund policy', path: '/refund' },
        ],
      },
      {
        h: 'Is Layla cheaper than hiring someone to answer?',
        p: [
          `A full year of Catalyst costs OMR ${c.yearly}. It does not replace your team: Layla answers, qualifies and hands over, and you or your staff take the next step. The fair comparison is the time your team spends today repeating the same answers and collecting details from chats.`,
        ],
        links: [{ label: 'Compare the options in detail', path: '/compare' }],
      },
    ],
    faq: [
      {
        q: 'How much does a WhatsApp AI assistant cost for my business?',
        a: `Catalyst is OMR ${c.monthly} a month or OMR ${c.yearly} a year and covers Layla on WhatsApp, Instagram or both. No setup fee and no minimum term.`,
      },
      {
        q: 'Can I pay monthly and stop any time?',
        a: 'Yes. You buy one month or twelve, and nothing renews unless you pay. After a period ends you have three days before access stops.',
      },
      { q: 'How do I pay?', a: 'Online by card through Paymob, after signing in to your account.' },
      {
        q: 'Are Meta’s WhatsApp charges included?',
        a: 'Meta’s charges are separate from your plan and set by Meta. We explain how they apply to your number before you start.',
      },
      {
        q: 'I am not sure which plan fits. What should I do?',
        a: `Book the free audit: ${AUDIT_SLOT_MIN} minutes to review what happens to your customer inquiries today, with a recommendation and no commitment.`,
      },
    ],
  },
};
