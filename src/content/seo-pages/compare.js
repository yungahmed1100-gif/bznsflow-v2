// /compare — category comparison ("ai customer service vs human", "chatbot vs ai",
// "whatsapp chatbot free"). Categories only: no named competitors or superlatives
// (vault Market/Product-Marketing-Context, Claims). Layla is described only as Catalyst does.
import { PRICES } from './shared.js';

const c = PRICES.catalyst;

export default {
  path: '/compare',
  updatedIso: '2026-12-05',
  schema: 'article',
  quote: 'mawa',
  related: ['/whatsapp-ai-assistant', '/pricing', '/whatsapp-business-api', '/customers'],
  ar: {
    crumb: 'مقارنة الخيارات',
    seoTitle: 'رد آلي أم شات بوت أم موظف؟ مقارنة صريحة | BznsFlow',
    description:
      'مقارنة صريحة بين الردود الآلية في واتساب للأعمال، وأدوات بناء الشات بوت، وتوظيف شخص للرد، وليلى من BznsFlow: ما يناسب كل نشاط وكم يكلّف.',
    h1: 'رد آلي، شات بوت، موظف، أم ليلى؟ مقارنة صريحة',
    updated: 'آخر تحديث: ٥ ديسمبر ٢٠٢٦',
    lead: 'هناك أربع طرق شائعة للرد على استفسارات العملاء في واتساب وإنستغرام: الردود الآلية الثابتة في تطبيق واتساب للأعمال، وأدوات بناء الشات بوت التي تصمّم مساراتها بنفسك، وتوظيف شخص للرد، ومساعد ذكي مُدار مثل ليلى. لكل طريقة مكانها: الردود الثابتة تكفي لعدد قليل من الرسائل، والموظف لا غنى عنه للقرارات، وليلى تناسب النشاط الذي يريد رداً متسقاً وتأهيلاً قبل أن يتصل.',
    sections: [
      {
        h: 'جدول المقارنة',
        table: {
          head: ['', 'ردود واتساب الآلية', 'أداة بناء شات بوت', 'موظف للرد', 'ليلى (كاتاليست)'],
          rows: [
            ['فهم سؤال العميل الحر', 'لا', 'حسب المسارات التي تبنيها', 'نعم', 'نعم، من معلوماتك المعتمدة'],
            ['الرد بالعربية والإنجليزية', 'نص ثابت', 'حسب ما تكتبه', 'حسب الموظف', 'نعم، بلغة العميل'],
            ['أسئلة التأهيل', 'لا', 'إن بنيتها', 'إن تذكّرها', 'نعم، الأسئلة التي تختارها'],
            ['سجل العميل والمحادثة', 'لا', 'حسب الأداة', 'يدوي', 'نعم، في لوحة واحدة'],
            ['من يبني ويعدّل', 'أنت', 'أنت', '—', 'نعدّه معك، وتعتمد أنت'],
            ['التكلفة', 'مجاني', 'اشتراك الأداة ووقتك', 'راتب شهري', `${c.monthly} ر.ع شهرياً`],
          ],
        },
      },
      {
        h: 'متى تكفي ردود واتساب للأعمال الآلية؟',
        p: [
          'إذا كانت رسائلك قليلة وأسئلة عملائك متشابهة، فرسالة الترحيب والردود السريعة في التطبيق تكفي وهي مجانية. حدودها أنها لا تفهم السؤال: نفس النص يُرسل للجميع، ولا تجمع بيانات العميل ولا تسأل أسئلة التأهيل.',
        ],
      },
      {
        h: 'متى تناسبك أداة بناء الشات بوت؟',
        p: [
          'أدوات البناء تعطيك أزراراً ومسارات تصمّمها بنفسك. تناسب من لديه وقت لبناء المسارات وصيانتها وتعديلها كلما تغيّرت أسعاره أو خدماته. العميل الذي يكتب سؤالاً خارج المسارات قد لا يجد جواباً، وتحتاج إلى ربط واتساب API بنفسك عبر مزوّد.',
        ],
        links: [{ label: 'ما هو واتساب API؟', path: '/whatsapp-business-api' }],
      },
      {
        h: 'هل يغني المساعد الذكي عن الموظف؟',
        p: [
          'لا، ولا ندّعي ذلك. ليلى ترد وتجمع المعلومات وتسلّم المحادثة، والقرار يبقى لك ولفريقك: الخصومات، والمواعيد، والعروض. ما يتغيّر هو أن فريقك يبدأ من محادثة فيها ما يريده العميل، بدل تكرار نفس الأسئلة في كل محادثة. وعندما يطلب العميل شخصاً، تعطيه ليلى رقم فريقك وتستطيع أنت استلام المحادثة.',
        ],
      },
      {
        h: 'لماذا ليلى وليست أداة تبنيها بنفسك؟',
        p: [
          'لأن ليلى خدمة مُدارة: نعدّ معك معلومات نشاطك وأسئلة التأهيل، وتجرّبها قبل النشر، ونتابع معك بعد التشغيل. ترد فقط من المعلومات والأسعار التي اعتمدتها، ولا تعد بما لم تعتمده. وتعمل على واتساب وإنستغرام بنفس الاشتراك.',
        ],
        links: [
          { label: 'كيف تعمل ليلى', path: '/whatsapp-ai-assistant' },
          { label: 'الأسعار', path: '/pricing' },
        ],
      },
    ],
    faq: [
      {
        q: 'ما الفرق بين الشات بوت والمساعد الذكي؟',
        a: 'الشات بوت التقليدي يتبع مسارات وأزراراً مبنية مسبقاً. المساعد الذكي مثل ليلى يفهم السؤال الحر ويجيب من معلوماتك المعتمدة، ويسأل أسئلة التأهيل.',
      },
      {
        q: 'هل يوجد شات بوت واتساب مجاني؟',
        a: 'الردود الآلية في تطبيق واتساب للأعمال مجانية لكنها ثابتة. أي رد ذكي على واتساب API يتضمن رسوم Meta للرسائل على الأقل، إضافة إلى تكلفة الأداة أو الخدمة.',
      },
      {
        q: 'هل خدمة العملاء بالذكاء الاصطناعي أفضل من الموظف؟',
        a: 'ليست بديلاً عنه. هي أسرع في الرد المتسق وجمع المعلومات، والموظف ضروري للقرارات والحالات الخاصة. الأفضل الجمع بينهما.',
      },
    ],
  },
  en: {
    crumb: 'Compare options',
    seoTitle: 'Auto-reply vs chatbot vs hiring vs Layla: honest comparison',
    description:
      'Honest comparison of WhatsApp Business auto-replies, chatbot builders, hiring someone to answer and Layla by BznsFlow: what fits which business and the cost.',
    h1: 'Auto-replies, chatbot builders, hiring, or Layla? An honest comparison',
    updated: 'Updated 5 December 2026',
    lead: 'There are four common ways to handle customer inquiries on WhatsApp and Instagram: the fixed auto-replies in the WhatsApp Business app, chatbot builders where you design the flows yourself, hiring someone to answer, and a managed AI assistant such as Layla. Each has its place: fixed replies are enough for a handful of messages, a person is essential for decisions, and Layla suits a business that wants consistent answers and qualification before it calls back.',
    sections: [
      {
        h: 'Comparison table',
        table: {
          head: ['', 'WhatsApp auto-replies', 'Chatbot builder', 'Hiring someone', 'Layla (Catalyst)'],
          rows: [
            [
              'Understands free-text questions',
              'No',
              'Within the flows you build',
              'Yes',
              'Yes, from your approved facts',
            ],
            [
              'Arabic and English',
              'Fixed text',
              'Whatever you write',
              'Depends on the person',
              'Yes, in the customer’s language',
            ],
            ['Qualifying questions', 'No', 'If you build them', 'If they remember', 'Yes, the ones you choose'],
            ['Customer record and chat history', 'No', 'Depends on the tool', 'Manual', 'Yes, in one dashboard'],
            ['Who builds and maintains it', 'You', 'You', '—', 'Set up with you; you approve'],
            ['Cost', 'Free', 'Tool subscription plus your time', 'Monthly salary', `OMR ${c.monthly} a month`],
          ],
        },
      },
      {
        h: 'When are WhatsApp Business auto-replies enough?',
        p: [
          'If you get few messages and customers ask similar things, the app’s greeting message and quick replies are enough, and they are free. Their limit is that they do not understand the question: the same text goes to everyone, and they neither collect customer details nor ask qualifying questions.',
        ],
      },
      {
        h: 'When does a chatbot builder fit?',
        p: [
          'Chatbot builders give you buttons and flows to design yourself. They suit someone with time to build the flows, maintain them and update them whenever prices or services change. A customer who types a question outside the flows may get no answer, and you usually connect the WhatsApp Business API yourself through a provider.',
        ],
        links: [{ label: 'What is the WhatsApp Business API?', path: '/whatsapp-business-api' }],
      },
      {
        h: 'Does an AI assistant replace a member of staff?',
        p: [
          'No, and we do not claim it does. Layla answers, collects information and hands the conversation over; decisions stay with you and your team: discounts, appointments and offers. What changes is that your team starts from a conversation that already says what the customer wants, instead of asking the same questions in every chat. When a customer asks for a person, Layla gives them your team’s contact and you can take over.',
        ],
      },
      {
        h: 'Why Layla rather than a tool you build yourself?',
        p: [
          'Because Layla is a managed service: we set up your business facts and qualifying questions with you, you test her before publishing, and we stay with you after launch. She answers only from the facts and prices you approved and does not promise what you have not approved. She works on WhatsApp and Instagram on the same plan.',
        ],
        links: [
          { label: 'How Layla works', path: '/whatsapp-ai-assistant' },
          { label: 'Pricing', path: '/pricing' },
        ],
      },
    ],
    faq: [
      {
        q: 'What is the difference between a chatbot and an AI assistant?',
        a: 'A traditional chatbot follows pre-built flows and buttons. An AI assistant such as Layla understands free-text questions, answers from your approved facts and asks qualifying questions.',
      },
      {
        q: 'Is there a free WhatsApp chatbot?',
        a: 'The WhatsApp Business app’s auto-replies are free but fixed. Any intelligent reply on the WhatsApp Business API involves at least Meta’s message charges, plus the cost of the tool or service.',
      },
      {
        q: 'Is AI customer service better than a person?',
        a: 'It is not a replacement. It is faster at consistent answers and collecting details, while a person is essential for decisions and special cases. The best setup combines both.',
      },
    ],
  },
};
