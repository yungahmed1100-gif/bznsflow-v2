// /guides and /guides/:guide — informational WhatsApp questions owners in Oman search
// for (2026-12-06). Every competitor reviewed (respond.io, Wati, SleekFlow, Gallabox,
// WideBot, QwicLink) publishes Arabic guides; BznsFlow had none. Facts checked on
// 2026-12-06:
// - verification: developers.facebook.com/documentation/business-messaging/whatsapp/official-business-accounts
//   (blue checkmark, eligibility, 30-day reapply, not granted to app numbers). The paid
//   Meta Verified subscription for the app is described without a price or country list.
// - templates: .../whatsapp/templates/overview and .../templates/template-review
//   (three categories, review up to 24 hours, statuses, rejection reasons, appeals).
// - greeting and away messages: the WhatsApp Business app's Business tools; menu names
//   vary by app version, so the steps say so.
// Examples are labelled illustrative and are never a client's messages.
// Search Console gaps added 2026-12-21 (12-month export: "away, leave a message" was
// ~410 impressions at position 8 with no page using the phrase). Checked that day:
// - About: blog.whatsapp.com/reintroducing-about-an-improved-way-to-share-what-youre-up-to
//   (20 Nov 2025; top of 1-1 chats and profile; expires after a day, timer and audience
//   settable). No help page lists "Away, leave a message" as a preset, so none is claimed.
// - greeting/away: faq.whatsapp.com/501866148528310 and /2565868990219715 (Tools tab;
//   greeting to new customers and after 14 days; off while Meta Business Agent is
//   connected; phone needs internet; steps given for Android and iOS only).
// - Meta Verified: faq.whatsapp.com/3872729742954601 and /794517045178057 (four business
//   plans, paid monthly, availability limited, prices may change, badge not assured and
//   not permanent). No price is quoted.

import clickToWhatsappAds from './guide-click-to-whatsapp-ads.js';
import greeting from './guide-whatsapp-greeting-away-messages.js';
import pricingOman from './guide-whatsapp-api-pricing-oman.js';
import ramadanEid from './guide-ramadan-eid-away-messages.js';

/** The guides, in hub order. Longer guides live in their own guide-*.js module. */
export const GUIDE_SLUGS = [
  'click-to-whatsapp-ads',
  'whatsapp-business-verification',
  'whatsapp-message-templates',
  'whatsapp-greeting-away-messages',
  'whatsapp-api-pricing-oman',
  'ramadan-eid-away-messages',
];

