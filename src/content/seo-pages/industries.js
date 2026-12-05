// /industries and /industries/:sector — vertical queries. Catalyst works for any
// business; Ascend's sector workspaces are the live packs in config/hasib-live-packs.js
// (vault Resources/Tech-Stack). Workspace features are described as built, never as a
// client's achieved result. Physical work status always comes from the team.
import { PRICES } from './shared.js';

const c = PRICES.catalyst;
const a = PRICES.ascend;

/** The sector pages, in hub order. `quote` is an approved testimonial key. */
export const SECTORS = ['real-estate', 'retail', 'automotive', 'air-conditioning', 'fitness'];

/** Every live Ascend workspace, for the hub's list (labels from src/lib/industries.js). */
const LIVE_WORKSPACES = {
  ar: [
    'العقارات',
    'التجزئة والتجارة الإلكترونية',
    'متاجر الإلكترونيات والهواتف',
    'عيادات الأسنان',
    'المقاولات',
    'ورش السيارات',
    'اللياقة والعافية',
    'الإعلام والإنتاج',
    'التكييف',
  ],
  en: [
    'Real estate',
    'Retail & e-commerce',
    'Electronics and phone stores',
    'Dental clinics',
    'Construction',
    'Car workshops',
    'Fitness & wellness',
    'Media & production',
    'Air conditioning',
  ],
};

const pricingSection = {
  ar: {
    h: 'كم يكلّف؟',
    p: [
      `كاتاليست (ليلى على واتساب وإنستغرام) ${c.monthly} ر.ع شهرياً أو ${c.yearly} ر.ع سنوياً، بدون رسوم إعداد. أسيند مع مساحة عمل القطاع ${a.monthly} ر.ع شهرياً أو ${a.yearly} ر.ع سنوياً.`,
    ],
    links: [{ label: 'تفاصيل الأسعار', path: '/pricing' }],
  },
  en: {
    h: 'How much does it cost?',
    p: [
      `Catalyst (Layla on WhatsApp and Instagram) is OMR ${c.monthly} a month or OMR ${c.yearly} a year, with no setup fee. Ascend with the sector workspace is OMR ${a.monthly} a month or OMR ${a.yearly} a year.`,
    ],
    links: [{ label: 'Pricing details', path: '/pricing' }],
  },
};

