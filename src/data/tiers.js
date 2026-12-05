// Catalyst and Ascend offer online payment. Apex is scoped and quoted by request.
// Its industry examples describe potential custom work, not universally included capabilities.
// EN and AR side by side; consumed by TiersSection via pages/Home.jsx.

export const TIERS = [
  {
    key: 'catalyst',
    name: 'Catalyst',
    stage: 'Catch',
    available: true,
    problem: 'Inquiries go unanswered or arrive unqualified',
    intro:
      "Stop answering the same questions by hand. Each inquiry reaches you with the customer's details and the full conversation, so you know what to do next.",
    insideLabel: 'What you gain',
    inside: [
      {
        agent: 'layla',
        name: 'Layla',
        description:
          "Answers the routine questions on WhatsApp and Instagram and collects what each customer needs, so you don't have to.",
      },
      'The same answer every time, taken from the information and prices you approve',
      'Your qualifying questions, asked for you',
      "Each customer's chat and details in one record, not scattered across chats",
      'Take over any conversation whenever you want',
      'Customer data deleted on request',
    ],
    cta: 'Get my free audit',
  },
  {
    key: 'ascend',
    name: 'Ascend',
    stage: 'Convert',
    available: true,
    problem: 'Answered inquiries still need follow-up',
    intro:
      'Customers get a website to reach you. You see where work stands, review quotes that are already drafted and send email campaigns you approve. Less of your day goes to chasing.',
    insideLabel: 'What you gain',
    inside: [
      'Everything in Catalyst',
      {
        gift: true,
        label: 'Gift included',
        title: 'Free lead capture website',
        description: 'Shows your services and collects inquiries.',
      },
      {
        agent: 'layla',
        name: 'Layla',
        description: "Answers the routine questions and collects what each customer needs, so you don't have to.",
      },
      {
        agent: 'hasib',
        name: 'Hasib',
        description:
          "Shows what's moving, what's stuck and what's been paid, so you stop chasing updates across separate records.",
      },
      {
        agent: 'adiba',
        name: 'Adiba',
        description:
          'Drafts quotes for your review. You set the prices and approve each one, instead of writing every offer from scratch.',
      },
      {
        agent: 'rasil',
        name: 'Rasil',
        description:
          "Sends the email campaigns you approve to subscribers and customers who agreed to hear from you, so you're not writing and sending each one yourself.",
      },
    ],
    cta: 'Contact us on WhatsApp',
  },
  {
    key: 'apex',
    name: 'Apex',
    stage: 'Control',
    available: true,
    byRequest: true,
    problem: 'You keep chasing stock, staff and unfinished jobs',
    intro:
      'Sales stall when they wait on a stock check, another branch or your approval. We find where yours get stuck and build agents for that step, so your team knows what to do next and you stop chasing updates.',
    insideLabel: 'What this could look like in your business',
    scopeNote: 'Examples to scope with you. Systems, channels and deliverables are agreed before we build.',
    outcomeLabel: 'Target outcome',
    measureLabel: 'Measure the value',
    roiTitle: 'Work out the return before committing',
    roiDescription:
      'Use your own numbers: staff hours saved × hourly cost, plus gross profit from additional completed jobs. Compare that value with the agreed setup, running and provider costs. We scope the work and quote it with you.',
    inside: [
      'Everything in Ascend',
      {
        capability: 'erp',
        portrait: 'raqib',
        title: 'Building-material suppliers: quote with stock in view',
        description:
          'A contractor asks for 200 bags of cement. We can scope a connection to Odoo or your ERP to check agreed stock and price records and prepare a draft quote for approval, without staff copying details between WhatsApp and the system.',
        outcome: 'Less checking and re-entry before a quote is ready for your decision.',
        measure: 'Time per quote; stock-related quote corrections.',
      },
      {
        capability: 'branches',
        portrait: 'haris',
        title: 'Multi-branch garages: give every inquiry an owner',
        description:
          'A driver messages one branch, but the right technician works at another. We can scope routing by location and service, with a named person responsible and unanswered handoffs visible to the manager.',
        outcome: 'Fewer inquiries passed between branches without anyone taking responsibility.',
        measure: 'Unassigned inquiries; handoff time; confirmed jobs.',
      },
      {
        capability: 'workflows',
        portrait: 'rashid',
        title: 'Fit-out contractors: keep approvals moving',
        description:
          'A site supervisor sends a variation on WhatsApp. We can scope an agent to collect the job reference, photos and cost details, then send a complete request to the right approver and track its status.',
        outcome: 'Complete requests ready for your decision, with less chasing for missing details.',
        measure: 'Admin time per request; approval turnaround; stalled requests.',
      },
      {
        capability: 'channels',
        portrait: 'hatif',
        title: 'Car-rental businesses: capture after-hours requests',
        description:
          'A traveller calls after your desk closes. We can scope a voice intake that captures dates, vehicle needs and a callback number, then hands the request to your team. Voice availability and system access are confirmed during scoping.',
        outcome: 'A clear callback list for the next shift, ready for availability checks.',
        measure: 'Captured requests reached; confirmed rentals; gross profit from those rentals.',
      },
    ],
    cta: 'Request Apex',
    whatsappCta: 'Ask about Apex on WhatsApp',
  },
];