const verification = {
  path: '/guides/whatsapp-business-verification',
  updatedIso: '2026-12-21',
  schema: 'article',
  related: [
    '/guides/whatsapp-message-templates',
    '/whatsapp-business-api',
    '/guides/whatsapp-greeting-away-messages',
    '/about',
  ],
  ar: {
    crumb: 'توثيق واتساب للأعمال',
    description:
      'كيف تحصل على علامة التوثيق في واتساب (العلامة الخضراء سابقاً): الطلب لأرقام واتساب API، وما يتضمنه Meta Verified المدفوع، وشروط Meta.',
    seoTitle: 'توثيق واتساب للأعمال: العلامة الزرقاء مجاناً أو Meta Verified',
    h1: 'توثيق واتساب للأعمال: كيف تحصل على علامة التوثيق؟',
    updated: 'آخر تحديث: ٢١ ديسمبر ٢٠٢٦',
    lead: 'علامة التوثيق التي كانت تُعرف بالعلامة الخضراء تظهر اليوم بلون أزرق بجانب اسم النشاط. للأرقام المربوطة بمنصة واتساب للأعمال (واتساب API) تُسمّى حساب الأعمال الرسمي (Official Business Account)، وتمنحها Meta بعد طلب ومراجعة إذا تحققت شروط منها توثيق النشاط في Meta وتفعيل التحقق بخطوتين. أرقام تطبيق واتساب للأعمال لا تحصل على هذه الحالة، ولها مسار آخر هو اشتراك Meta Verified المدفوع حيث يتوفر.',
    facts: [
      'العلامة تظهر بجانب اسم النشاط في المحادثة وجهات الاتصال',
      'الطلب يكون من مدير واتساب (WhatsApp Manager) أو عبر الـAPI',
      'يجب أن يمضي 30 يوماً على الأقل على تسجيل الرقم في المنصة',
      'إذا رُفض الطلب يمكن إعادة التقديم بعد 30 يوماً',
      'Meta لا تمنح هذه الحالة لأرقام تطبيق واتساب للأعمال أو أرقام الاختبار',
    ],
    sections: [
      {
        h: 'ما شروط Meta للحصول على علامة التوثيق؟',
        p: ['بحسب وثائق Meta، يجب أن تتحقق كل الشروط التالية قبل الطلب:'],
        list: [
          'أن يلتزم النشاط بسياسة واتساب لرسائل الأعمال.',
          'أن يكون الرقم مسجّلاً في منصة واتساب للأعمال منذ 30 يوماً على الأقل.',
          'أن يكون حساب الأعمال (Business portfolio) المالك للرقم موثّقاً عبر Business Verification.',
          'أن يكون التحقق بخطوتين مفعّلاً على الرقم.',
          'أن يكون اسم العرض (Display name) للرقم معتمداً.',
        ],
        p2: [
          'تحقّق الشروط لا يضمن الموافقة: القرار لـMeta بعد المراجعة. وإن لم تجد خيار الطلب رغم تحقق الشروط، تنصح Meta بالتواصل مع مزوّد الحلول أو دعم Meta.',
        ],
        links: [
          {
            label: 'وثائق Meta عن حسابات الأعمال الرسمية',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/official-business-accounts',
          },
        ],
      },
      {
        h: 'ما خطوات طلب التوثيق من مدير واتساب؟',
        list: [
          'افتح مدير واتساب (WhatsApp Manager) ثم Overview، واختر رقم نشاطك.',
          'فعّل التحقق بخطوتين إن لم يكن مفعّلاً.',
          'من Phone numbers ثم Profile ثم Official business account، اضغط Submit Request.',
          'انتظر إشعار Meta بالقرار. إن رُفض الطلب، يمكنك التقديم مرة أخرى بعد 30 يوماً.',
        ],
        p2: ['خلال الانتظار يبقى ملف النشاط متاحاً لك: الصورة والوصف والبريد والموقع، وكلها تعدّلها متى شئت.'],
      },
      {
        h: 'هل يظهر رقمي في بحث واتساب دون توثيق؟',
        p: [
          'تذكر Meta أن الرقم غير الموثّق لا يظهر في نتائج البحث داخل واتساب، إلا عند من حفظه في جهات الاتصال. لذلك تنصح بطلب التوثيق لمن يريد أن يجده العملاء بالبحث. وحتى يحدث ذلك، اجعل الوصول إليك سهلاً برابط واتساب مباشر أو رمز QR.',
        ],
        links: [{ label: 'أنشئ رابط واتساب ورمز QR مجاناً', path: '/whatsapp-link-generator' }],
      },
      {
        h: 'هل علامة التوثيق في واتساب مجانية؟',
        p: ['هناك طريقان، واحد منهما فقط مدفوع.'],
        table: {
          head: ['', 'حساب الأعمال الرسمي', 'Meta Verified'],
          rows: [
            ['لمن', 'أرقام منصة واتساب للأعمال (واتساب API)', 'حسابات تطبيق واتساب للأعمال'],
            ['التكلفة', 'لا تذكر Meta رسوماً للطلب', 'اشتراك شهري مدفوع'],
            ['من يقرر', 'Meta بعد المراجعة', 'Meta، والاشتراك وحده لا يعني الحصول على العلامة'],
            ['كيف تبدأ', 'Submit Request في مدير واتساب', 'الإعدادات أو أدوات الأعمال ثم Meta Verified في التطبيق'],
          ],
        },
        p2: [
          'تذكر واتساب أن الاشتراك في Meta Verified لا يمنحك العلامة تلقائياً، وأن العلامة ليست دائمة: قد تُزال إن لم يكتمل التوثيق.',
        ],
        links: [{ label: 'واتساب: عن حسابات الأعمال الموثّقة', href: 'https://faq.whatsapp.com/794517045178057' }],
      },
      {
        h: 'ماذا يتضمن Meta Verified لواتساب للأعمال، وكم سعره؟',
        p: [
          'تذكر واتساب أربع باقات من Meta Verified للأعمال: Business Standard وBusiness Plus وBusiness Premium وBusiness Max. كلها تشمل علامة التوثيق والحماية من انتحال الهوية ودعم Meta Verified. الباقات الأعلى تضيف أجهزة مرتبطة وقنوات موثّقة أكثر، وتشمل Business Plus وما فوقها الرسائل الجماعية للأعمال.',
          'لا تنشر واتساب سعراً واحداً: قد تقتصر الباقات على بعض الأنشطة والدول، وتذكر أن الأسعار قد تتغير. لتعرف إن كانت متاحة لك وبكم:',
        ],
        list: [
          'افتح تطبيق واتساب للأعمال.',
          'اذهب إلى الإعدادات أو أدوات الأعمال.',
          'اضغط Meta Verified. إن كان متاحاً لنشاطك تظهر الباقات وأسعارها هناك.',
        ],
        p2: ['وإن كنت تفكر في ربط رقمك بالمنصة بدلاً من ذلك، اقرأ الفرق بين التطبيق وواتساب API أولاً.'],
        links: [
          { label: 'واتساب: عن Meta Verified للأعمال', href: 'https://faq.whatsapp.com/3872729742954601' },
          { label: 'ما هو واتساب API؟', path: '/whatsapp-business-api' },
        ],
      },
      {
        h: 'كيف تساعدك BznsFlow؟',
        p: [
          'BznsFlow مزوّد تقني موثّق من Meta. نربط رقمك عبر تسجيل Meta الرسمي ويبقى الحساب ملكاً لنشاطك، ونراجع معك الشروط أعلاه. قرار التوثيق نفسه يبقى لـMeta، ولا نعد به.',
        ],
        links: [
          { label: 'عن BznsFlow', path: '/about' },
          { label: 'التدقيق المجاني', path: '/audit' },
        ],
      },
    ],
    faq: [
      {
        q: 'هل ما زالت العلامة الخضراء موجودة في واتساب؟',
        a: 'العلامة نفسها ما زالت موجودة لكن لونها اليوم أزرق. تصفها Meta بأنها علامة زرقاء بجانب اسم حساب الأعمال الرسمي.',
      },
      {
        q: 'هل العلامة الخضراء في واتساب مجانية؟',
        a: 'لأرقام منصة واتساب للأعمال تطلب حالة حساب الأعمال الرسمي من مدير واتساب، ولا تذكر Meta رسوماً لذلك. أما حسابات تطبيق واتساب للأعمال فتأتي العلامة فيها مع Meta Verified، وهو اشتراك شهري مدفوع.',
      },
      {
        q: 'كم سعر Meta Verified في واتساب؟',
        a: 'يختلف حسب الباقة والدولة، وتذكر واتساب أن الأسعار قد تتغير. افتح الإعدادات أو أدوات الأعمال في تطبيق واتساب للأعمال واضغط Meta Verified لترى الباقات المتاحة لك.',
      },
      {
        q: 'لماذا لا يظهر Meta Verified في تطبيقي؟',
        a: 'تذكر واتساب أن الباقات قد تقتصر على بعض الأنشطة والمواقع. حدّث التطبيق وابحث في الإعدادات أو أدوات الأعمال، وإن لم تجده فهو غير متاح لحسابك بعد.',
      },
      {
        q: 'هل يمكن توثيق رقم تطبيق واتساب للأعمال؟',
        a: 'لا تمنح Meta حالة حساب الأعمال الرسمي لأرقام التطبيق. لها اشتراك Meta Verified المدفوع حيث يتوفر.',
      },
      {
        q: 'متى أستطيع إعادة الطلب بعد الرفض؟',
        a: 'بعد 30 يوماً من قرار الرفض، بحسب وثائق Meta.',
      },
      {
        q: 'هل أحتاج توثيق النشاط في Meta أولاً؟',
        a: 'نعم. يجب أن يكون حساب الأعمال المالك للرقم موثّقاً عبر Business Verification قبل طلب علامة التوثيق.',
      },
    ],
  },
  en: {
    crumb: 'WhatsApp business verification',
    seoTitle: 'WhatsApp green tick 2026: free badge vs paid Meta Verified',
    description:
      'How to get the WhatsApp verified badge (the old green tick): the request for API numbers, what paid Meta Verified includes, and Meta’s rules.',
    h1: 'WhatsApp business verification: how to get the verified badge',
    updated: 'Updated 21 December 2026',
    lead: 'The verification badge once known as the green tick now shows as a blue checkmark beside a business’s name. For numbers on the WhatsApp Business Platform (the API) it is called an Official Business Account, and Meta grants it after a request and review if conditions are met, including business verification and two-step verification. WhatsApp Business app numbers cannot get this status; they have a separate route, the paid Meta Verified subscription, where it is available.',
    facts: [
      'The badge appears beside the business name in chats and contacts',
      'You request it in WhatsApp Manager or through the API',
      'The number must have been on the platform for at least 30 days',
      'After a rejection you can reapply in 30 days',
      'Meta does not grant it to WhatsApp Business app numbers or test numbers',
    ],
    sections: [
      {
        h: 'What are Meta’s requirements for the verified badge?',
        p: ['According to Meta’s documentation, all of these must be true before you request it:'],
        list: [
          'The business complies with the WhatsApp Business Messaging Policy.',
          'The number has been registered on the WhatsApp Business Platform for at least 30 days.',
          'The business portfolio that owns the number is verified through Business Verification.',
          'Two-step verification is enabled on the number.',
          'The number’s display name has been approved.',
        ],
        p2: [
          'Meeting the requirements does not mean approval: Meta decides after its review. If you meet them but see no option to apply, Meta suggests contacting your solution provider or Meta Support.',
        ],
        links: [
          {
            label: 'Meta’s documentation on Official Business Accounts',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/official-business-accounts',
          },
        ],
      },
      {
        h: 'How do I request verification in WhatsApp Manager?',
        list: [
          'Open WhatsApp Manager, go to Overview and choose your business number.',
          'Turn on two-step verification if it is not on already.',
          'Under Phone numbers, then Profile, then Official business account, click Submit Request.',
          'Wait for Meta’s notification. If it is rejected, you can apply again after 30 days.',
        ],
        p2: [
          'While you wait, your business profile is still yours to edit at any time: picture, description, email and website.',
        ],
      },
      {
        h: 'Does my number appear in WhatsApp search without verification?',
        p: [
          'Meta says a number that is not an Official Business Account does not appear in WhatsApp search results, except for people who have saved it in their contacts. Meta recommends applying if you want customers to find you by searching. Until then, make yourself easy to reach with a direct WhatsApp link or QR code.',
        ],
        links: [{ label: 'Create a free WhatsApp link and QR code', path: '/whatsapp-link-generator' }],
      },
      {
        h: 'Is the WhatsApp verified badge free?',
        p: ['There are two routes, and only one of them is paid.'],
        table: {
          head: ['', 'Official Business Account', 'Meta Verified'],
          rows: [
            ['For', 'Numbers on the WhatsApp Business Platform (the API)', 'WhatsApp Business app accounts'],
            ['Cost', 'Meta lists no fee for the request', 'Paid monthly subscription'],
            ['Who decides', 'Meta, after a review', 'Meta; subscribing alone does not get you the badge'],
            [
              'How to start',
              'Submit Request in WhatsApp Manager',
              'Settings or Business tools, then Meta Verified, in the app',
            ],
          ],
        },
        p2: [
          'WhatsApp says subscribing to Meta Verified does not by itself get you a verified badge, and that the badge is not permanent: it can be removed if verification is not completed.',
        ],
        links: [
          { label: 'WhatsApp: about verified business accounts', href: 'https://faq.whatsapp.com/794517045178057' },
        ],
      },
      {
        h: 'What does Meta Verified for WhatsApp Business include, and what does it cost?',
        p: [
          'WhatsApp lists four Meta Verified plans for businesses: Business Standard, Business Plus, Business Premium and Business Max. Each includes a verified badge, impersonation protection and Meta Verified support. Higher plans add more linked devices and verified channels, and Business Plus and above include business broadcasts.',
          'WhatsApp does not publish one price: plans can be limited to some businesses and countries, and it says subscription prices may change. To see whether it is offered to you, and at what price:',
        ],
        list: [
          'Open the WhatsApp Business app.',
          'Go to Settings or Business tools.',
          'Tap Meta Verified. If it is available for your business, the plans and prices are shown there.',
        ],
        p2: [
          'If you are thinking about moving your number to the platform instead, read how the app and the API differ first.',
        ],
        links: [
          { label: 'WhatsApp: about Meta Verified for Business', href: 'https://faq.whatsapp.com/3872729742954601' },
          { label: 'What is the WhatsApp Business API?', path: '/whatsapp-business-api' },
        ],
      },
      {
        h: 'How does BznsFlow help?',
        p: [
          'BznsFlow is a Meta Verified Tech Provider. We connect your number through Meta’s official signup, the account stays owned by your business, and we go through the requirements above with you. The verification decision itself stays with Meta, and we do not promise it.',
        ],
        links: [
          { label: 'About BznsFlow', path: '/about' },
          { label: 'Free audit', path: '/audit' },
        ],
      },
    ],
    faq: [
      {
        q: 'Does the WhatsApp green tick still exist?',
        a: 'The badge still exists, but it is now blue. Meta describes it as a blue checkmark beside an Official Business Account’s name.',
      },
      {
        q: 'Is the WhatsApp green tick free?',
        a: 'For numbers on the WhatsApp Business Platform, you request Official Business Account status in WhatsApp Manager, and Meta lists no fee for it. For WhatsApp Business app accounts, the badge comes with Meta Verified, a paid monthly subscription.',
      },
      {
        q: 'How much does Meta Verified cost on WhatsApp?',
        a: 'It depends on the plan and the country, and WhatsApp says prices may change. Open Settings or Business tools in the WhatsApp Business app and tap Meta Verified to see the plans offered to you.',
      },
      {
        q: 'Why don’t I see Meta Verified in my app?',
        a: 'WhatsApp says the plans may be limited to some businesses and locations. Update the app and check Settings or Business tools; if it is not there, it is not offered to your account yet.',
      },
      {
        q: 'Can a WhatsApp Business app number be verified?',
        a: 'Meta does not grant Official Business Account status to app numbers. They can use the paid Meta Verified subscription where it is available.',
      },
      {
        q: 'When can I reapply after a rejection?',
        a: 'After 30 days from the rejection, according to Meta’s documentation.',
      },
      {
        q: 'Do I need Meta business verification first?',
        a: 'Yes. The business portfolio that owns the number must be verified through Business Verification before you request the badge.',
      },
    ],
  },
};

