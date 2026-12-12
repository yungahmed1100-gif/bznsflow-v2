// /whatsapp-ai-assistant — Catalyst's money page ("رد آلي واتساب", "شات بوت واتساب",
// "whatsapp chatbot oman"). Capability limits: vault Resources/Tech-Stack (WhatsApp row):
// free text only inside the 24-hour window, templates outside it.
import { PRICES, MYBIZBAY } from './shared.js';

const c = PRICES.catalyst;

export default {
  path: '/whatsapp-ai-assistant',
  updatedIso: '2026-12-05',
  schema: 'service',
  quote: 'bizbay',
  related: ['/pricing', '/whatsapp-business-api', '/instagram-ai-assistant', '/compare', '/customers'],
  ar: {
    crumb: 'رد آلي ذكي على واتساب',
    seoTitle: 'رد آلي ذكي على واتساب وإنستغرام في عُمان | BznsFlow',
    description: `ليلى ترد على استفسارات واتساب وإنستغرام بالعربية والإنجليزية من معلوماتك المعتمدة، وتؤهل العميل، وتسلّمك المحادثة. كاتاليست من ${c.monthly} ر.ع شهرياً.`,
    h1: 'رد آلي ذكي على واتساب وإنستغرام، يؤهّل العميل قبل أن تتصل',
    updated: 'آخر تحديث: ٥ ديسمبر ٢٠٢٦',
    lead: `ليلى مساعدة ذكاء اصطناعي ترد على رسائل عملائك في واتساب للأعمال. تجيب من معلومات نشاطك وأسعارك التي تعتمدها أنت، وتسأل أسئلة التأهيل التي تحددها، ثم تسلّمك المحادثة وسجل العميل لتتخذ الخطوة التالية. تعمل بالعربية والإنجليزية، ويمكنك استلام أي محادثة في أي وقت. الخدمة اسمها كاتاليست، وسعرها ${c.monthly} ر.ع شهرياً.`,
    facts: [
      'ترد بلغة العميل: العربية أو الإنجليزية',
      'تجيب فقط من المعلومات والأسعار التي تعتمدها',
      'تسأل أسئلة التأهيل التي تختارها، مثل الميزانية أو الموقع أو الموعد المناسب',
      'تضع المحادثة وبيانات العميل في لوحة واحدة',
      'تستطيع استلام أي محادثة من لوحتك متى شئت',
    ],
    sections: [
      {
        h: 'ما الفرق بين ليلى والرد الآلي العادي في واتساب للأعمال؟',
        p: [
          'تطبيق واتساب للأعمال يتيح رسالة ترحيب ورسالة غياب وردوداً سريعة جاهزة. هذه الردود ثابتة: نفس النص لكل عميل مهما كان سؤاله. ليلى تقرأ سؤال العميل وترد عليه من معلوماتك، فإن سأل عن السعر أجابت بسعرك المعتمد، وإن سأل عن خدمة لا تقدّمها قالت ذلك بوضوح.',
          'والأهم أنها لا تكتفي بالرد. تسأل الأسئلة التي تحتاجها قبل أن تتصل بالعميل، فتصلك المحادثة وفيها ما يريده العميل ومتى وكم يتوقع أن يدفع.',
        ],
        links: [{ label: 'مقارنة الرد الآلي والشات بوت وليلى', path: '/compare' }],
      },
      {
        h: 'كيف تبدأ ليلى بالرد على عملائك؟',
        list: [
          'تكتب معلومات نشاطك وخدماتك وأسعارك، أو نستخرجها معك من موقعك وملفاتك.',
          'تختار أسلوب ليلى وأسئلة التأهيل، وتجرّبها على مسودة قبل أن ترى عملاءك أي شيء.',
          'تربط رقم واتساب للأعمال عبر تسجيل Meta الرسمي، ثم تعتمد وتنشر فتبدأ ليلى بالرد.',
        ],
        p2: ['ما الذي تحتاجه لتبدأ: معلومات نشاطك، وخدماتك وأسعارك، وحساب واتساب للأعمال أو إنستغرام للربط.'],
      },
      {
        h: 'ماذا يحدث عندما يريد العميل التحدث مع شخص؟',
        p: [
          'تعطي ليلى العميل رقم فريقك وتبقي المحادثة مفتوحة. ومن لوحتك يمكنك استلام أي محادثة في أي لحظة والرد بنفسك، ثم إعادتها لليلى عندما تنتهي. أنت تبقى المسؤول عن القرارات: ليلى لا تعد بخصومات أو مواعيد أو أسعار لم تعتمدها.',
        ],
      },
      {
        h: 'هل ليلى مناسبة لنشاطي؟',
        p: [
          'كاتاليست عام لكل الأنشطة التي تصلها استفسارات على واتساب أو إنستغرام: العقارات، والمتاجر، وورش السيارات، وخدمات التكييف، والصالات الرياضية وغيرها. إن كنت تحتاج متابعة العمل بعد الاستفسار، فأسيند يضيف مساحة عمل لقطاعك.',
        ],
        links: [
          { label: 'العقارات', path: '/industries/real-estate' },
          { label: 'المتاجر', path: '/industries/retail' },
          { label: 'ورش السيارات', path: '/industries/automotive' },
          { label: 'التكييف', path: '/industries/air-conditioning' },
          { label: 'الصالات الرياضية', path: '/industries/fitness' },
          { label: 'كل القطاعات', path: '/industries' },
        ],
      },
      {
        h: 'ما النتيجة الفعلية عند عميل حقيقي؟',
        p: [
          `على مدى شهرين (من ${MYBIZBAY.windowIso[0]} إلى ${MYBIZBAY.windowIso[1]})، تلقّى متجر mybizbay.com في البحرين ${MYBIZBAY.inquiries} استفساراً على واتساب. رُدّ على ${MYBIZBAY.answered} منها، بمتوسط (وسيط) زمن رد ${MYBIZBAY.medianSeconds} ثانية، و${MYBIZBAY.within30sPercent}% خلال 30 ثانية، حسب سجلات Twilio. هذه نتيجة عميل واحد في فترة محددة، وليست وعداً لكل نشاط.`,
        ],
        links: [{ label: 'تجارب عملائنا', path: '/customers' }],
      },
    ],
    faq: [
      {
        q: 'هل ليلى مجرد شات بوت؟',
        a: 'لا. ليلى تجيب من المعلومات التي تعتمدها، وتسأل أسئلة التأهيل الخاصة بك، وتعطيك كل محادثة وسجل كل عميل. ويمكنك استلام أي محادثة.',
      },
      { q: 'هل تعمل بالعربية؟', a: 'نعم، العربية أولاً مع الإنجليزية. ترد بلغة العميل.' },
      {
        q: 'هل أحتاج إلى رقم جديد؟',
        a: 'تربط رقم واتساب للأعمال عبر تسجيل Meta الرسمي. نوضّح لك في التدقيق المجاني كيف سيُربط رقمك وما يتغيّر في استخدامك له.',
      },
      {
        q: 'هل تستطيع ليلى إرسال رسائل لعملاء لم يراسلوني مؤخراً؟',
        a: 'قواعد واتساب تسمح بالرد الحر خلال 24 ساعة من آخر رسالة للعميل فقط. بعدها يلزم قالب رسالة معتمد من Meta.',
      },
      { q: 'كم السعر؟', a: `كاتاليست ${c.monthly} ر.ع شهرياً أو ${c.yearly} ر.ع سنوياً، بدون رسوم إعداد ولا حد أدنى.` },
    ],
  },
  en: {
    crumb: 'WhatsApp AI assistant',
    seoTitle: 'WhatsApp & Instagram AI assistant, Oman | BznsFlow',
    description: `Layla answers WhatsApp and Instagram inquiries from the facts you approve, qualifies each customer and hands you the chat. From OMR ${c.monthly} a month.`,
    h1: 'A WhatsApp and Instagram AI assistant that qualifies customers before you call',
    updated: 'Updated 5 December 2026',
    lead: `Layla is an AI assistant that answers your customers on WhatsApp Business. She replies from the business facts and prices you approve, asks the qualifying questions you set, then hands you the conversation and customer record so you can take the next step. She works in Arabic and English, and you can take over any chat at any time. The service is called Catalyst and costs OMR ${c.monthly} a month.`,
    facts: [
      'Replies in the customer’s language: Arabic or English',
      'Answers only from the facts and prices you approve',
      'Asks the qualifying questions you choose, such as budget, location or timing',
      'Puts the conversation and customer details in one dashboard',
      'You can take over any conversation from your dashboard',
    ],
    sections: [
      {
        h: 'How is Layla different from WhatsApp Business auto-replies?',
        p: [
          'The WhatsApp Business app gives you a greeting message, an away message and saved quick replies. They are fixed: the same text for every customer, whatever they asked. Layla reads the question and answers it from your facts. Ask about price and she gives your approved price; ask about a service you do not offer and she says so plainly.',
          'More importantly, she does not stop at answering. She asks what you need to know before you call, so the conversation reaches you with what the customer wants, when, and roughly what they expect to pay.',
        ],
        links: [{ label: 'Auto-replies vs chatbots vs Layla', path: '/compare' }],
      },
      {
        h: 'How does Layla start answering my customers?',
        list: [
          'You write down your business facts, services and prices, or we pull them together from your website and files.',
          'You choose Layla’s style and qualifying questions, and test her on a draft before any customer sees anything.',
          'You connect your WhatsApp Business number through Meta’s official signup, approve and publish, and Layla starts replying.',
        ],
        p2: [
          'What you need to start: your business facts, your services and prices, and a WhatsApp Business or Instagram account to connect.',
        ],
      },
      {
        h: 'What happens when a customer wants a person?',
        p: [
          'Layla gives the customer your team’s contact and keeps the conversation open. From your dashboard you can take over any chat at any moment, reply yourself, then hand it back. You stay in charge of decisions: Layla does not promise discounts, appointments or prices you have not approved.',
        ],
      },
      {
        h: 'Is Layla a fit for my business?',
        p: [
          'Catalyst works for any business that gets inquiries on WhatsApp or Instagram: real estate, shops, car workshops, air-conditioning services, gyms and more. If you also need to track the work after the inquiry, Ascend adds a workspace for your sector.',
        ],
        links: [
          { label: 'Real estate', path: '/industries/real-estate' },
          { label: 'Retail', path: '/industries/retail' },
          { label: 'Car workshops', path: '/industries/automotive' },
          { label: 'Air conditioning', path: '/industries/air-conditioning' },
          { label: 'Gyms', path: '/industries/fitness' },
          { label: 'All industries', path: '/industries' },
        ],
      },
      {
        h: 'What does it look like for a real client?',
        p: [
          `Over two months (${MYBIZBAY.windowIso[0]} to ${MYBIZBAY.windowIso[1]}), mybizbay.com in Bahrain received ${MYBIZBAY.inquiries} inquiries on WhatsApp. ${MYBIZBAY.answered} were answered, with a median first reply of ${MYBIZBAY.medianSeconds} seconds and ${MYBIZBAY.within30sPercent}% answered within 30 seconds, according to Twilio logs. That is one client over a stated window, not a promise for every business.`,
        ],
        links: [{ label: 'Client stories', path: '/customers' }],
      },
    ],
    faq: [
      {
        q: 'Is Layla just a chatbot?',
        a: 'No. Layla answers from the facts you approve, asks your qualifying questions, and gives you each conversation and customer record. You can take over any chat.',
      },
      {
        q: 'Does it work in Arabic?',
        a: 'Yes. Arabic first, with English alongside. She replies in the language the customer writes in.',
      },
      {
        q: 'Do I need a new number?',
        a: 'You connect your WhatsApp Business number through Meta’s official signup. On the free audit we explain how your number will be connected and what changes in how you use it.',
      },
      {
        q: 'Can Layla message customers who have not written recently?',
        a: 'WhatsApp allows free-form replies only within 24 hours of the customer’s last message. After that, a message template approved by Meta is required.',
      },
      {
        q: 'How much does it cost?',
        a: `Catalyst is OMR ${c.monthly} a month or OMR ${c.yearly} a year, with no setup fee and no minimum term.`,
      },
    ],
  },
};
