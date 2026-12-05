import { localePath } from '../lib/paths.js';

// Public service information. Legal identity and standard support/billing details
// require the owner's confirmation before release; do not infer them from service area.
export const BUSINESS_PAGES_UPDATED_ISO = '2026-10-12';
const email = 'ahmed@bznsflowai.com';
const whatsapp = 'https://wa.me/201036755930';
const emailLink = (label, subject) => ({ label, href: `mailto:${email}?subject=${encodeURIComponent(subject)}` });
const pageLink = (label, path, lang) => ({ label, href: localePath(lang, path) });

export const BUSINESS_PAGES = {
  contact: {
    en: {
      title: 'Company & Contact',
      updated: 'Updated 12 October 2026',
      description:
        'Contact BznsFlow about AI services, your account, support or a complaint. Serving businesses in Oman and across the GCC.',
      lead: 'BznsFlow provides done-for-you AI and automation for businesses in Oman and across the GCC. Contact us to discuss your workflow, an existing service or an issue you need resolved.',
      sections: [
        {
          h: 'Talk to us',
          p: ['Email: ahmed@bznsflowai.com', 'WhatsApp: +20 103 675 5930'],
          links: [emailLink('Email BznsFlow', 'BznsFlow enquiry'), { label: 'Chat on WhatsApp', href: whatsapp }],
        },
        {
          h: 'Discuss your business',
          p: [
            'Start with a free audit conversation about the problem you want to solve. We will confirm the suitable service, its scope and its price with you before paid work starts. Access to Catalyst or Ascend is arranged with the team.',
          ],
          links: [pageLink('Explore service scope', '/services', 'en')],
        },
        {
          h: 'Get support',
          p: [
            'For an existing account, include your business name, account email and a short description of what you need. Support availability and any response-time commitment are set out in your written agreement.',
          ],
          links: [pageLink('Help & Support', '/support', 'en')],
        },
        {
          h: 'Raise a complaint',
          p: [
            'Email us with “Complaint” in the subject, your business name, the affected service, relevant dates and the outcome you are requesting. We review the issue against your agreement, ask for any information needed to investigate and explain the outcome and next steps in writing. If the issue remains unresolved, reply in the same email thread to request a further review.',
            'Please redact customer data from examples. Never include passwords, one-time codes, access tokens or payment-card details.',
          ],
          links: [emailLink('Email a complaint', 'Complaint — BznsFlow'), pageLink('Refund Policy', '/refund', 'en')],
        },
        {
          h: 'Privacy and data requests',
          p: [
            'Use the data-deletion instructions to request deletion, or email us about access, correction or other privacy questions. We verify the requester’s authority before acting on account or customer data.',
          ],
          links: [
            pageLink('Data deletion instructions', '/data-deletion', 'en'),
            pageLink('Privacy Policy', '/privacy', 'en'),
          ],
        },
      ],
    },
    ar: {
      title: 'عن الشركة والتواصل',
      updated: 'آخر تحديث ١٢ أكتوبر ٢٠٢٦',
      description:
        'تواصل مع BznsFlow عبر البريد أو واتساب للاستفسار عن خدمات الذكاء الاصطناعي أو حسابك أو الدعم أو تقديم شكوى. نخدم الأعمال في عُمان والخليج.',
      lead: 'تقدّم BznsFlow خدمات الذكاء الاصطناعي والأتمتة التي نُعدّها ونديرها للأعمال في عُمان ودول الخليج. تواصل معنا لمناقشة طريقة عمل نشاطك أو خدمة قائمة أو مشكلة تحتاج إلى حل.',
      sections: [
        {
          h: 'تواصل معنا',
          p: ['البريد الإلكتروني: \u2066ahmed@bznsflowai.com\u2069', 'واتساب: \u2066+20 103 675 5930\u2069'],
          links: [emailLink('راسل BznsFlow', 'استفسار عن BznsFlow'), { label: 'تواصل عبر واتساب', href: whatsapp }],
        },
        {
          h: 'ناقش احتياجات نشاطك',
          p: [
            'ابدأ بمحادثة تدقيق مجانية حول المشكلة التي تريد حلّها. نؤكّد معك الخدمة المناسبة ونطاقها وسعرها قبل بدء العمل المدفوع. يُرتَّب الوصول إلى كاتاليست أو أسيند مع الفريق.',
          ],
          links: [pageLink('اطّلع على نطاق الخدمات', '/services', 'ar')],
        },
        {
          h: 'الحصول على الدعم',
          p: [
            'إذا كان لديك حساب، أرسل اسم نشاطك وبريد الحساب ووصفاً مختصراً لما تحتاجه. تُحدَّد أوقات الدعم وأي التزام بزمن الاستجابة في اتفاقك المكتوب.',
          ],
          links: [pageLink('المساعدة والدعم', '/support', 'ar')],
        },
        {
          h: 'تقديم شكوى',
          p: [
            'راسلنا مع كتابة «شكوى» في عنوان الرسالة، واذكر اسم نشاطك والخدمة المتأثرة والتواريخ ذات الصلة والنتيجة التي تطلبها. نراجع المشكلة وفق اتفاقك، ونطلب ما يلزم للتحقق منها، ونوضّح النتيجة والخطوات التالية كتابةً. إذا بقيت المشكلة دون حل، ردّ ضمن سلسلة البريد نفسها لطلب مراجعة إضافية.',
            'احجب بيانات العملاء من الأمثلة، ولا ترسل كلمات المرور أو رموز الدخول لمرة واحدة أو رموز الوصول أو بيانات البطاقات المصرفية.',
          ],
          links: [emailLink('أرسل شكوى بالبريد', 'شكوى — BznsFlow'), pageLink('سياسة الاسترداد', '/refund', 'ar')],
        },
        {
          h: 'طلبات الخصوصية والبيانات',
          p: [
            'استخدم تعليمات حذف البيانات لطلب الحذف، أو راسلنا بشأن الوصول إلى البيانات أو تصحيحها أو غير ذلك من مسائل الخصوصية. نتحقق من صلاحية صاحب الطلب قبل اتخاذ إجراء يخص بيانات الحساب أو العملاء.',
          ],
          links: [
            pageLink('تعليمات حذف البيانات', '/data-deletion', 'ar'),
            pageLink('سياسة الخصوصية', '/privacy', 'ar'),
          ],
        },
      ],
    },
  },
  services: {
    en: {
      title: 'Service Scope & Onboarding',
      updated: 'Updated 14 October 2026',
      description:
        'Understand Catalyst and Ascend, owner approvals, setup, acceptance and what is included in your BznsFlow service agreement.',
      lead: 'We agree what your service must do before we build it. Your written proposal defines the channels, workflows, deliverables, charges and acceptance checks for your business.',
      sections: [
        {
          h: 'Catalyst: customer inquiries and qualification',
          p: [
            'Layla answers WhatsApp and/or Instagram inquiries using your approved business information and catalog, asks your qualifying questions and keeps conversations and customer records in your dashboard. Your team can take over a conversation.',
            'Your scope names the channel or channels, the information Layla may use, the details she should collect and how your team receives the inquiry. Qualification does not by itself mean a booking, sale or payment has been completed.',
          ],
        },
        {
          h: 'Ascend: your website, customers and daily work',
          p: [
            'Your gift with Ascend is a free lead capture website to present your services and collect customer inquiries, at no additional website charge within the package. It adds Hasib’s sector workspace and Adiba’s offers and quotations to Catalyst. Hasib tracks the work and flags items that need attention. The workflows and automatic reminders enabled for your sector and account are specified during setup; they are not identical across all sectors.',
            'Adiba prepares offers and quotations that need the owner’s approval. Prices must come from the approved catalog or an authorised approval. A draft does not become a customer commitment merely because an agent created it.',
            'Ascend includes Rasil: email campaigns to subscribers and consenting customers, sent from your own domain. You approve every campaign before it is sent.',
            'Ascend access is granted by the BznsFlow team after agreeing your setup. It is not a self-service purchase.',
          ],
        },
        {
          h: 'What is not automatically included',
          list: [
            'Apex payment portals, cold email outreach, online stores, voice agents and custom integrations are not included unless expressly agreed and available for your engagement.',
            'An illustration, demo or roadmap item does not add a deliverable to your agreement.',
            'We do not promise sales, revenue or a particular lead volume unless a specific commitment is agreed in writing.',
          ],
        },
        {
          h: 'What we agree before starting',
          list: [
            'Deliverables, exclusions, the selected sector and channels, and any existing tools to connect.',
            'Setup and recurring fees, applicable taxes, billing dates, renewal and cancellation terms.',
            'Included usage, how it is counted, and any additional usage or provider charges.',
            'Required information and access, delivery milestones, support availability and acceptance checks.',
            'The changes your team may approve and the actions that may run automatically.',
          ],
        },
        {
          h: 'Setup and launch',
          list: [
            'Scope: agree the customer journey and the results the system must record.',
            'Prepare: you supply accurate business facts, catalog details and the permissions needed for the chosen channels.',
            'Configure: we set up the agreed questions, workflow and approval rules.',
            'Review: test representative conversations and workflows, correct issues and review the results together.',
            'Activate: confirm the agreed checks and enable the approved channels and automations.',
          ],
          p: [
            'The setup schedule is agreed after reviewing scope and dependencies. Access delays, missing information or provider approvals can affect that schedule; a demo is not proof that a live integration is ready.',
          ],
        },
        {
          h: 'How you confirm the service works',
          p: [
            'Acceptance checks follow your written scope. Examples include an approved answer, the required qualification details appearing on a customer record, a conversation handed to your team and an offer remaining in draft until approved.',
            'Where an integration is included, we verify its actual result in the connected system. Your team confirms the business details and any physical work status; an AI agent cannot independently confirm that a repair, delivery or on-site job is complete.',
            'Report any failure against the agreed scope through support. The Refund Policy explains the remedy when the service does not work as promised.',
          ],
          links: [pageLink('Help & Support', '/support', 'en'), pageLink('Refund Policy', '/refund', 'en')],
        },
        {
          h: 'Changes after launch',
          p: [
            'Corrections to the agreed setup and requests for new functionality are assessed separately. Additional channels, integrations or workflows require an agreed scope and price before paid extra work starts. Existing customer agreements remain in force.',
          ],
          links: [pageLink('Discuss your service', '/contact', 'en'), pageLink('Terms of Service', '/terms', 'en')],
        },
      ],
    },
    ar: {
      title: 'نطاق الخدمات وبدء التشغيل',
      updated: 'آخر تحديث ١٤ أكتوبر ٢٠٢٦',
      description:
        'تعرّف على كاتاليست وأسيند، وحدود موافقة المالك، وخطوات الإعداد والتشغيل، واختبارات القبول، وما يشمله اتفاق الخدمة مع BznsFlow وما لا يشمله.',
      lead: 'نتفق على ما يجب أن تفعله خدمتك قبل إعدادها. يحدّد العرض المكتوب القنوات وسير العمل والمخرجات والرسوم واختبارات القبول الخاصة بنشاطك.',
      sections: [
        {
          h: 'كاتاليست: استفسارات العملاء وتأهيلهم',
          p: [
            'تجيب ليلى عن استفسارات واتساب و/أو إنستغرام باستخدام معلومات نشاطك وكتالوجك المعتمدين، وتسأل أسئلة التأهيل وتحفظ المحادثات وسجلات العملاء في لوحتك. ويمكن لفريقك تولّي المحادثة.',
            'يحدّد نطاقك القنوات والمعلومات المسموح لليلى باستخدامها والبيانات المطلوب جمعها وطريقة تسليم الاستفسار لفريقك. تأهيل العميل لا يعني بحد ذاته إتمام حجز أو بيع أو دفع.',
          ],
        },
        {
          h: 'أسيند: موقعك وعملاؤك والعمل اليومي',
          p: [
            'هديتك مع أسيند موقع مجاني يعرض خدماتك ويجمع بيانات العملاء المحتملين واستفساراتهم، دون رسوم إضافية للموقع ضمن الباقة. ويضيف إلى كاتاليست مساحة حاسب لعمليات القطاع وعروض أديبة وتسعيراتها. يتابع حاسب العمل وينبّه إلى ما يحتاج إلى انتباه. نحدّد أثناء الإعداد سير العمل والتذكيرات التلقائية المفعّلة لقطاعك وحسابك؛ فهي لا تتطابق في جميع القطاعات.',
            'تُعدّ أديبة العروض والتسعيرات التي تتطلب موافقة المالك. يجب أن تستند الأسعار إلى الكتالوج المعتمد أو موافقة مخوّلة. إنشاء مسودة بواسطة وكيل لا يجعلها تلقائياً التزاماً تجاه العميل.',
            'يشمل أسيند راسل: حملات بريد إلكتروني للمشتركين والعملاء الذين وافقوا على تلقيها، تُرسل من نطاقك الخاص. تعتمد أنت كل حملة قبل إرسالها.',
            'يمنح فريق BznsFlow الوصول إلى أسيند بعد الاتفاق على الإعداد. ولا يُشترى ذاتياً من الموقع.',
          ],
        },
        {
          h: 'ما لا يُعدّ مشمولاً تلقائياً',
          list: [
            'بوابات دفع أبيكس وحملات البريد لاستقطاب جهات لم تشترك والمتاجر الإلكترونية والوكلاء الصوتيون والربط المخصص غير مشمولة ما لم يُتفق عليها صراحةً وتكن متاحة ضمن تعاقدك.',
            'الصورة التوضيحية أو العرض التجريبي أو الميزة المخطط لها لا تضيف مخرجاً إلى اتفاقك.',
            'لا نعد بمبيعات أو إيرادات أو عدد محدّد من العملاء المحتملين إلا إذا اتُّفق على التزام محدّد كتابةً.',
          ],
        },
        {
          h: 'ما نتفق عليه قبل البدء',
          list: [
            'المخرجات والاستثناءات والقطاع والقنوات المختارة وأي أدوات قائمة مطلوب ربطها.',
            'رسوم الإعداد والرسوم الدورية والضرائب المنطبقة ومواعيد الفوترة وشروط التجديد والإلغاء.',
            'الاستخدام المشمول وطريقة احتسابه وأي رسوم استخدام إضافي أو رسوم مزوّدين.',
            'المعلومات والصلاحيات المطلوبة ومراحل التسليم وأوقات الدعم واختبارات القبول.',
            'التغييرات التي يحق لفريقك اعتمادها والإجراءات المسموح بتنفيذها تلقائياً.',
          ],
        },
        {
          h: 'الإعداد والتشغيل',
          list: [
            'تحديد النطاق: نتفق على رحلة العميل والنتائج التي يجب أن يسجّلها النظام.',
            'التحضير: تزوّدنا بمعلومات النشاط الصحيحة وتفاصيل الكتالوج والصلاحيات اللازمة للقنوات المختارة.',
            'التهيئة: نُعدّ الأسئلة وسير العمل وقواعد الموافقة المتفق عليها.',
            'المراجعة: نختبر محادثات وإجراءات تمثيلية، ونصحّح المشكلات، ونراجع النتائج معاً.',
            'التفعيل: نؤكّد اجتياز الاختبارات المتفق عليها ونفعّل القنوات والأتمتة المعتمدة.',
          ],
          p: [
            'نتفق على جدول الإعداد بعد مراجعة النطاق والمتطلبات. قد يؤثر تأخّر الصلاحيات أو نقص المعلومات أو موافقات المزوّد في هذا الجدول؛ والعرض التجريبي لا يثبت جاهزية الربط الفعلي.',
          ],
        },
        {
          h: 'كيف تتأكد من عمل الخدمة؟',
          p: [
            'تتبع اختبارات القبول نطاقك المكتوب. من أمثلتها: تقديم إجابة معتمدة، وظهور بيانات التأهيل المطلوبة في سجل العميل، وتسليم المحادثة للفريق، وبقاء العرض مسودةً حتى اعتماده.',
            'عند تضمين ربط خارجي، نتحقق من نتيجته الفعلية في النظام المتصل. يؤكّد فريقك تفاصيل النشاط وحالة العمل الميداني؛ فلا يستطيع وكيل الذكاء الاصطناعي التأكد بنفسه من إتمام إصلاح أو توصيل أو مهمة ميدانية.',
            'أبلغ الدعم بأي خلل مقارنةً بالنطاق المتفق عليه. توضّح سياسة الاسترداد المعالجة عندما لا تعمل الخدمة كما وعدنا.',
          ],
          links: [pageLink('المساعدة والدعم', '/support', 'ar'), pageLink('سياسة الاسترداد', '/refund', 'ar')],
        },
        {
          h: 'التغييرات بعد التشغيل',
          p: [
            'نقيّم تصحيح الإعداد المتفق عليه وطلبات الوظائف الجديدة كلّاً على حدة. تتطلب القنوات أو عمليات الربط أو مسارات العمل الإضافية اتفاقاً على النطاق والسعر قبل بدء العمل الإضافي المدفوع. تظل اتفاقات العملاء القائمة سارية.',
          ],
          links: [pageLink('ناقش خدمتك معنا', '/contact', 'ar'), pageLink('شروط الخدمة', '/terms', 'ar')],
        },
      ],
    },
  },
  support: {
    en: {
      title: 'Help & Support',
      updated: 'Updated 12 October 2026',
      description:
        'Get help with BznsFlow setup, channel connections, approved facts, AI replies, owner approvals, billing or data requests.',
      lead: 'Find the right next step for your account. For issues that need our team, contact us with the affected service and an example so we can investigate.',
      sections: [
        {
          h: 'Sign in or get access',
          p: [
            'Sign in with your account email. If your account has no product access, contact the team to arrange the appropriate grant. Never share your sign-in code. If you cannot access your mailbox or receive a code, email us from a contact we can verify.',
          ],
          links: [pageLink('Sign in', '/signin', 'en'), pageLink('Contact the team', '/contact', 'en')],
        },
        {
          h: 'Connect or restore a channel',
          p: [
            'Use your account’s setup flow to review business information and the WhatsApp or Instagram connection. Complete any available official Meta connection steps with an account authorised for your business.',
            'If a channel is unavailable, paused or awaiting approval, send support the channel name and the error shown. Do not disconnect or re-register your business number as a troubleshooting step unless the team has confirmed it is necessary.',
          ],
          links: [pageLink('Open business setup', '/catalyst/setup', 'en')],
        },
        {
          h: 'Correct an answer or take over',
          list: [
            'Open the affected conversation and let your team take over when a customer needs a person.',
            'If replies should stop, pause Layla for the affected channel using your account controls.',
            'Correct the approved business facts or catalog used by the answer, then review the updated behaviour before resuming.',
            'Report recurring or unexpected replies with the date, channel and a redacted example.',
          ],
        },
        {
          h: 'Review offers and operational updates',
          p: [
            'In Ascend, check the relevant record and its pending decisions. Adiba’s offers and quotations that require owner approval must be reviewed before they become customer commitments. Check the price, scope and conditions—not just the wording.',
            'Update real-world job status only when your team has confirmed it. Enabled reminders follow the configured workflow and channel rules; a recorded action does not by itself prove message delivery or payment collection.',
          ],
        },
        {
          h: 'Report a fault or complaint',
          p: [
            'Include your business name, account email, affected channel or workflow, when the issue happened, what you expected and what happened instead. Screenshots or examples should have customer data redacted.',
            'Do not send passwords, sign-in codes, API tokens or payment-card details. For a complaint, include the resolution you are seeking. Support availability and any response target follow your written agreement.',
          ],
          links: [
            emailLink('Report a support issue', 'Support — BznsFlow'),
            pageLink('Complaint process', '/contact', 'en'),
          ],
        },
        {
          h: 'Billing, cancellation or refunds',
          p: [
            'For a billing question, include the invoice reference. To request cancellation, email the team; the applicable notice period and service end date follow your agreement. Pausing automation does not by itself cancel a paid contract.',
            'If the agreed service does not work as promised, follow the Refund Policy. We will not ask for full card details to review your request.',
          ],
          links: [
            emailLink('Ask about billing or cancellation', 'Billing or cancellation — BznsFlow'),
            pageLink('Refund Policy', '/refund', 'en'),
            pageLink('Terms of Service', '/terms', 'en'),
          ],
        },
        {
          h: 'Access, correct or delete data',
          p: [
            'Use the instructions below for deletion requests. For other data requests, contact us from the account email where possible. Requests are verified before account or customer data is changed.',
          ],
          links: [
            pageLink('Data deletion instructions', '/data-deletion', 'en'),
            pageLink('Privacy Policy', '/privacy', 'en'),
          ],
        },
      ],
    },
    ar: {
      title: 'المساعدة والدعم',
      updated: 'آخر تحديث ١٢ أكتوبر ٢٠٢٦',
      description:
        'احصل على مساعدة في إعداد BznsFlow وربط القنوات والمعلومات المعتمدة وردود الوكلاء وموافقات المالك والفوترة وطلبات البيانات.',
      lead: 'اعرف الخطوة المناسبة لحسابك. إذا احتجت إلى مساعدة الفريق، تواصل معنا مع تحديد الخدمة المتأثرة ومثال يساعدنا على التحقق من المشكلة.',
      sections: [
        {
          h: 'تسجيل الدخول أو الحصول على الصلاحية',
          p: [
            'سجّل الدخول ببريد حسابك. إذا لم تكن لديك صلاحية استخدام المنتج، تواصل مع الفريق لترتيب منح الصلاحية المناسبة. لا تشارك رمز دخولك. إذا تعذّر الوصول إلى بريدك أو استلام الرمز، راسلنا من وسيلة تواصل يمكننا التحقق منها.',
          ],
          links: [pageLink('تسجيل الدخول', '/signin', 'ar'), pageLink('تواصل مع الفريق', '/contact', 'ar')],
        },
        {
          h: 'ربط قناة أو استعادة اتصالها',
          p: [
            'استخدم إعداد حسابك لمراجعة معلومات النشاط وربط واتساب أو إنستغرام. أكمل خطوات الربط الرسمية المتاحة من Meta بحساب مخوّل لنشاطك.',
            'إذا كانت القناة غير متاحة أو متوقفة أو تنتظر الموافقة، أرسل للدعم اسم القناة والخطأ الظاهر. لا تفصل رقم نشاطك أو تعِد تسجيله كخطوة لحل المشكلة إلا بعد أن يؤكّد الفريق ضرورة ذلك.',
          ],
          links: [pageLink('افتح إعداد النشاط', '/catalyst/setup', 'ar')],
        },
        {
          h: 'تصحيح إجابة أو تولّي المحادثة',
          list: [
            'افتح المحادثة المتأثرة ودع فريقك يتولاها عندما يحتاج العميل إلى شخص.',
            'إذا كان يجب إيقاف الردود، أوقف ليلى مؤقتاً للقناة المعنية من أدوات حسابك.',
            'صحّح معلومات النشاط أو الكتالوج المعتمدين اللذين استندت إليهما الإجابة، ثم راجع السلوك المحدّث قبل الاستئناف.',
            'أبلغ عن الردود المتكررة غير المناسبة أو غير المتوقعة مع التاريخ والقناة ومثال محجوبة منه بيانات العملاء.',
          ],
        },
        {
          h: 'مراجعة العروض وتحديثات العمليات',
          p: [
            'في أسيند، راجع السجل المعني والقرارات المنتظرة. يجب مراجعة عروض أديبة وتسعيراتها التي تتطلب موافقة المالك قبل أن تصبح التزاماً تجاه العميل. تحقّق من السعر والنطاق والشروط، لا من الصياغة فقط.',
            'حدّث حالة العمل الفعلي بعد تأكيد فريقك لها فقط. تتبع التذكيرات المفعّلة سير العمل المعدّ وقواعد القناة؛ وتسجيل إجراء لا يثبت بمفرده وصول الرسالة أو تحصيل الدفع.',
          ],
        },
        {
          h: 'الإبلاغ عن خلل أو تقديم شكوى',
          p: [
            'اذكر اسم نشاطك وبريد الحساب والقناة أو سير العمل المتأثر ووقت المشكلة وما توقعته وما حدث فعلياً. احجب بيانات العملاء من لقطات الشاشة أو الأمثلة.',
            'لا ترسل كلمات المرور أو رموز الدخول أو رموز واجهات البرمجة أو بيانات البطاقات المصرفية. عند تقديم شكوى، اذكر الحل الذي تطلبه. تتبع أوقات الدعم وأي زمن استجابة مستهدف اتفاقك المكتوب.',
          ],
          links: [emailLink('أرسل طلب دعم', 'دعم — BznsFlow'), pageLink('إجراءات الشكاوى', '/contact', 'ar')],
        },
        {
          h: 'الفوترة والإلغاء والاسترداد',
          p: [
            'عند الاستفسار عن الفوترة، أرفق مرجع الفاتورة. لطلب الإلغاء، راسل الفريق؛ تتبع مهلة الإشعار وتاريخ انتهاء الخدمة اتفاقك. إيقاف الأتمتة مؤقتاً لا يلغي العقد المدفوع بحد ذاته.',
            'إذا لم تعمل الخدمة المتفق عليها كما وعدنا، اتبع سياسة الاسترداد. لن نطلب بيانات بطاقتك الكاملة لمراجعة طلبك.',
          ],
          links: [
            emailLink('استفسر عن الفوترة أو الإلغاء', 'فوترة أو إلغاء — BznsFlow'),
            pageLink('سياسة الاسترداد', '/refund', 'ar'),
            pageLink('شروط الخدمة', '/terms', 'ar'),
          ],
        },
        {
          h: 'الوصول إلى البيانات أو تصحيحها أو حذفها',
          p: [
            'استخدم التعليمات أدناه لطلبات الحذف. ولغيرها من طلبات البيانات، راسلنا من بريد الحساب متى أمكن. نتحقق من الطلبات قبل تغيير بيانات الحساب أو العملاء.',
          ],
          links: [
            pageLink('تعليمات حذف البيانات', '/data-deletion', 'ar'),
            pageLink('سياسة الخصوصية', '/privacy', 'ar'),
          ],
        },
      ],
    },
  },
};