const templates = {
  path: '/guides/whatsapp-message-templates',
  updatedIso: '2026-12-06',
  schema: 'article',
  related: [
    '/whatsapp-business-api',
    '/guides/whatsapp-api-pricing-oman',
    '/guides/whatsapp-business-verification',
    '/guides/whatsapp-greeting-away-messages',
    '/guides/click-to-whatsapp-ads',
  ],
  ar: {
    crumb: 'قوالب رسائل واتساب',
    seoTitle: 'قوالب رسائل واتساب للأعمال: الأنواع والموافقة وأمثلة | BznsFlow',
    description:
      'دليل قوالب رسائل واتساب: متى تحتاجها، والفرق بين التسويقية والخدمية وقوالب التحقق، وكيف تراجعها Meta، وأشهر أسباب الرفض، مع أمثلة عربية.',
    h1: 'قوالب رسائل واتساب للأعمال: الأنواع والموافقة وأمثلة جاهزة',
    updated: 'آخر تحديث: ٦ ديسمبر ٢٠٢٦',
    lead: 'قالب رسالة واتساب نص تكتبه مسبقاً وتعتمده Meta قبل الإرسال. هو النوع الوحيد من الرسائل الذي يمكن إرساله للعميل خارج نافذة الخدمة (24 ساعة من آخر رسالة منه)، ويُستخدم للتذكيرات والمتابعات والرسائل الجماعية. لكل قالب فئة من ثلاث: تسويقية، أو خدمية، أو للتحقق، والفئة تحدد طريقة احتساب Meta للرسالة. المراجعة قد تستغرق حتى 24 ساعة.',
    facts: [
      'القوالب للأرقام المربوطة بمنصة واتساب للأعمال (واتساب API)',
      'ثلاث فئات: تسويقية (Marketing) وخدمية (Utility) وتحقق (Authentication)',
      'المراجعة آلية مع مراجعة بشرية، وقد تستغرق حتى 24 ساعة',
      'المتغيرات تُكتب بين قوسين مزدوجين مثل {{1}} ويلزم مثال لكل متغير',
      'القالب المرفوض يمكن تعديله وإعادة إرساله أو الاعتراض عليه',
    ],
    sections: [
      {
        h: 'متى أحتاج قالب رسالة؟',
        p: [
          'عندما يراسلك العميل تُفتح نافذة خدمة مدتها 24 ساعة تستطيع خلالها الرد بأي نص. خارج هذه النافذة، أو عندما تبدأ أنت المحادثة، لا يُسمح إلا بقالب معتمد. أمثلة ذلك: تذكير بموعد، أو تأكيد طلب، أو عرض لعملاء وافقوا على استلام رسائلك.',
        ],
        links: [{ label: 'نافذة الـ24 ساعة وواتساب API', path: '/whatsapp-business-api' }],
      },
      {
        h: 'ما الفرق بين القالب التسويقي والخدمي وقالب التحقق؟',
        table: {
          head: ['الفئة', 'تُستخدم لـ', 'مثال'],
          rows: [
            ['تسويقية (Marketing)', 'العروض والإعلانات وإعادة العملاء', 'خصم لنهاية الأسبوع'],
            ['خدمية (Utility)', 'تحديث يخص طلباً أو معاملة بدأها العميل', 'تأكيد موعد أو حالة طلب'],
            ['تحقق (Authentication)', 'رموز التحقق لمرة واحدة', 'رمز دخول إلى حسابك'],
          ],
        },
        p2: [
          'اختر الفئة بأمانة: إن رأت Meta أن قالباً مصنّفاً خدمياً هو في الحقيقة تسويقي، فقد تغيّر فئته. والفئة تؤثر في السعر.',
        ],
        links: [
          {
            label: 'وثائق Meta عن القوالب',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview',
          },
        ],
      },
      {
        h: 'كيف تراجع Meta القوالب، وما أسباب الرفض الشائعة؟',
        p: [
          'تُراجَع القوالب تلقائياً عند إنشائها أو تعديلها، بمزيج من الأنظمة الآلية والمراجعة البشرية، وقد يستغرق القرار حتى 24 ساعة. بعد الموافقة تظهر حالة القالب "نشط" مع تقييم للجودة يتغير حسب تفاعل العملاء. أشهر أسباب الرفض بحسب Meta:',
        ],
        list: [
          'متغيرات بصيغة خاطئة أو غير متسلسلة، أو تحتوي رموزاً مثل # أو $ أو %.',
          'قالب يبدأ أو ينتهي بمتغير، أو فيه متغيرات كثيرة مقارنة بطول النص.',
          'طلب بيانات حساسة مثل رقم البطاقة كاملاً أو رقم الهوية.',
          'محتوى يخالف سياسة التجارة أو سياسة الأعمال في واتساب، أو فيه تهديد للعميل.',
          'قالب مكرر بنفس نص قالب موجود.',
        ],
        links: [
          {
            label: 'شرح Meta لمراجعة القوالب',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review',
          },
        ],
      },
      {
        h: 'مثال توضيحي: قوالب يمكنك البدء منها',
        list: [
          'خدمي: "مرحباً {{1}}، نذكّرك بموعدك يوم {{2}} الساعة {{3}}. للتعديل رد على هذه الرسالة."',
          'خدمي: "تم استلام طلبك رقم {{1}}، وسنبلغك عند تجهيزه. شكراً لاختيارك {{2}}."',
          'تسويقي: "مرحباً {{1}}، عرض هذا الأسبوع: خصم على خدمات الصيانة حتى نهاية الشهر. رد بكلمة نعم لمعرفة التفاصيل."',
        ],
        p2: ['هذه أمثلة للتوضيح فقط. عدّل النص ليناسب نشاطك، وأرفق مثالاً لكل متغير عند الإرسال للمراجعة.'],
      },
      {
        h: 'كيف ترسل القوالب مع BznsFlow؟',
        p: [
          'في كاتاليست ترسل حملات واتساب بالقوالب التي وافقت عليها Meta لعملائك الذين وافقوا على استلامها، وتتابع النتائج من لوحتك. رسوم Meta لكل رسالة منفصلة عن اشتراكك.',
        ],
        links: [
          { label: 'الأسعار', path: '/pricing' },
          { label: 'كيف تعمل ليلى على واتساب', path: '/whatsapp-ai-assistant' },
        ],
      },
    ],
    faq: [
      {
        q: 'كم تستغرق موافقة Meta على القالب؟',
        a: 'قد يستغرق القرار حتى 24 ساعة، ويصلك إشعار في مدير واتساب وبريد إلكتروني لمسؤولي حساب الأعمال.',
      },
      {
        q: 'هل أستطيع إرسال قالب لأي رقم؟',
        a: 'أرسل القوالب فقط لعملاء وافقوا على استلام رسائلك، والتزم بسياسة واتساب لرسائل الأعمال.',
      },
      {
        q: 'ماذا أفعل إذا رُفض القالب؟',
        a: 'عدّل النص وأعد إرساله، أو قدّم اعتراضاً مع مثال للمتغيرات. تقول Meta إن الاعتراض يُراجع خلال 24 ساعة.',
      },
      {
        q: 'هل أحتاج قوالب في تطبيق واتساب للأعمال؟',
        a: 'لا. القوالب المعتمدة خاصة بمنصة واتساب للأعمال (واتساب API). التطبيق له رسائل ترحيب وغياب وردود سريعة.',
      },
    ],
  },
  en: {
    crumb: 'WhatsApp message templates',
    seoTitle: 'WhatsApp message template examples, categories and approval',
    description:
      'A guide to WhatsApp message templates: when you need one, marketing vs utility vs authentication, how Meta reviews them, common rejections and examples.',
    h1: 'WhatsApp message templates: categories, approval and examples',
    updated: 'Updated 6 December 2026',
    lead: 'A WhatsApp message template is text you write in advance and Meta approves before you send it. It is the only kind of message you can send a customer outside the customer service window (24 hours from their last message), so it is what you use for reminders, follow-ups and bulk messages. Every template has one of three categories, marketing, utility or authentication, and the category decides how Meta charges for it. Review can take up to 24 hours.',
    facts: [
      'Templates are for numbers on the WhatsApp Business Platform (the API)',
      'Three categories: marketing, utility and authentication',
      'Review is automated plus human, and can take up to 24 hours',
      'Variables go in double curly brackets like {{1}}, each with a sample value',
      'A rejected template can be edited and resubmitted, or appealed',
    ],
    sections: [
      {
        h: 'When do I need a message template?',
        p: [
          'When a customer messages you, a 24-hour customer service window opens and you can reply with any text. Outside that window, or when you start the conversation, only an approved template is allowed. Examples: an appointment reminder, an order confirmation, or an offer to customers who agreed to hear from you.',
        ],
        links: [{ label: 'The 24-hour window and the WhatsApp API', path: '/whatsapp-business-api' }],
      },
      {
        h: 'Marketing vs utility vs authentication templates: what is the difference?',
        table: {
          head: ['Category', 'Used for', 'Example'],
          rows: [
            ['Marketing', 'Offers, announcements and bringing customers back', 'A weekend discount'],
            [
              'Utility',
              'An update about an order or transaction the customer started',
              'An appointment or order confirmation',
            ],
            ['Authentication', 'One-time verification codes', 'A login code'],
          ],
        },
        p2: [
          'Choose the category honestly: if Meta decides a template filed as utility is really marketing, it can change the category. The category affects the price.',
        ],
        links: [
          {
            label: 'Meta’s template documentation',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview',
          },
        ],
      },
      {
        h: 'How does Meta review templates, and why are they rejected?',
        p: [
          'Templates are reviewed automatically when you create or edit them, by a mix of automated systems and human review, and a decision can take up to 24 hours. Once approved, a template shows as active with a quality rating that changes with customer feedback. The most common rejection reasons, according to Meta:',
        ],
        list: [
          'Variables with the wrong format, out of sequence, or containing characters such as #, $ or %.',
          'A template that starts or ends with a variable, or has too many variables for its length.',
          'Asking for sensitive identifiers, such as a full card number or a national ID number.',
          'Content that breaks WhatsApp’s Commerce or Business policy, or threatens the customer.',
          'A duplicate of an existing template’s wording.',
        ],
        links: [
          {
            label: 'Meta’s template review guide',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review',
          },
        ],
      },
      {
        h: 'Illustrative examples: templates to start from',
        list: [
          'Utility: "Hi {{1}}, a reminder of your appointment on {{2}} at {{3}}. Reply to this message to change it."',
          'Utility: "We have received your order {{1}} and will let you know when it is ready. Thank you for choosing {{2}}."',
          'Marketing: "Hi {{1}}, this week’s offer: a discount on maintenance services until the end of the month. Reply YES for details."',
        ],
        p2: [
          'These are examples only. Adapt the wording to your business, and add a sample value for each variable when you submit it for review.',
        ],
      },
      {
        h: 'How do you send templates with BznsFlow?',
        p: [
          'In Catalyst you send WhatsApp campaigns with Meta-approved templates to customers who agreed to receive them, and follow the results in your dashboard. Meta’s per-message charges are separate from your plan.',
        ],
        links: [
          { label: 'Pricing', path: '/pricing' },
          { label: 'How Layla works on WhatsApp', path: '/whatsapp-ai-assistant' },
        ],
      },
    ],
    faq: [
      {
        q: 'How long does Meta take to approve a template?',
        a: 'A decision can take up to 24 hours. You get a notification in WhatsApp Manager and an email to your business account admins.',
      },
      {
        q: 'Can I send a template to any number?',
        a: 'Send templates only to customers who agreed to receive your messages, and follow the WhatsApp Business Messaging Policy.',
      },
      {
        q: 'What should I do if a template is rejected?',
        a: 'Edit it and resubmit, or file an appeal with sample values. Meta says appeals are reviewed within 24 hours.',
      },
      {
        q: 'Do I need templates in the WhatsApp Business app?',
        a: 'No. Approved templates are for the WhatsApp Business Platform (the API). The app has greeting messages, away messages and quick replies instead.',
      },
    ],
  },
};