export const TIERS_AR = [
  {
    key: 'catalyst',
    name: 'كاتاليست',
    stage: 'الالتقاط',
    available: true,
    problem: 'استفسارات بلا رد أو تصل غير مؤهلة',
    intro: 'كفاك تكرار الإجابات نفسها يدوياً. يصلك كل استفسار مع تفاصيل العميل والمحادثة كاملة، فتعرف خطوتك التالية.',
    insideLabel: 'ما تكسبه أنت',
    inside: [
      {
        agent: 'layla',
        name: 'ليلى',
        description: 'تجيب عن الأسئلة المعتادة على واتساب وإنستغرام وتجمع احتياج كل عميل بدلاً منك.',
      },
      'الإجابة نفسها كل مرة، من معلومات نشاطك وأسعارك المعتمدة',
      'أسئلة التأهيل الخاصة بك، تُطرح نيابةً عنك',
      'محادثة كل عميل وتفاصيله في سجل واحد، لا مبعثرة بين الرسائل',
      'استلم أي محادثة متى شئت',
      'حذف بيانات العميل عند الطلب',
    ],
    cta: 'احصل على التدقيق المجاني',
  },
  {
    key: 'ascend',
    name: 'أسيند',
    stage: 'التحويل',
    available: true,
    problem: 'استفسارات مُجابة ما زالت تحتاج متابعة',
    intro:
      'موقع يصل منه العملاء إليك. ترى أين وصل العمل، وتراجع عروض أسعار مكتوبة مسبقاً، وترسل حملات بريد تعتمدها. ويقلّ ما يضيع من يومك في الملاحقة.',
    insideLabel: 'ما تكسبه أنت',
    inside: [
      'كل ما في كاتاليست',
      {
        gift: true,
        label: 'هدية مع الباقة',
        title: 'موقع مجاني لجمع بيانات العملاء المحتملين',
        description: 'يعرض خدماتك ويستقبل الاستفسارات.',
      },
      {
        agent: 'layla',
        name: 'ليلى',
        description: 'تجيب عن الأسئلة المعتادة وتجمع احتياج كل عميل بدلاً منك.',
      },
      {
        agent: 'hasib',
        name: 'حاسب',
        description: 'يبيّن ما يتقدّم وما تعطّل وما دُفع، فتتوقف عن ملاحقة التحديثات بين السجلات.',
      },
      {
        agent: 'adiba',
        name: 'أديبة',
        description: 'تكتب مسودات عروض الأسعار لمراجعتك. أنت تحدد السعر وتعتمد كل عرض، بدل كتابته من البداية.',
      },
      {
        agent: 'rasil',
        name: 'راسل',
        description:
          'يرسل حملات البريد التي تعتمدها إلى المشتركين والعملاء الذين وافقوا على التواصل، فلا تكتب كل رسالة وترسلها بنفسك.',
      },
    ],
    cta: 'تواصل معنا على واتساب',
  },
  {
    key: 'apex',
    name: 'أبيكس',
    stage: 'السيطرة',
    available: true,
    byRequest: true,
    problem: 'يومك يضيع في متابعة المخزون والموظفين والمهام المتأخرة',
    intro:
      'البيعة تتوقف حين تنتظر تأكيد المخزون أو فرعاً آخر أو موافقتك. نحدد معك أين تتعطل ونبني وكلاء لتلك الخطوة، فيعرف فريقك ما يفعله وتتوقف عن ملاحقة التحديثات.',
    insideLabel: 'كيف يمكن أن يخدم نشاطك',
    scopeNote: 'أمثلة ندرسها معك. نتّفق على الأنظمة والقنوات والتسليمات قبل البناء.',
    outcomeLabel: 'النتيجة المستهدفة',
    measureLabel: 'كيف تقيس القيمة',
    roiTitle: 'احسب العائد قبل الالتزام',
    roiDescription:
      'بأرقام نشاطك: ساعات العمل التي توفّرها × تكلفة الساعة، مع إجمالي ربح الأعمال الإضافية المنجزة. قارن هذه القيمة بتكاليف التأسيس والتشغيل ومزوّدي الخدمة المتّفق عليها. نحدّد النطاق والسعر معك.',
    inside: [
      'كل ما في أسيند',
      {
        capability: 'erp',
        portrait: 'raqib',
        title: 'مورّدو مواد البناء: عرض سعر والمخزون أمامك',
        description:
          'مقاول يسأل عن ٢٠٠ كيس إسمنت. يمكننا تصميم ربط مع Odoo أو نظامك للتحقّق من سجلات المخزون والأسعار المتّفق عليها وتجهيز مسودة عرض لموافقتك، دون نسخ التفاصيل بين واتساب والنظام.',
        outcome: 'وقت أقل في التحقّق وإعادة الإدخال قبل أن يصبح العرض جاهزاً لقرارك.',
        measure: 'وقت تجهيز العرض؛ تصحيحات العروض بسبب المخزون.',
      },
      {
        capability: 'branches',
        portrait: 'haris',
        title: 'ورش متعددة الفروع: مسؤول واضح عن كل استفسار',
        description:
          'عميل يراسل فرعاً، والفنّي المناسب في فرع آخر. يمكننا تصميم توزيع حسب الموقع والخدمة، مع مسؤول محدّد عن كل طلب وإظهار التحويلات التي لم يُردّ عليها لمدير الفرع.',
        outcome: 'استفسارات أقل تتنقّل بين الفروع دون أن يتولّاها أحد.',
        measure: 'الاستفسارات بلا مسؤول؛ وقت التحويل؛ الأعمال المؤكّدة.',
      },
      {
        capability: 'workflows',
        portrait: 'rashid',
        title: 'مقاولو التشطيبات: طلبات مكتملة للموافقة',
        description:
          'مشرف الموقع يرسل طلب تعديل على واتساب. يمكننا تصميم وكيل يجمع رقم المشروع والصور وتفاصيل التكلفة، ثم يرفع طلباً مكتملاً للمسؤول عن الموافقة ويتابع حالته.',
        outcome: 'طلبات جاهزة لقرارك، ووقت أقل في ملاحقة التفاصيل الناقصة.',
        measure: 'وقت تجهيز الطلب؛ مدة انتظار الموافقة؛ الطلبات المتوقّفة.',
      },
      {
        capability: 'channels',
        portrait: 'hatif',
        title: 'تأجير السيارات: سجّل طلبات ما بعد الدوام',
        description:
          'مسافر يتّصل بعد إغلاق المكتب. يمكننا دراسة استقبال صوتي يجمع التواريخ ونوع السيارة ورقم التواصل، ثم يسلّم الطلب لفريقك. نتحقّق من إتاحة الصوت والربط بنظامك عند تحديد النطاق.',
        outcome: 'قائمة واضحة للفترة التالية للتواصل والتحقّق من توافر السيارات.',
        measure: 'الطلبات التي تواصلتم معها؛ الحجوزات المؤكّدة؛ إجمالي ربحها.',
      },
    ],
    cta: 'اطلب أبيكس',
    whatsappCta: 'اسأل عن أبيكس على واتساب',
  },
];
