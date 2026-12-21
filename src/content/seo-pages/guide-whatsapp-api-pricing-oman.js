// /guides/whatsapp-api-pricing-oman (2026-12-21). Demand: backlog topic "اسعار رسائل واتساب"
// (autocomplete, gl=om, 2026-12-06); Search Console shows "كم سعرها", "how much", "is it chargeable?"
// follow-ups on the WhatsApp pages. Facts checked on 2026-12-21:
// - Rates: Meta's USD list rate card, "Cost per message in USD on the WhatsApp Business Platform,
//   effective October 1, 2026", linked from developers.facebook.com/documentation/business-messaging/
//   whatsapp/pricing. Oman row: marketing 0.0341, utility 0.0247, authentication 0.0247,
//   authentication-international 0.06, service 0.0247. Meta publishes cards in 16 currencies; none in OMR.
// - Same page: per-message pricing since 2025-07-01; Oman moved out of "Rest of Middle East" on
//   2026-10-01 (utility and authentication increased; authentication-international added); 1,000 free
//   service messages per number per month from 2026-10-01; utility replies in an open customer service
//   window are free; the free entry point window lasts up to 7 days; customers never pay.
// - Baisa figures use the fixed peg, 1 USD = 0.3845 OMR, and are labelled approximate.
// Meta's charges are separate from a BznsFlow plan (pricing.js says the same). No BznsFlow price is quoted.

const RATE_CARD = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing';