/** An illustrative exchange per sector: labelled as an example, never as a client's chat. */
const EXAMPLES = {
  'real-estate': {
    ar: [
      'العميل: السلام عليكم، الشقة في الخوير ما زالت متاحة؟',
      'ليلى: وعليكم السلام، نعم متاحة للإيجار حسب آخر تحديث من المكتب. هل تبحث عن إيجار أم شراء، وما الميزانية الشهرية التقريبية؟',
      'العميل: إيجار، حوالي 350 ريال.',
      'ليلى: تمام. متى تفضّل المعاينة؟ سأرسل طلبك للمكتب ليؤكد معك الموعد.',
    ],
    en: [
      'Customer: Hi, is the flat in Al Khuwair still available?',
      'Layla: Hi! Yes, it is available to rent as of the agency’s last update. Are you looking to rent or buy, and what is your rough monthly budget?',
      'Customer: Rent, about OMR 350.',
      'Layla: Great. When would you like a viewing? I will pass your request to the agency to confirm a time with you.',
    ],
  },
  retail: {
    ar: [
      'العميل: كم سعر العباية السوداء المطرزة؟ وهل يوجد مقاس 56؟',
      'ليلى: سعرها حسب الكتالوج المعتمد، ومقاس 56 متوفر. هل تريدينها جاهزة أم تفصيل حسب المقاس؟ وإلى أي منطقة التوصيل؟',
      'العميل: جاهزة، إلى صحار.',
      'ليلى: تم تسجيل طلبك، وسيتواصل معك المتجر لتأكيد الدفع والتوصيل.',
    ],
    en: [
      'Customer: How much is the black embroidered abaya, and do you have size 56?',
      'Layla: It is priced in our approved catalogue, and size 56 is in stock. Would you like it ready-made or made to measure, and where should we deliver?',
      'Customer: Ready-made, to Sohar.',
      'Layla: Your order details are recorded, and the shop will contact you to confirm payment and delivery.',
    ],
  },
  automotive: {
    ar: [
      'العميل: كم تكلفة تغيير الزيت لكامري 2019؟',
      'ليلى: تغيير الزيت له سعر ثابت في قائمة خدماتنا. هل تحتاج أي فحص آخر؟ وما اليوم المناسب لك؟',
      'العميل: صوت عند الفرامل، والخميس الصبح.',
      'ليلى: سجّلت السيارة والمشكلة والموعد المفضّل. الفرامل تحتاج فحصاً، وسيؤكد معك الفريق الموعد والتكلفة.',
    ],
    en: [
      'Customer: How much is an oil change for a 2019 Camry?',
      'Layla: An oil change has a fixed price on our service list. Do you need anything else checked, and which day suits you?',
      'Customer: There is a noise from the brakes. Thursday morning.',
      'Layla: I have recorded the car, the problem and your preferred time. Brakes need an inspection, so the team will confirm the time and the cost with you.',
    ],
  },
  'air-conditioning': {
    ar: [
      'العميل: المكيف ما يبرد، تقدرون تجون اليوم؟',
      'ليلى: سلامتك. كم وحدة لديك، وما نوعها (سبليت أو مركزي)؟ وفي أي منطقة؟',
      'العميل: وحدتين سبليت، في العامرات.',
      'ليلى: سجّلت طلب الصيانة مع التفاصيل. سيتواصل معك الفريق لتحديد موعد الفني حسب التوفّر.',
    ],
    en: [
      'Customer: My AC is not cooling. Can you come today?',
      'Layla: Sorry to hear that. How many units do you have, and what type (split or central)? Which area are you in?',
      'Customer: Two split units, in Al Amerat.',
      'Layla: Your service request is recorded with the details. The team will contact you to book a technician based on availability.',
    ],
  },
  fitness: {
    ar: [
      'العميل: كم الاشتراك الشهري؟ وهل فيه حصص للسيدات؟',
      'ليلى: لدينا باقات شهرية وسنوية بالأسعار المعتمدة، وحصص للسيدات في أوقات محددة. ما هدفك، وما الوقت الذي يناسبك؟',
      'العميل: نزول وزن، المساء.',
      'ليلى: هذه حصص المساء المتاحة. سأرسل بياناتك للفريق ليكمل معك التسجيل.',
    ],
    en: [
      'Customer: How much is a monthly membership? Are there ladies’ classes?',
      'Layla: We have monthly and yearly plans at our approved prices, and ladies’ classes at set times. What is your goal, and what time suits you?',
      'Customer: Weight loss, evenings.',
      'Layla: Here are the evening classes available. I will pass your details to the team to complete your sign-up.',
    ],
  },
};

const exampleSection = (slug, lang) => ({
  h: lang === 'ar' ? 'كيف تبدو المحادثة؟ (مثال توضيحي)' : 'What does a conversation look like? (illustrative example)',
  p: [
    ...EXAMPLES[slug][lang],
    lang === 'ar'
      ? 'مثال مكتوب للتوضيح، وليس محادثة عميل حقيقي. ليلى ترد فقط من المعلومات التي يعتمدها النشاط.'
      : 'Written for illustration, not a real customer’s chat. Layla answers only from the facts the business approves.',
  ],
});

const sector = ({ slug, quote, ar, en }) => ({
  path: `/industries/${slug}`,
  updatedIso: '2026-12-05',
  schema: 'service',
  quote,
  parent: '/industries',
  related: [
    '/industries',
    '/whatsapp-ai-assistant',
    '/pricing',
    ...SECTORS.filter(s => s !== slug).map(s => `/industries/${s}`),
  ],
  ar: { ...ar, sections: [ar.sections[0], exampleSection(slug, 'ar'), ...ar.sections.slice(1), pricingSection.ar] },
  en: { ...en, sections: [en.sections[0], exampleSection(slug, 'en'), ...en.sections.slice(1), pricingSection.en] },
});

