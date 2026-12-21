// /guides/click-to-whatsapp-ads (2026-12-06). Demand: Google autocomplete (gl=om) returns
// full lists for "اعلانات واتساب" and "click to whatsapp ads". Facts checked on 2026-12-06
// against developers.facebook.com/documentation/business-messaging/whatsapp/pricing:
// per-message pricing since 2025-07-01; users are never charged for messages they send;
// the free entry point (FEP) window: a user who messages from a click-to-WhatsApp ad on
// the Android or iOS app opens a customer service window, and the business's reply inside
// it is free and opens an FEP window of up to 7 days in which marketing, utility,
// authentication and service messages are free (Meta Business Agent messages are not);
// desktop and web are not supported; Oman (968) is its own market on the rate card;
// 1,000 free service messages per number per month since 2026-10-01. Ad spend itself is
// billed by Meta Ads separately. No reply-time or conversion claim is made.
// Ad cost section added 2026-12-21 (Search Console: "whatsapp ad cost"). Checked that day:
// whatsappbusiness.com/products/create-ads-that-click-to-whatsapp (Ads Manager, set your
// budget, run at least seven days) and the Marketing API docs (daily or lifetime budget,
// lifetime needs an end time). No ad price is quoted.
// Ad-context FAQ: developers.facebook.com .../webhooks/reference/messages/text, the `referral` object
// ("only included if message sent via a Click to WhatsApp ad": source_id, headline, body, image_url or
// video_url, ctwa_clid). Cloud API only; nothing is claimed for the app.
export default {
  path: '/guides/click-to-whatsapp-ads',
  updatedIso: '2026-12-21',
  schema: 'article',
  related: [
    '/guides/whatsapp-api-pricing-oman',
    '/whatsapp-ai-assistant',
    '/guides/whatsapp-message-templates',
    '/whatsapp-link-generator',
    '/pricing',
  ],
  ar: {
    crumb: 'إعلانات واتساب',
    seoTitle: 'إعلانات واتساب: كم تكلّف وكيف تعمل ومتى تصبح الرسائل مجانية؟',
    description:
      'كم تكلّف إعلانات النقر إلى واتساب، وكيف تنشئها على فيسبوك وإنستغرام، ومتى تجعل Meta ردودك على واتساب مجانية لمدة تصل إلى 7 أيام.',
    h1: 'إعلانات واتساب: كيف تعمل، ومتى تصبح رسائلك مجانية؟',
    updated: 'آخر تحديث: ٢١ ديسمبر ٢٠٢٦',
    lead: 'إعلانات النقر إلى واتساب (Click to WhatsApp) إعلانات على فيسبوك وإنستغرام يفتح زرها محادثة واتساب مع نشاطك مباشرة. تدفع لـMeta ثمن الإعلان نفسه، أما الرسائل فلها ميزة: إذا راسلك العميل من الإعلان عبر تطبيق الهاتف ورددت عليه خلال 24 ساعة، فردّك مجاني ويفتح نافذة دخول مجانية تصل إلى 7 أيام لا تحتسب فيها Meta رسائلك إليه. هذه الميزة لأرقام منصة واتساب للأعمال (واتساب API).',
    facts: [
      'الإعلان يظهر في فيسبوك وإنستغرام، وزره يفتح محادثة واتساب',
      'ثمن الإعلان يُدفع لـMeta بشكل منفصل عن رسائل واتساب',
      'ردّك خلال 24 ساعة على رسالة من الإعلان مجاني ويفتح نافذة تصل إلى 7 أيام',
      'الميزة تعمل عندما يراسلك العميل من تطبيق واتساب على الهاتف، لا من الويب',
      'لعُمان سعر خاص بها في جدول أسعار Meta خارج هذه النافذة',
    ],
    sections: [
      {
        h: 'كيف تعمل إعلانات النقر إلى واتساب؟',
        list: [
          'اربط رقم واتساب نشاطك بصفحة فيسبوك من إعدادات الصفحة.',
          'في مدير الإعلانات (Ads Manager) اختر واتساب مكاناً للمحادثة، واكتب رسالة ترحيب أو أسئلة جاهزة تظهر للعميل.',
          'يضغط العميل على الإعلان فتُفتح محادثة واتساب مع رقمك، ويكتب رسالته الأولى.',
          'ترد أنت أو مساعدك على المحادثة من واتساب.',
        ],
        p2: [
          'أسماء الخطوات في مدير الإعلانات تتغير من وقت لآخر، لكن الفكرة واحدة: الإعلان وجهته محادثة واتساب بدلاً من موقع أو نموذج.',
        ],
      },
      {
        h: 'كم تكلّف إعلانات النقر إلى واتساب؟',
        p: [
          'لا يوجد سعر ثابت. أنت تحدد الميزانية في مدير الإعلانات (Ads Manager)، يومية أو ميزانية إجمالية بتاريخ انتهاء، وتحاسبك Meta على الإعلان عبر Meta Ads. تكلفة كل محادثة تختلف حسب جمهورك وإعلانك، فابدأ بميزانية صغيرة وقارن الحملات بعدد الاستفسارات التي تجلبها.',
          'التكلفة من جزأين:',
        ],
        list: [
          'الإعلان: ميزانيتك، وتحاسبك عليها Meta Ads.',
          'الرسائل: العميل لا يدفع شيئاً ليراسلك. ردودك مجانية داخل النافذة المشروحة أدناه، وخارجها تحتسب Meta كل رسالة على منصة واتساب للأعمال.',
        ],
        p2: ['توصي واتساب بتشغيل الإعلان سبعة أيام على الأقل للحصول على أفضل نتيجة.'],
        links: [
          {
            label: 'واتساب: إنشاء إعلانات النقر إلى واتساب',
            href: 'https://whatsappbusiness.com/products/create-ads-that-click-to-whatsapp/',
          },
        ],
      },
      {
        h: 'متى تكون رسائل واتساب مجانية بعد الإعلان؟',
        p: [
          'تحتسب Meta رسائل منصة واتساب للأعمال لكل رسالة، ولا تحتسب أبداً الرسائل التي يرسلها العميل إليك. وتشرح Meta في صفحة الأسعار ما يحدث بعد إعلان النقر إلى واتساب:',
        ],
        list: [
          'يراسلك العميل من الإعلان عبر تطبيق واتساب على أندرويد أو آيفون، فتُفتح نافذة خدمة مدتها 24 ساعة.',
          'إذا رددت داخل هذه النافذة، فلا يُحتسب ردّك، ويفتح نافذة دخول مجانية (Free Entry Point) قد تبقى مفتوحة حتى 7 أيام.',
          'خلال هذه النافذة لا تحتسب Meta الرسائل التسويقية أو الخدمية أو رسائل التحديث أو التحقق التي ترسلها لهذا العميل.',
        ],
        p2: [
          'الشرط الأساسي هو الرد داخل نافذة الـ24 ساعة. الاستفسار الذي يُترك دون رد يُفقدك هذه الميزة، وقد يُفقدك العميل نفسه.',
        ],
        links: [
          {
            label: 'صفحة أسعار Meta لواتساب',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
          },
        ],
      },
      {
        h: 'كم تكلّف رسائل واتساب خارج هذه النافذة؟',
        p: [
          'خارج النافذة المجانية تحتسب Meta كل رسالة حسب فئتها وحسب بلد رقم العميل، ولعُمان سعر خاص بها في جدول الأسعار. منذ 1 أكتوبر 2026 يحصل كل رقم على 1,000 رسالة خدمة مجانية شهرياً، ثم تُحتسب الرسائل بعدها. راجع جدول Meta للأرقام الحالية لأنها تتغير.',
        ],
        links: [
          { label: 'ما هو واتساب API؟', path: '/whatsapp-business-api' },
          { label: 'قوالب رسائل واتساب', path: '/guides/whatsapp-message-templates' },
        ],
      },
      {
        h: 'كيف تستفيد من كل محادثة يجلبها الإعلان؟',
        p: [
          'الإعلان يجلب المحادثة، لكن النتيجة تعتمد على ما يحدث بعدها: هل رد أحد؟ وهل سُئل العميل عن طلبه وميزانيته وموقعه؟ وهل وصلتك تفاصيله لتكمل البيع؟',
          'ليلى ترد على استفسارات واتساب من المعلومات التي تعتمدها، وتسأل أسئلة التأهيل التي تحددها، ثم تسلّمك المحادثة مع تفاصيل العميل. وإن أردت أن تعرف من أي إعلان جاء العميل، استخدم رابط واتساب برسالة جاهزة مختلفة لكل حملة.',
        ],
        links: [
          { label: 'كيف ترد ليلى على واتساب', path: '/whatsapp-ai-assistant' },
          { label: 'أنشئ رابط واتساب برسالة جاهزة', path: '/whatsapp-link-generator' },
        ],
      },
    ],
    faq: [
      {
        q: 'هل إعلانات واتساب مجانية؟',
        a: 'لا. ثمن الإعلان يُدفع لـMeta. لكن ردّك على العميل الذي راسلك من الإعلان خلال 24 ساعة مجاني، ويفتح نافذة تصل إلى 7 أيام لا تُحتسب فيها رسائلك إليه.',
      },
      {
        q: 'كم سعر إعلان واتساب؟',
        a: 'أنت تحدد الميزانية في مدير الإعلانات، يومية أو للحملة كاملة، ولا يوجد سعر ثابت. رسائل واتساب تُحتسب منفصلة، والردود داخل نافذة الدخول المجانية لا تكلّف شيئاً.',
      },
      {
        q: 'هل تعمل النافذة المجانية إذا راسلني العميل من واتساب ويب؟',
        a: 'لا. بحسب Meta، تعمل عندما يراسلك العميل من تطبيق واتساب على أندرويد أو آيفون فقط.',
      },
      {
        q: 'هل أحتاج واتساب API لإعلانات النقر إلى واتساب؟',
        a: 'يمكن توجيه الإعلان إلى رقم تطبيق واتساب للأعمال أيضاً. أما احتساب الرسائل والنافذة المجانية فخاصان بمنصة واتساب للأعمال (واتساب API).',
      },
      {
        q: 'هل أستطيع معرفة الإعلان أو المنتج الذي رآه العميل قبل أن يراسلني؟',
        a: 'على منصة واتساب للأعمال (واتساب API) نعم. عندما يراسلك العميل من إعلان النقر إلى واتساب، ترسل Meta مع رسالته تفاصيل الإعلان: رقمه وعنوانه ونصه ورابط صورته أو الفيديو. والنظام المبني على الـAPI، مثل صندوق محادثات أو مساعد ذكي، يستطيع أن يعرض لفريقك المنتج الذي رآه العميل.',
      },
      {
        q: 'كيف أعرف أي إعلان جاء منه العميل؟',
        a: 'اكتب رسالة ترحيب أو رسالة جاهزة مختلفة لكل حملة، فتعرف من أول رسالة من أين وصل العميل.',
      },
    ],
  },
  en: {
    crumb: 'Click-to-WhatsApp ads',
    seoTitle: 'Click-to-WhatsApp ads: cost, setup and the free 7-day window',
    description:
      'What click-to-WhatsApp ads cost, how to set them up on Facebook and Instagram, and when Meta makes your WhatsApp replies free for up to 7 days.',
    h1: 'Click-to-WhatsApp ads: how they work, and when messages are free',
    updated: 'Updated 21 December 2026',
    lead: 'Click-to-WhatsApp ads are Facebook and Instagram ads whose button opens a WhatsApp chat with your business. You pay Meta for the ad itself, and the messages get a benefit: if a customer messages you from the ad on the phone app and you reply within 24 hours, your reply is free and opens a free entry point window of up to 7 days in which Meta does not charge for your messages to them. The benefit applies to numbers on the WhatsApp Business Platform (the API).',
    facts: [
      'The ad runs on Facebook and Instagram, and its button opens a WhatsApp chat',
      'You pay Meta for the ad separately from WhatsApp messages',
      'Replying within 24 hours to a message from the ad is free and opens a window of up to 7 days',
      'It applies when the customer messages from the WhatsApp phone app, not the web',
      'Outside that window, Oman has its own rate on Meta’s rate card',
    ],
    sections: [
      {
        h: 'How do click-to-WhatsApp ads work?',
        list: [
          'Link your business’s WhatsApp number to your Facebook Page in the Page settings.',
          'In Ads Manager, choose WhatsApp as where conversations happen, and write a greeting or ready-made questions for the customer.',
          'The customer taps the ad, a WhatsApp chat with your number opens, and they send the first message.',
          'You or your assistant reply in WhatsApp.',
        ],
        p2: [
          'Step names in Ads Manager change from time to time, but the idea is the same: the ad’s destination is a WhatsApp chat instead of a website or a form.',
        ],
      },
      {
        h: 'How much do click-to-WhatsApp ads cost?',
        p: [
          'There is no fixed price. You choose the budget in Ads Manager, either a daily budget or a lifetime budget with an end date, and Meta bills the ad through Meta Ads. What each chat ends up costing varies with your audience and your ad, so start small and compare campaigns by the inquiries they bring.',
          'The cost has two parts:',
        ],
        list: [
          'The ad: your budget, billed by Meta Ads.',
          'The messages: customers never pay to message you. Your replies are free inside the window explained below; outside it, Meta charges per message on the WhatsApp Business Platform.',
        ],
        p2: ['WhatsApp recommends running an ad for at least seven days for best results.'],
        links: [
          {
            label: 'WhatsApp: create ads that click to WhatsApp',
            href: 'https://whatsappbusiness.com/products/create-ads-that-click-to-whatsapp/',
          },
        ],
      },
      {
        h: 'When are WhatsApp messages free after an ad?',
        p: [
          'Meta charges per message on the WhatsApp Business Platform, and never for messages a customer sends you. Meta’s pricing page explains what happens after a click-to-WhatsApp ad:',
        ],
        list: [
          'The customer messages you from the ad in the WhatsApp app on Android or iPhone, which opens a 24-hour customer service window.',
          'If you reply inside that window, your reply is not charged and opens a free entry point window that can stay open for up to 7 days.',
          'While it is open, Meta does not charge for the marketing, utility, authentication or service messages you send that customer.',
        ],
        p2: [
          'The key condition is replying inside the 24-hour window. An inquiry left unanswered loses the free window, and can lose the customer too.',
        ],
        links: [
          {
            label: 'Meta’s WhatsApp pricing page',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
          },
        ],
      },
      {
        h: 'What do WhatsApp messages cost outside that window?',
        p: [
          'Outside the free window, Meta charges each message by its category and the country of the customer’s number, and Oman has its own rate on the rate card. Since 1 October 2026 every number gets 1,000 free service messages a month, and messages after that are charged. Check Meta’s rate card for current figures, because they change.',
        ],
        links: [
          { label: 'What is the WhatsApp Business API?', path: '/whatsapp-business-api' },
          { label: 'WhatsApp message templates', path: '/guides/whatsapp-message-templates' },
        ],
      },
      {
        h: 'How do you make the most of every chat an ad brings?',
        p: [
          'The ad brings the chat, but the result depends on what happens next: did someone reply, was the customer asked what they want, their budget and their location, and did their details reach you so you can close the sale?',
          'Layla replies to WhatsApp inquiries from the facts you approve, asks the qualifying questions you set, and hands you the chat with the customer’s details. To know which ad a customer came from, use a WhatsApp link with a different pre-filled message for each campaign.',
        ],
        links: [
          { label: 'How Layla answers on WhatsApp', path: '/whatsapp-ai-assistant' },
          { label: 'Create a WhatsApp link with a message', path: '/whatsapp-link-generator' },
        ],
      },
    ],
    faq: [
      {
        q: 'Are click-to-WhatsApp ads free?',
        a: 'No. You pay Meta for the ad. But replying within 24 hours to a customer who messaged you from the ad is free, and opens a window of up to 7 days in which your messages to them are not charged.',
      },
      {
        q: 'How much does a WhatsApp ad cost?',
        a: 'There is no fixed price: you set the budget yourself in Ads Manager, daily or for the whole campaign. WhatsApp messages are billed separately, and replies inside the free entry point window cost nothing.',
      },
      {
        q: 'Does the free window apply if the customer uses WhatsApp Web?',
        a: 'No. According to Meta, it applies only when the customer messages you from the WhatsApp app on Android or iPhone.',
      },
      {
        q: 'Do I need the WhatsApp API for click-to-WhatsApp ads?',
        a: 'An ad can also point to a WhatsApp Business app number. Per-message charges and the free entry point window are part of the WhatsApp Business Platform (the API).',
      },
      {
        q: 'Can I see which ad or product a customer saw before messaging me?',
        a: 'On the WhatsApp Business Platform (the API), yes. When a customer messages you from a click-to-WhatsApp ad, Meta sends the ad’s details with their message: its ID, headline, text and image or video link. A system built on the API, such as a shared inbox or an AI assistant, can show your team which product the customer saw.',
      },
      {
        q: 'How do I know which ad a customer came from?',
        a: 'Write a different greeting or pre-filled message for each campaign, so the first message tells you where the customer came from.',
      },
    ],
  },
};