export default {
  path: '/guides/whatsapp-api-pricing-oman',
  updatedIso: '2026-12-21',
  schema: 'article',
  related: [
    '/whatsapp-business-api',
    '/guides/whatsapp-message-templates',
    '/guides/click-to-whatsapp-ads',
    '/pricing',
  ],
  ar: {
    crumb: 'أسعار واتساب API في عُمان',
    seoTitle: 'أسعار رسائل واتساب API في عُمان: كم تكلّف الرسالة؟',
    description:
      'كم تكلّف رسائل واتساب API في عُمان: أسعار Meta لكل رسالة تسويقية وخدمية وتحقق ورد على العملاء، وما هو مجاني، وأمثلة لحساب التكلفة الشهرية.',
    h1: 'أسعار رسائل واتساب API في عُمان',
    updated: 'آخر تحديث: ٢١ ديسمبر ٢٠٢٦',
    lead: 'تحتسب Meta رسوم واتساب API لكل رسالة تُسلَّم، حسب نوع الرسالة ورمز الدولة للرقم الذي تُرسل إليه. للأرقام العُمانية (+968) يبلغ سعر الرسالة التسويقية 0.0341 دولار (نحو 13 بيسة)، والخدمية والتحقق وردود خدمة العملاء 0.0247 دولار (نحو 9.5 بيسة)، بحسب جدول Meta الساري منذ 1 أكتوبر 2026. رسائل العملاء إليك مجانية دائماً، وأول 1,000 رد خدمة شهرياً لكل رقم مجانية.',
    facts: [
      'السعر لكل رسالة تُسلَّم، وليس لكل محادثة، منذ يوليو 2025',
      'السعر يتبع رمز دولة المستلم: رسالة إلى رقم سعودي تُحتسب بسعر السعودية',
      'أصبحت عُمان سوقاً مستقلاً في جدول Meta منذ 1 أكتوبر 2026',
      'أول 1,000 رسالة خدمة شهرياً لكل رقم مجانية',
      'لا تنشر Meta جدول أسعار بالريال العُماني',
    ],
    sections: [
      {
        h: 'كم سعر رسالة واتساب API في عُمان؟',
        table: {
          head: ['نوع الرسالة', 'تُستخدم في', 'بالدولار لكل رسالة', 'بالبيسة تقريباً'],
          rows: [
            ['تسويقية (Marketing)', 'العروض والتخفيضات والرسائل الجماعية', '0.0341', '13'],
            ['خدمية (Utility)', 'تأكيد الطلب، تذكير الموعد، الفاتورة', '0.0247', '9.5'],
            ['تحقق (Authentication)', 'رموز الدخول لمرة واحدة', '0.0247', '9.5'],
            ['تحقق دولي (Authentication-International)', 'رموز التحقق التي ترسلها شركة من خارج عُمان', '0.06', '23'],
            ['خدمة (Service)', 'ردودك على العميل خلال 24 ساعة من رسالته', '0.0247 بعد أول 1,000 شهرياً', '9.5'],
          ],
        },
        p2: [
          'الأسعار من جدول Meta بالدولار الأمريكي، الساري منذ 1 أكتوبر 2026، وراجعناها في 21 ديسمبر 2026. أرقام البيسة تقريبية على السعر الثابت: الدولار الواحد = 0.3845 ريال عُماني. تتغير أسعار Meta من وقت لآخر، فراجع الجدول قبل أي ميزانية.',
        ],
        links: [{ label: 'صفحة أسعار واتساب من Meta وجداولها', href: RATE_CARD }],
      },
      {
        h: 'ما الرسائل المجانية في واتساب API؟',
        list: [
          'كل رسالة يرسلها العميل إليك، فالعميل لا يدفع شيئاً.',
          'أول 1,000 رسالة خدمة شهرياً لكل رقم، ولا ينتقل الرصيد غير المستخدم إلى الشهر التالي.',
          'الرسائل الخدمية (Utility) التي ترسلها رداً على العميل خلال نافذة الـ24 ساعة.',
          'كل رسائلك لعميل راسلك من إعلان النقر إلى واتساب، خلال نافذة دخول مجانية تصل إلى 7 أيام.',
        ],
        links: [
          { label: 'نافذة الـ7 أيام بعد إعلانات واتساب', path: '/guides/click-to-whatsapp-ads' },
          { label: 'نافذة الـ24 ساعة', path: '/whatsapp-business-api' },
        ],
      },
      {
        h: 'ما الذي تغيّر لعُمان في 1 أكتوبر 2026؟',
        p: [
          'كانت عُمان ضمن مجموعة "باقي الشرق الأوسط" في جدول Meta، وأصبحت منذ 1 أكتوبر 2026 سوقاً مستقلاً بأسعارها الخاصة. ارتفع سعر الرسائل الخدمية ورسائل التحقق، وأُضيف سعر "تحقق دولي" للشركات التي ترسل رموز التحقق إلى أرقام عُمانية من خارج عُمان.',
          'وفي التاريخ نفسه بدأت Meta تحتسب رسائل الخدمة بعد أول 1,000 رسالة شهرياً لكل رقم، بعد أن كانت مجانية.',
        ],
      },
      {
        h: 'مثال توضيحي: كم قد تكلّف رسائل شهر؟',
        list: [
          'متجر يرسل عرضاً واحداً إلى 1,000 عميل عُماني: 1,000 × 0.0341 = 34.10 دولاراً.',
          'عيادة ترسل 500 تذكير بالمواعيد خارج نافذة الـ24 ساعة: 500 × 0.0247 = 12.35 دولاراً.',
          'نشاط يرد على 800 استفسار خلال 24 ساعة من رسالة العميل: صفر، لأنها ضمن أول 1,000 رسالة خدمة.',
        ],
        p2: ['هذه أمثلة للتوضيح بأسعار جدول Meta الحالي، ولا تشمل رسوم أي مزوّد خدمة.'],
      },
      {
        h: 'من يدفع لـMeta، وكيف؟',
        p: [
          'تدفع رسوم Meta مباشرة لـMeta بوسيلة الدفع التي تضيفها في حساب واتساب للأعمال. وهي منفصلة عن اشتراكك مع أي مزوّد، ومنها BznsFlow. نوضّح لك كيف تنطبق على رقمك قبل البدء.',
        ],
        links: [
          { label: 'أسعار BznsFlow', path: '/pricing' },
          { label: 'قوالب الرسائل وأنواعها', path: '/guides/whatsapp-message-templates' },
        ],
      },
    ],
    faq: [
      {
        q: 'هل يدفع العميل مقابل مراسلتي على واتساب؟',
        a: 'لا. Meta لا تحتسب أي رسالة يرسلها العميل إلى نشاطك.',
      },
      {
        q: 'هل تطبيق واتساب للأعمال مجاني في عُمان؟',
        a: 'نعم. هذه الأسعار لمنصة واتساب للأعمال (واتساب API) فقط، أما التطبيق فمجاني.',
      },
      {
        q: 'بأي سعر تُحتسب رسالة من رقم عُماني إلى رقم سعودي؟',
        a: 'بسعر السعودية، لأن Meta تحتسب الرسالة حسب رمز دولة الرقم الذي تُرسل إليه.',
      },
      {
        q: 'هل أسعار Meta بالريال العُماني؟',
        a: 'لا. تنشر Meta جداولها بعدة عملات ليس بينها الريال العُماني، والأرقام هنا من جدولها بالدولار الأمريكي.',
      },
    ],
  },
  en: {
    crumb: 'WhatsApp API pricing in Oman',
    seoTitle: 'WhatsApp API pricing in Oman 2026: cost per message',
    description:
      'What WhatsApp Business API messages cost in Oman: Meta’s per-message rates for marketing, utility, authentication and service, what is free, with examples.',
    h1: 'WhatsApp API pricing in Oman',
    updated: 'Updated 21 December 2026',
    lead: 'Meta charges for the WhatsApp Business API per delivered message, by message type and by the country code of the number you send to. For Omani numbers (+968), a marketing message costs USD 0.0341 (about 13 baisa), and utility, authentication and customer service replies cost USD 0.0247 (about 9.5 baisa), on Meta’s rate card effective 1 October 2026. Messages customers send you are always free, and each number’s first 1,000 service replies a month are free.',
    facts: [
      'Priced per delivered message, not per conversation, since July 2025',
      'The rate follows the recipient’s country code: a message to a Saudi number is charged the Saudi rate',
      'Oman has been its own market on Meta’s rate card since 1 October 2026',
      'The first 1,000 service messages a month per number are free',
      'Meta publishes no rate card in Omani rials',
    ],
    sections: [
      {
        h: 'How much does a WhatsApp API message cost in Oman?',
        table: {
          head: ['Message type', 'Used for', 'USD per message', 'About, in baisa'],
          rows: [
            ['Marketing', 'Offers, promotions and broadcasts', '0.0341', '13'],
            ['Utility', 'Order confirmations, appointment reminders, invoices', '0.0247', '9.5'],
            ['Authentication', 'One-time login codes', '0.0247', '9.5'],
            ['Authentication-International', 'Login codes sent by a company outside Oman', '0.06', '23'],
            [
              'Service',
              'Your replies within 24 hours of the customer’s message',
              '0.0247 after the first 1,000 a month',
              '9.5',
            ],
          ],
        },
        p2: [
          'Rates are from Meta’s USD rate card effective 1 October 2026, checked on 21 December 2026. Baisa figures are approximate, at the fixed rate of 1 US dollar = 0.3845 Omani rials. Meta changes its rates from time to time, so check the card before you budget.',
        ],
        links: [{ label: 'Meta’s WhatsApp pricing page and rate cards', href: RATE_CARD }],
      },
      {
        h: 'Which WhatsApp API messages are free?',
        list: [
          'Every message a customer sends you: customers never pay.',
          'Each number’s first 1,000 service messages a month. Unused messages do not roll over.',
          'Utility messages you send in reply to a customer inside the 24-hour window.',
          'All your messages to a customer who wrote to you from a click-to-WhatsApp ad, during a free entry point window of up to 7 days.',
        ],
        links: [
          { label: 'The 7-day window after WhatsApp ads', path: '/guides/click-to-whatsapp-ads' },
          { label: 'The 24-hour window', path: '/whatsapp-business-api' },
        ],
      },
      {
        h: 'What changed for Oman on 1 October 2026?',
        p: [
          'Oman used to sit in Meta’s "Rest of Middle East" group. Since 1 October 2026 it has been its own market with its own rates. Utility and authentication rates went up, and an authentication-international rate was added for companies that send login codes to Omani numbers from outside Oman.',
          'On the same date Meta started charging for service messages after each number’s first 1,000 a month; before, they were free.',
        ],
      },
      {
        h: 'Illustrative example: what might a month of messages cost?',
        list: [
          'A shop sends one offer to 1,000 Omani customers: 1,000 × 0.0341 = USD 34.10.',
          'A clinic sends 500 appointment reminders outside the 24-hour window: 500 × 0.0247 = USD 12.35.',
          'A business answers 800 inquiries within 24 hours of each customer’s message: nothing, because they fall within the first 1,000 service messages.',
        ],
        p2: ['These are examples at Meta’s current rates. They leave out any provider’s fee.'],
      },
      {
        h: 'Who pays Meta, and how?',
        p: [
          'You pay Meta’s charges to Meta directly, with the payment method you add to your WhatsApp Business account. They are separate from your plan with any provider, BznsFlow included. We explain how they apply to your number before you start.',
        ],
        links: [
          { label: 'BznsFlow pricing', path: '/pricing' },
          { label: 'Message templates and their categories', path: '/guides/whatsapp-message-templates' },
        ],
      },
    ],
    faq: [
      {
        q: 'Do customers pay to message me on WhatsApp?',
        a: 'No. Meta does not charge for any message a customer sends to your business.',
      },
      {
        q: 'Is the WhatsApp Business app free in Oman?',
        a: 'Yes. These rates are for the WhatsApp Business Platform (the API) only; the app is free.',
      },
      {
        q: 'Which rate applies to a message from an Omani number to a Saudi number?',
        a: 'The Saudi rate, because Meta charges by the country code of the number the message goes to.',
      },
      {
        q: 'Are Meta’s rates in Omani rials?',
        a: 'No. Meta publishes rate cards in several currencies, none of them the Omani rial. The figures here come from its US dollar card.',
      },
    ],
  },
};