export const SECTOR_PAGES = {
  'real-estate': sector({
    slug: 'real-estate',
    quote: 'mawa',
    ar: {
      crumb: 'العقارات',
      seoTitle: 'رد آلي على واتساب لمكاتب العقارات في عُمان | BznsFlow',
      description: `ليلى ترد على استفسارات العقارات في واتساب وإنستغرام وتسأل عن الميزانية والمنطقة والبيع أو الإيجار قبل أن تتصل. من ${c.monthly} ر.ع شهرياً.`,
      h1: 'رد ذكي على استفسارات العقارات، والميزانية معروفة قبل أن تتصل',
      updated: 'آخر تحديث: ٥ ديسمبر ٢٠٢٦',
      lead: 'مكاتب العقارات تتلقى استفسارات كثيرة عن عقار واحد، وأغلب الوقت يضيع في أسئلة متكررة: هل ما زال متاحاً؟ كم السعر؟ أين يقع؟ ليلى ترد على هذه الأسئلة من معلومات عقاراتك المعتمدة، وتسأل العميل عن الميزانية والمنطقة وهل يريد الشراء أو الإيجار ومتى، ثم تسلّمك المحادثة جاهزة.',
      facts: [
        'أسئلة تأهيل مثل: الميزانية، والمنطقة، والشراء أو الإيجار، والموعد المناسب',
        'إجابات من قائمة عقاراتك وأسعارك المعتمدة',
        'المحادثة وبيانات العميل في لوحة واحدة',
      ],
      sections: [
        {
          h: 'ماذا يتغيّر في يومك؟',
          p: [
            'بدل أن تبدأ كل مكالمة بسؤال العميل عن ميزانيته، تجد الإجابة في المحادثة قبل أن تتصل. وتستطيع استلام أي محادثة إن أردت الرد بنفسك. ليلى لا تحدّد أسعاراً أو خصومات لم تعتمدها، ولا تؤكد معاينات نيابة عنك.',
          ],
        },
        {
          h: 'ماذا يضيف أسيند لمكاتب العقارات؟',
          p: [
            'أسيند يضيف مساحة عمل للعقارات: تبويب للصفقات يتتبع كل عميل من الاستفسار حتى الإغلاق، وسجل العملاء، ورسائل واتساب الجماعية بقوالب معتمدة، ومؤشرات لأداء الاستفسارات. وتجهّز أديبة عروضاً تعتمدها أنت قبل إرسالها.',
          ],
          links: [{ label: 'كيف تعمل ليلى على واتساب', path: '/whatsapp-ai-assistant' }],
        },
      ],
      faq: [
        {
          q: 'هل تستطيع ليلى الرد على أسئلة عن عقار معيّن؟',
          a: 'نعم، من المعلومات التي تضيفها عن عقاراتك وأسعارها. ما ليس في معلوماتك تحيله إليك.',
        },
        {
          q: 'هل تحجز ليلى المعاينات؟',
          a: 'تجمع من العميل الموعد المناسب له وتسلّمك المحادثة، والتأكيد يبقى لك أو لفريقك.',
        },
      ],
    },
    en: {
      crumb: 'Real estate',
      seoTitle: 'WhatsApp AI assistant for real estate agencies in Oman',
      description: `Layla answers property inquiries on WhatsApp and Instagram and asks about budget, area and buy or rent before you call. From OMR ${c.monthly} a month.`,
      h1: 'AI replies for property inquiries, with the budget known before you call',
      updated: 'Updated 5 December 2026',
      lead: 'Real estate agencies get many inquiries about the same listing, and most of the time goes on repeated questions: is it still available, what is the price, where is it? Layla answers them from your approved listing facts, asks the customer about budget, area, buying or renting and timing, then hands you the conversation ready to act on.',
      facts: [
        'Qualifying questions such as budget, area, buy or rent, and timing',
        'Answers from your approved listings and prices',
        'Conversation and customer details in one dashboard',
      ],
      sections: [
        {
          h: 'What changes in your day?',
          p: [
            'Instead of opening every call by asking for the budget, you find it in the conversation before you dial. You can take over any chat if you want to reply yourself. Layla does not set prices or discounts you have not approved, and she does not confirm viewings on your behalf.',
          ],
        },
        {
          h: 'What does Ascend add for agencies?',
          p: [
            'Ascend adds a real estate workspace: a Deals tab that follows each customer from inquiry to close, a customer record, WhatsApp broadcasts using approved templates, and inquiry insights. Adiba prepares offers that you approve before they are sent.',
          ],
          links: [{ label: 'How Layla works on WhatsApp', path: '/whatsapp-ai-assistant' }],
        },
      ],
      faq: [
        {
          q: 'Can Layla answer questions about a specific property?',
          a: 'Yes, from the facts you add about your listings and prices. Anything not in your facts she passes to you.',
        },
        {
          q: 'Does Layla book viewings?',
          a: 'She collects the time that suits the customer and hands you the conversation; confirming stays with you or your team.',
        },
      ],
    },
  }),
  retail: sector({
    slug: 'retail',
    quote: 'readingjeel',
    ar: {
      crumb: 'المتاجر والتجارة الإلكترونية',
      seoTitle: 'رد آلي على واتساب وإنستغرام للمتاجر والبوتيكات | BznsFlow',
      description:
        'ليلى ترد على أسئلة السعر والمقاس والتوفّر في واتساب وإنستغرام، وتجمع تفاصيل الطلب لمتجرك. للمتاجر والعبايات والتجارة الإلكترونية في عُمان.',
      h1: 'رد آلي لمتجرك: السعر والمقاس والتوفّر، ثم تفاصيل الطلب',
      updated: 'آخر تحديث: ٥ ديسمبر ٢٠٢٦',
      lead: 'في المتاجر والبوتيكات، أكثر الرسائل تكراراً: كم السعر؟ هل المقاس متوفر؟ كم التوصيل؟ ليلى ترد من كتالوج منتجاتك وأسعارك المعتمدة، وتسأل عن المنتج والمقاس واللون والمنطقة، ثم تسلّمك المحادثة وتفاصيل الطلب.',
      facts: [
        'إجابات من كتالوج منتجاتك وأسعارك',
        'أسئلة عن المنتج والمقاس واللون والمنطقة',
        'تعمل على واتساب وإنستغرام معاً',
      ],
      sections: [
        {
          h: 'ماذا يضيف أسيند للمتاجر؟',
          p: [
            'مساحة عمل للتجزئة تتابع الطلبات والمخزون والمقاسات، مع حقول للتفصيل حسب المقاس لمتاجر العبايات، وتنبيهات المخزون المنخفض، وسجل المدفوعات المسجّلة. ويشمل أسيند موقعاً لمتجرك وربط بوابة Paymob لاستقبال مدفوعات عملائك.',
          ],
          links: [{ label: 'رد تلقائي على رسائل إنستغرام', path: '/instagram-ai-assistant' }],
        },
        {
          h: 'هل تؤكد ليلى الطلب؟',
          p: [
            'ليلى تجمع تفاصيل الطلب من العميل وتسلّمها لك، والتأكيد والتوصيل يبقيان لك ولفريقك. لا تعد بتوفّر أو سعر غير موجود في معلوماتك المعتمدة.',
          ],
        },
      ],
      faq: [
        {
          q: 'هل تعرف ليلى أسعار منتجاتي؟',
          a: 'نعم، من الكتالوج والأسعار التي تعتمدها. إن تغيّر سعر، تحدّثه في لوحتك فتستخدمه ليلى مباشرة بعد النشر.',
        },
        {
          q: 'هل تعمل مع متجر إلكتروني؟',
          a: 'نعم، ليلى ترد على استفسارات واتساب وإنستغرام لأي متجر، إلكترونياً كان أو بمحل.',
        },
      ],
    },
    en: {
      crumb: 'Retail & e-commerce',
      seoTitle: 'WhatsApp & Instagram AI replies for shops and boutiques',
      description:
        'Layla answers price, size and stock questions on WhatsApp and Instagram and collects order details. For shops, abaya boutiques and online stores in Oman.',
      h1: 'AI replies for your store: price, size and stock, then the order details',
      updated: 'Updated 5 December 2026',
      lead: 'In shops and boutiques, the most repeated messages are: how much is it, is my size available, how much is delivery? Layla answers from your approved catalogue and prices, asks about the product, size, colour and area, then hands you the conversation and order details.',
      facts: [
        'Answers from your catalogue and prices',
        'Questions about product, size, colour and area',
        'Works on WhatsApp and Instagram together',
      ],
      sections: [
        {
          h: 'What does Ascend add for retail?',
          p: [
            'A retail workspace for orders, stock and sizes, with made-to-measure fields for abaya boutiques, low-stock alerts and recorded payments. Ascend also includes a website for your store and a Paymob gateway so your customers can pay you.',
          ],
          links: [{ label: 'AI replies for Instagram DMs', path: '/instagram-ai-assistant' }],
        },
        {
          h: 'Does Layla confirm orders?',
          p: [
            'Layla collects the order details from the customer and hands them to you; confirming and delivering stay with you and your team. She does not promise stock or prices that are not in your approved facts.',
          ],
        },
      ],
      faq: [
        {
          q: 'Does Layla know my prices?',
          a: 'Yes, from the catalogue and prices you approve. When a price changes, you update it in your dashboard and Layla uses it as soon as you publish.',
        },
        {
          q: 'Does it work for an online store?',
          a: 'Yes. Layla answers WhatsApp and Instagram inquiries for any store, online or with a shop.',
        },
      ],
    },
  }),
  automotive: sector({
    slug: 'automotive',
    ar: {
      crumb: 'ورش السيارات',
      seoTitle: 'رد آلي على واتساب لورش ومراكز صيانة السيارات | BznsFlow',
      description:
        'ليلى ترد على استفسارات الصيانة والأسعار في واتساب، وتجمع نوع السيارة والمشكلة والموعد المناسب قبل أن تتصل. لورش السيارات في عُمان والخليج.',
      h1: 'رد ذكي لورشة السيارات: نوع السيارة والمشكلة قبل أن تتصل',
      updated: 'آخر تحديث: ٥ ديسمبر ٢٠٢٦',
      lead: 'أصحاب السيارات يسألون الورشة على واتساب: كم تكلفة الصيانة؟ متى أستطيع الحضور؟ هل السيارة جاهزة؟ ليلى ترد من أسعار خدماتك المعتمدة، وتجمع نوع السيارة وموديلها والمشكلة والموعد المناسب، ثم تسلّم المحادثة لفريقك.',
      facts: [
        'تجمع نوع السيارة والموديل والمشكلة والموعد',
        'ترد من قائمة خدماتك وأسعارك المعتمدة',
        'حالة السيارة الفعلية تأتي من تحديث فريقك فقط',
      ],
      sections: [
        {
          h: 'هل تخبر ليلى العميل أن سيارته جاهزة؟',
          p: [
            'لا تخمّن ليلى حالة العمل. التشخيص وجاهزية السيارة يأتيان من تحديث يسجّله فريقك، وليلى تنقل ما سجّله. بهذا لا يحصل العميل على وعد لم يقرّره الفني.',
          ],
        },
        {
          h: 'ماذا يضيف أسيند للورش؟',
          p: [
            'مساحة عمل للورشة تتابع أعمال كل سيارة من الاستفسار حتى التسليم، وتظهر الأعمال المتوقفة، وتسجّل المدفوعات. وتجهّز أديبة تقديرات الأسعار لتعتمدها قبل إرسالها للعميل.',
          ],
          links: [{ label: 'كيف تعمل ليلى على واتساب', path: '/whatsapp-ai-assistant' }],
        },
      ],
      faq: [
        {
          q: 'هل تعطي ليلى سعر الإصلاح؟',
          a: 'تعطي الأسعار الثابتة التي اعتمدتها، مثل تغيير الزيت. الإصلاحات التي تحتاج فحصاً تحيلها لفريقك أو تجهّز لها أديبة تقديراً تعتمده.',
        },
        { q: 'هل تحجز ليلى موعداً في الورشة؟', a: 'تجمع الموعد المناسب للعميل وتسلّمه لفريقك ليؤكده.' },
      ],
    },
    en: {
      crumb: 'Car workshops',
      seoTitle: 'WhatsApp AI assistant for car workshops | BznsFlow',
      description:
        'Layla answers service and price inquiries on WhatsApp and collects the car, the problem and a good time before you call. For car workshops in Oman.',
      h1: 'AI replies for car workshops: the car and the problem before you call',
      updated: 'Updated 5 December 2026',
      lead: 'Car owners message the workshop on WhatsApp: how much is a service, when can I come in, is my car ready? Layla answers from your approved service prices, collects the make, model, problem and a suitable time, then hands the conversation to your team.',
      facts: [
        'Collects make, model, problem and timing',
        'Answers from your approved services and prices',
        'A car’s actual status only comes from your team’s update',
      ],
      sections: [
        {
          h: 'Does Layla tell customers their car is ready?',
          p: [
            'Layla does not guess work status. Diagnosis and readiness come from an update your team records, and Layla passes on what they recorded. That way no customer gets a promise the technician did not make.',
          ],
        },
        {
          h: 'What does Ascend add for workshops?',
          p: [
            'A workshop workspace that follows each car from inquiry to handover, shows stalled jobs and records payments. Adiba prepares estimates for you to approve before they go to the customer.',
          ],
          links: [{ label: 'How Layla works on WhatsApp', path: '/whatsapp-ai-assistant' }],
        },
      ],
      faq: [
        {
          q: 'Does Layla quote repair prices?',
          a: 'She gives the fixed prices you approved, such as an oil change. Repairs that need inspection go to your team, or Adiba prepares an estimate for you to approve.',
        },
        {
          q: 'Does Layla book workshop appointments?',
          a: 'She collects the time that suits the customer and passes it to your team to confirm.',
        },
      ],
    },
  }),
  'air-conditioning': sector({
    slug: 'air-conditioning',
    ar: {
      crumb: 'التكييف',
      seoTitle: 'رد آلي على واتساب لشركات صيانة وتركيب المكيفات | BznsFlow',
      description:
        'ليلى ترد على طلبات صيانة وتركيب المكيفات في واتساب، وتجمع نوع الوحدة والمشكلة والموقع والموعد. لشركات التكييف في عُمان والخليج.',
      h1: 'رد ذكي لشركات التكييف: كل طلب صيانة مكتمل التفاصيل',
      updated: 'آخر تحديث: ٥ ديسمبر ٢٠٢٦',
      lead: 'في الصيف تزدحم رسائل الصيانة والتركيب، وكل طلب يحتاج نفس الأسئلة: نوع المكيف، والمشكلة، والموقع، والوقت المناسب. ليلى ترد من أسعار خدماتك المعتمدة وتجمع هذه التفاصيل، ثم تسلّم الطلب لفريقك كاملاً.',
      facts: [
        'تجمع نوع الوحدة وعددها والمشكلة والموقع والموعد',
        'ترد من أسعار الخدمات وعقود الصيانة التي تعتمدها',
        'تسلّم كل طلب لفريقك مع المحادثة',
      ],
      sections: [
        {
          h: 'ماذا يضيف أسيند لشركات التكييف؟',
          p: [
            'مساحة عمل للتكييف فيها جدول الأعمال، والطلبات، وعقود الصيانة السنوية، والوحدات عند كل عميل، والمتابعات. يسجّل حاسب الوقائع تلقائياً، ويجهّز القرارات كمسودات لتعتمدها، وتجهّز أديبة تقديرات الأسعار لموافقتك.',
          ],
          links: [{ label: 'كيف تعمل ليلى على واتساب', path: '/whatsapp-ai-assistant' }],
        },
        {
          h: 'هل تحدّد ليلى موعد الفني؟',
          p: [
            'تجمع الوقت المناسب للعميل، والجدولة الفعلية يقرّرها فريقك حسب توفّر الفنيين. حالة الطلب تأتي من تحديث الفريق.',
          ],
        },
      ],
      faq: [
        {
          q: 'هل تعرف ليلى أسعار التركيب والصيانة؟',
          a: 'نعم، من الأسعار التي تعتمدها. الأعمال التي تحتاج معاينة تحيلها لفريقك.',
        },
        { q: 'هل تدعم عقود الصيانة السنوية؟', a: 'في أسيند، نعم: مساحة العمل تتابع عقود الصيانة والوحدات لكل عميل.' },
      ],
    },
    en: {
      crumb: 'Air conditioning',
      seoTitle: 'WhatsApp AI assistant for AC service companies | BznsFlow',
      description:
        'Layla answers AC repair and installation requests on WhatsApp and collects the unit, problem, location and timing. For AC companies in Oman and the GCC.',
      h1: 'AI replies for AC companies: every service request with full details',
      updated: 'Updated 5 December 2026',
      lead: 'In summer, repair and installation messages pile up, and each needs the same questions: which unit, what is wrong, where, and when suits. Layla answers from your approved service prices and collects those details, then hands each request to your team complete.',
      facts: [
        'Collects unit type and count, problem, location and timing',
        'Answers from the service prices and maintenance contracts you approve',
        'Hands every request to your team with the conversation',
      ],
      sections: [
        {
          h: 'What does Ascend add for AC companies?',
          p: [
            'An air-conditioning workspace with a schedule, jobs, annual maintenance contracts, the units at each customer and follow-ups. Hasib records facts automatically and prepares decisions as drafts for you to approve, and Adiba prepares estimates for your approval.',
          ],
          links: [{ label: 'How Layla works on WhatsApp', path: '/whatsapp-ai-assistant' }],
        },
        {
          h: 'Does Layla schedule the technician?',
          p: [
            'She collects the time that suits the customer; your team decides the actual schedule based on technician availability. Job status comes from your team’s update.',
          ],
        },
      ],
      faq: [
        {
          q: 'Does Layla know installation and service prices?',
          a: 'Yes, from the prices you approve. Work that needs a site visit goes to your team.',
        },
        {
          q: 'Does it support annual maintenance contracts?',
          a: 'On Ascend, yes: the workspace tracks maintenance contracts and units for each customer.',
        },
      ],
    },
  }),
  fitness: sector({
    slug: 'fitness',
    ar: {
      crumb: 'الصالات الرياضية',
      seoTitle: 'رد آلي على واتساب للصالات الرياضية والأندية | BznsFlow',
      description:
        'ليلى ترد على أسئلة الاشتراكات والأسعار والحصص في واتساب وإنستغرام، وتجمع هدف العميل والوقت المناسب. للصالات الرياضية في عُمان والخليج.',
      h1: 'رد ذكي للصالات الرياضية: الاشتراكات والحصص دون تكرار',
      updated: 'آخر تحديث: ٥ ديسمبر ٢٠٢٦',
      lead: 'أكثر ما يسأله المهتمون بالصالة: كم الاشتراك؟ ما أوقات الحصص؟ هل يوجد تدريب شخصي؟ ليلى ترد من باقاتك وأسعارك وجدولك المعتمد، وتسأل عن هدف العميل والوقت المناسب له، ثم تسلّمك المحادثة.',
      facts: ['إجابات عن الباقات والأسعار وأوقات الحصص', 'أسئلة عن الهدف والوقت المناسب', 'تعمل على واتساب وإنستغرام'],
      sections: [
        {
          h: 'ماذا يضيف أسيند للصالات الرياضية؟',
          p: [
            'مساحة عمل للعضويات فيها الأعضاء، والحصص، والباقات، والمتابعات. يسجّل فريقك الوقائع، مثل الدفع والحضور والتجميد، ويكمل حاسب الباقي: الدفع يفعّل العضوية، وكل حضور يخصم حصة، والمكان الذي يتحرّر في حصة ممتلئة ينتقل لأول شخص في قائمة الانتظار. رسائل المتابعة تُجهّز كمسودات يعتمدها المدير.',
          ],
          links: [{ label: 'رد تلقائي على رسائل إنستغرام', path: '/instagram-ai-assistant' }],
        },
      ],
      faq: [
        {
          q: 'هل تسجّل ليلى الأعضاء الجدد؟',
          a: 'تجمع اهتمام العميل وبياناته وتسلّمها لفريقك. التسجيل والدفع يتمّان عندك.',
        },
        {
          q: 'هل ترسل ليلى تذكيرات للأعضاء؟',
          a: 'في أسيند تُجهّز رسائل المتابعة كمسودات يعتمدها المدير، ولا تُرسل تلقائياً.',
        },
      ],
    },
    en: {
      crumb: 'Gyms & fitness',
      seoTitle: 'WhatsApp AI assistant for gyms and fitness clubs | BznsFlow',
      description:
        'Layla answers membership, price and class questions on WhatsApp and Instagram and collects the customer’s goal and preferred time. For gyms in Oman and the GCC.',
      h1: 'AI replies for gyms: memberships and classes without repeating yourself',
      updated: 'Updated 5 December 2026',
      lead: 'What people ask a gym most: how much is membership, when are the classes, is there personal training? Layla answers from your approved plans, prices and timetable, asks about the customer’s goal and preferred time, then hands you the conversation.',
      facts: [
        'Answers about plans, prices and class times',
        'Asks about goals and preferred times',
        'Works on WhatsApp and Instagram',
      ],
      sections: [
        {
          h: 'What does Ascend add for gyms?',
          p: [
            'A memberships workspace with members, classes, plans and follow-ups. Your staff record facts such as payment, check-in and freezes, and Hasib does the rest: payment activates the membership, each check-in uses one credit, and a place freed in a full class goes to the first person on the waitlist. Follow-up messages are prepared as drafts a manager approves.',
          ],
          links: [{ label: 'AI replies for Instagram DMs', path: '/instagram-ai-assistant' }],
        },
      ],
      faq: [
        {
          q: 'Does Layla sign up new members?',
          a: 'She collects the customer’s interest and details and hands them to your team. Sign-up and payment happen with you.',
        },
        {
          q: 'Does Layla send reminders to members?',
          a: 'On Ascend, follow-up messages are prepared as drafts a manager approves; they are not sent automatically.',
        },
      ],
    },
  }),
};