/** The guide pages by slug. */
export const GUIDE_PAGES = {
  'click-to-whatsapp-ads': clickToWhatsappAds,
  'whatsapp-business-verification': verification,
  'whatsapp-message-templates': templates,
  'whatsapp-greeting-away-messages': greeting,
  'whatsapp-api-pricing-oman': pricingOman,
  'ramadan-eid-away-messages': ramadanEid,
};

/** The hub page. */
export const GUIDES_HUB = {
  path: '/guides',
  updatedIso: '2026-12-21',
  schema: 'collection',
  children: GUIDE_SLUGS.map(slug => `/guides/${slug}`),
  related: ['/whatsapp-link-generator', '/whatsapp-business-api', '/whatsapp-ai-assistant'],
  ar: {
    crumb: 'أدلة واتساب للأعمال',
    seoTitle: 'أدلة واتساب للأعمال بالعربي: التوثيق والقوالب والردود | BznsFlow',
    description:
      'أدلة عملية بالعربي لأصحاب الأنشطة في عُمان والخليج: توثيق واتساب، وأسعار واتساب API في عُمان، وقوالب الرسائل، ورسائل الغياب في رمضان والعيد.',
    h1: 'أدلة واتساب للأعمال',
    updated: 'آخر تحديث: ٢١ ديسمبر ٢٠٢٦',
    lead: 'أدلة قصيرة تجيب عن أسئلة يطرحها أصحاب الأنشطة في عُمان والخليج عن واتساب للأعمال. كل دليل يبدأ بالجواب، ويعتمد على وثائق Meta وواتساب الرسمية، ويذكر تاريخ آخر تحديث.',
    sections: [
      {
        h: 'من أين أبدأ؟',
        p: [
          'إن كنت تستخدم تطبيق واتساب للأعمال اليوم، ابدأ برسائل الترحيب والغياب ورابط واتساب مباشر. وإن كنت تفكر في ربط رقمك بنظام أو مساعد ذكي، اقرأ شرح واتساب API ثم دليل القوالب.',
        ],
        links: [
          { label: 'أنشئ رابط واتساب ورمز QR', path: '/whatsapp-link-generator' },
          { label: 'ما هو واتساب API؟', path: '/whatsapp-business-api' },
          { label: 'أسعار رسائل واتساب API في عُمان', path: '/guides/whatsapp-api-pricing-oman' },
          { label: 'رسائل غياب رمضان والعيد', path: '/guides/ramadan-eid-away-messages' },
        ],
      },
    ],
    faq: [
      {
        q: 'من يكتب هذه الأدلة؟',
        a: 'فريق BznsFlow، وهو مزوّد تقني موثّق من Meta في عُمان. نراجع كل معلومة مع وثائق Meta وواتساب الرسمية ونذكر تاريخ المراجعة.',
      },
    ],
  },
  en: {
    crumb: 'WhatsApp Business guides',
    seoTitle: 'WhatsApp Business guides: verification, templates, replies',
    description:
      'Practical WhatsApp Business guides for owners in Oman and the GCC: verification, API pricing in Oman, templates, and away messages for Ramadan and Eid.',
    h1: 'WhatsApp Business guides',
    updated: 'Updated 21 December 2026',
    lead: 'Short guides that answer the questions business owners in Oman and the GCC ask about WhatsApp Business. Each one opens with the answer, is based on Meta’s and WhatsApp’s official documentation, and shows when it was last updated.',
    sections: [
      {
        h: 'Where should I start?',
        p: [
          'If you use the WhatsApp Business app today, start with greeting and away messages and a direct WhatsApp link. If you are thinking about connecting your number to a system or an AI assistant, read the WhatsApp API explainer and then the templates guide.',
        ],
        links: [
          { label: 'Create a WhatsApp link and QR code', path: '/whatsapp-link-generator' },
          { label: 'What is the WhatsApp Business API?', path: '/whatsapp-business-api' },
          { label: 'WhatsApp API pricing in Oman', path: '/guides/whatsapp-api-pricing-oman' },
          { label: 'Ramadan and Eid away messages', path: '/guides/ramadan-eid-away-messages' },
        ],
      },
    ],
    faq: [
      {
        q: 'Who writes these guides?',
        a: 'The BznsFlow team, a Meta Verified Tech Provider in Oman. We check every fact against Meta’s and WhatsApp’s official documentation and show the review date.',
      },
    ],
  },
};