/** The hub page. */
export const INDUSTRIES_HUB = {
  path: '/industries',
  updatedIso: '2026-12-05',
  schema: 'collection',
  children: SECTORS.map(slug => `/industries/${slug}`),
  related: ['/whatsapp-ai-assistant', '/pricing', '/customers'],
  ar: {
    crumb: 'القطاعات',
    seoTitle: 'رد آلي على واتساب حسب القطاع: عقارات ومتاجر وورش | BznsFlow',
    description:
      'كاتاليست يناسب كل نشاط تصله استفسارات على واتساب وإنستغرام. أسيند يضيف مساحة عمل جاهزة لتسعة قطاعات منها العقارات والمتاجر والتكييف.',
    h1: 'ليلى لكل قطاع، ومساحة عمل جاهزة لتسعة قطاعات',
    updated: 'آخر تحديث: ٥ ديسمبر ٢٠٢٦',
    lead:
      'كاتاليست عام: يناسب أي نشاط تصله استفسارات على واتساب أو إنستغرام، وتضبط ليلى على معلوماتك وأسئلتك. أما أسيند فيضيف مساحة عمل مبنية لقطاعك، تتابع ما بعد الاستفسار. المساحات الجاهزة اليوم: ' +
      LIVE_WORKSPACES.ar.join('، ') +
      '.',
    sections: [
      {
        h: 'هل قطاعي غير موجود؟',
        p: [
          'كاتاليست يعمل لقطاعك على أي حال. إن كنت تريد مساحة عمل أسيند لقطاع غير مدرج، أخبرنا على واتساب وسننصحك بما يناسبك.',
        ],
        links: [
          { label: 'كيف تعمل ليلى على واتساب', path: '/whatsapp-ai-assistant' },
          { label: 'الأسعار', path: '/pricing' },
        ],
      },
    ],
    faq: [
      {
        q: 'هل كاتاليست مخصّص لقطاع معيّن؟',
        a: 'لا. كاتاليست عام لكل الأنشطة، وتضبطه على معلومات نشاطك وأسئلة التأهيل الخاصة بك.',
      },
      { q: 'ما القطاعات التي لها مساحة عمل في أسيند؟', a: LIVE_WORKSPACES.ar.join('، ') + '.' },
    ],
  },
  en: {
    crumb: 'Industries',
    seoTitle: 'WhatsApp AI assistant by industry: property, retail & more',
    description:
      'Catalyst fits any business that gets inquiries on WhatsApp and Instagram. Ascend adds a ready workspace for nine sectors, including real estate, retail and AC.',
    h1: 'Layla for every sector, and ready workspaces for nine',
    updated: 'Updated 5 December 2026',
    lead:
      'Catalyst is general: it suits any business that gets inquiries on WhatsApp or Instagram, with Layla set up on your facts and questions. Ascend adds a workspace built for your sector that follows the work after the inquiry. Ready today: ' +
      LIVE_WORKSPACES.en.join(', ') +
      '.',
    sections: [
      {
        h: 'My sector is not listed. What now?',
        p: [
          'Catalyst works for your sector anyway. If you want an Ascend workspace for a sector that is not listed, message us on WhatsApp and we will advise.',
        ],
        links: [
          { label: 'How Layla works on WhatsApp', path: '/whatsapp-ai-assistant' },
          { label: 'Pricing', path: '/pricing' },
        ],
      },
    ],
    faq: [
      {
        q: 'Is Catalyst built for one sector?',
        a: 'No. Catalyst is general for every business, set up on your business facts and qualifying questions.',
      },
      { q: 'Which sectors have an Ascend workspace?', a: LIVE_WORKSPACES.en.join(', ') + '.' },
    ],
  },
};
