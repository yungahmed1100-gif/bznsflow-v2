// /whatsapp-business-api — the definitional cluster ("ما هو واتساب api", "سعر واتساب api",
// "whatsapp api oman", "whatsapp business api vs app"). Meta facts checked 2026-12-05
// against developers.facebook.com: pricing (per-message; service messages charged
// again from 2026-10-01 after a monthly free tier), the 24-hour customer service
// window, and coexistence via Embedded Signup. Prices are not quoted: Meta's page
// is linked instead, because Meta changes them. BznsFlow's Tech Provider status:
// vault Resources/Tech-Stack (verified 2026-09-16).
// Three-way comparison added 2026-12-21 (Search Console: "difference between WhatsApp,
// WhatsApp Business and the API"). Checked faq.whatsapp.com/487873433380321: Messenger is
// for personal communication, the Business app for customers, free to download.
export default {
  path: '/whatsapp-business-api',
  updatedIso: '2026-12-21',
  schema: 'article',
  related: [
    '/guides/whatsapp-api-pricing-oman',
    '/whatsapp-ai-assistant',
    '/pricing',
    '/guides/whatsapp-message-templates',
    '/guides/whatsapp-business-verification',
    '/guides/click-to-whatsapp-ads',
    '/compare',
  ],
  ar: {
    crumb: 'ما هو واتساب API؟',
    seoTitle: 'ما هو واتساب API للأعمال؟ الفرق والسعر والربط | BznsFlow',
    description:
      'شرح مبسّط لواتساب API: الفرق عن واتساب العادي وتطبيق الأعمال، ونافذة الـ24 ساعة، وكيف تحتسب Meta الرسائل، وكيف تربط رقمك في عُمان.',
    h1: 'ما هو واتساب API للأعمال، ومتى تحتاجه؟',
    updated: 'آخر تحديث: ٢١ ديسمبر ٢٠٢٦',
    lead: 'واتساب API (منصة WhatsApp Business، وتُسمّى Cloud API) هي الطريقة الرسمية من Meta لربط رقم واتساب للأعمال ببرنامج أو نظام، بدل الرد يدوياً من التطبيق. تحتاجها عندما تريد أن يرد مساعد ذكي أو نظام على عملائك، أو أن يعمل عدة أشخاص على نفس الرقم، أو أن تُحفظ المحادثات في سجل عملاء. لا يوجد "تحميل" لواتساب API: يتم الربط عبر مزوّد معتمد من Meta.',
    facts: [
      'تطبيق واتساب للأعمال مجاني ويُدار يدوياً من الهاتف',
      'واتساب API يربط الرقم ببرنامج عبر Meta مباشرة أو عبر مزوّد معتمد',
      'الرد الحر مسموح خلال 24 ساعة من آخر رسالة للعميل فقط',
      'خارج هذه النافذة يلزم قالب رسالة توافق عليه Meta',
      'تحتسب Meta رسومها لكل رسالة حسب نوعها والبلد',
    ],
    sections: [
      {
        h: 'ما الفرق بين واتساب العادي وتطبيق واتساب للأعمال وواتساب API؟',
        table: {
          head: ['', 'واتساب العادي', 'تطبيق واتساب للأعمال', 'واتساب API'],
          rows: [
            ['مصمّم لـ', 'المحادثات الشخصية', 'التواصل مع العملاء', 'ربط رقم النشاط ببرنامج'],
            ['طريقة الاستخدام', 'تطبيق على الهاتف أو الويب', 'تطبيق على الهاتف أو الويب', 'ربط بنظام أو برنامج'],
            ['ملف النشاط التجاري', 'لا', 'نعم', 'نعم'],
            ['الرد', 'يدوي', 'يدوي، مع ترحيب وغياب وردود سريعة ثابتة', 'آلي أو يدوي من لوحة النظام'],
            ['ربط مساعد ذكي خاص بنشاطك', 'لا', 'لا', 'نعم، عبر مزوّد يبني عليه'],
            ['التكلفة من Meta', 'مجاني', 'مجاني', 'رسوم لكل رسالة حسب النوع والبلد'],
            ['الإعداد', 'تنزيل التطبيق', 'تنزيل تطبيق منفصل', 'تسجيل عبر Meta أو مزوّد معتمد'],
          ],
        },
        p2: [
          'تذكر واتساب أن التطبيق العادي مصمّم للتواصل الشخصي، وتطبيق الأعمال للتواصل مع العملاء. التطبيق مناسب عندما يرد شخص واحد على عدد محدود من الرسائل. واتساب API مناسب عندما تريد أن يُرد على كل استفسار بنفس الجودة، وأن تبقى البيانات منظّمة.',
        ],
        links: [{ label: 'رسالة الترحيب والغياب في تطبيق الأعمال', path: '/guides/whatsapp-greeting-away-messages' }],
      },
      {
        h: 'ما هي نافذة الـ24 ساعة في واتساب؟',
        p: [
          'عندما يراسلك العميل تبدأ نافذة خدمة مدتها 24 ساعة، وتتجدّد كلما كتب مرة أخرى. خلال هذه النافذة يمكنك أنت أو نظامك الرد بأي رسالة حرة. بعد انتهائها لا يمكن إرسال إلا قالب رسالة وافقت عليه Meta مسبقاً، مثل تذكير بموعد أو متابعة.',
          'لهذا تهم سرعة الرد: الاستفسار الذي يُرد عليه داخل النافذة يمكن متابعته بحرية، أما الذي يُترك حتى تنتهي فيحتاج قالباً معتمداً.',
        ],
      },
      {
        h: 'كم سعر واتساب API؟',
        p: [
          'تحتسب Meta رسومها لكل رسالة، ويختلف السعر حسب نوع الرسالة (تسويقية، أو خدمية، أو للتحقق) وحسب بلد رقم العميل. منذ 1 أكتوبر 2026 عادت Meta لاحتساب رسائل الخدمة بعد حصة مجانية شهرية لكل رقم. لأن Meta تغيّر أسعارها، راجع صفحة الأسعار الرسمية لديها للأرقام الحالية.',
          'هذه الرسوم منفصلة عن سعر أي مزوّد. في BznsFlow نوضّح لك كيف تنطبق رسوم Meta على رقمك قبل البدء، واشتراك كاتاليست نفسه بسعر ثابت.',
        ],
        links: [
          {
            label: 'أسعار Meta الرسمية لواتساب',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
          },
          { label: 'أسعار رسائل واتساب API في عُمان بالتفصيل', path: '/guides/whatsapp-api-pricing-oman' },
          { label: 'أسعار BznsFlow', path: '/pricing' },
        ],
      },
      {
        h: 'هل أستطيع الاستمرار في استخدام تطبيق واتساب للأعمال بعد الربط؟',
        p: [
          'توفّر Meta ميزة تُسمّى التعايش (Coexistence) تتيح استخدام الرقم في التطبيق وفي واتساب API معاً، بشروط منها إصدار حديث من التطبيق، وبعض القيود مثل فصل الأجهزة المرتبطة. ليست كل الحالات متشابهة، لذلك نؤكد معك في التدقيق المجاني الطريقة المناسبة لرقمك قبل أي ربط.',
        ],
      },
      {
        h: 'كيف يُربط رقمك في عُمان عبر BznsFlow؟',
        p: [
          'BznsFlow مزوّد تقني موثّق من Meta (Meta Verified Tech Provider) منذ سبتمبر 2026. يتم الربط عبر تسجيل Meta الرسمي (Embedded Signup): تسجّل الدخول بحساب فيسبوك الخاص بنشاطك، وتختار الرقم، ويبقى الحساب ملكاً لنشاطك. بعدها تعتمد معلوماتك وتبدأ ليلى بالرد.',
        ],
        links: [
          { label: 'كيف ترد ليلى على واتساب', path: '/whatsapp-ai-assistant' },
          { label: 'عن BznsFlow', path: '/about' },
        ],
      },
    ],
    faq: [
      {
        q: 'ما هو واتساب API؟',
        a: 'هو الطريقة الرسمية من Meta لربط رقم واتساب للأعمال ببرنامج أو نظام، ليرد مساعد ذكي أو فريق كامل على العملاء من لوحة واحدة.',
      },
      {
        q: 'ما الفرق بين واتساب وواتساب للأعمال؟',
        a: 'واتساب العادي مصمّم للمحادثات الشخصية. واتساب للأعمال تطبيق مجاني منفصل للتواصل مع العملاء، فيه ملف للنشاط وأدوات مثل رسالة الترحيب ورسالة الغياب والردود السريعة.',
      },
      {
        q: 'هل واتساب API مجاني؟',
        a: 'لا. تطبيق واتساب للأعمال مجاني، أما واتساب API فتحتسب Meta رسوماً لكل رسالة حسب نوعها والبلد، مع حصة مجانية شهرية لرسائل الخدمة.',
      },
      {
        q: 'هل يعمل واتساب API في عُمان؟',
        a: 'نعم. يمكن ربط أرقام واتساب للأعمال في عُمان بواتساب API عبر Meta أو مزوّد معتمد.',
      },
      {
        q: 'هل يمكن إرسال رسائل جماعية عبر واتساب API؟',
        a: 'يمكن إرسال قوالب معتمدة من Meta للعملاء الذين وافقوا على استلامها، وتُحتسب كرسائل تسويقية أو خدمية حسب نوعها.',
      },
    ],
  },
  en: {
    crumb: 'What is the WhatsApp Business API?',
    seoTitle: 'WhatsApp vs Business app vs Business API: differences, cost',
    description:
      'A plain guide to the WhatsApp Business API: how it differs from WhatsApp and the Business app, the 24-hour window, Meta’s charges and Oman setup.',
    h1: 'What is the WhatsApp Business API, and when do you need it?',
    updated: 'Updated 21 December 2026',
    lead: 'The WhatsApp Business API (Meta’s WhatsApp Business Platform, also called the Cloud API) is Meta’s official way to connect a WhatsApp Business number to software instead of replying by hand in the app. You need it when you want an AI assistant or a system to answer customers, several people to work from one number, or conversations saved as customer records. There is nothing to download: you connect through Meta or a Meta-approved provider.',
    facts: [
      'The WhatsApp Business app is free and run by hand from a phone',
      'The API connects the number to software, through Meta or an approved provider',
      'Free-form replies are allowed only within 24 hours of the customer’s last message',
      'Outside that window you need a message template approved by Meta',
      'Meta charges per message, by message type and country',
    ],
    sections: [
      {
        h: 'WhatsApp vs WhatsApp Business app vs WhatsApp Business API: what is the difference?',
        table: {
          head: ['', 'WhatsApp', 'WhatsApp Business app', 'WhatsApp Business API'],
          rows: [
            ['Built for', 'Personal chats', 'Talking to customers', 'Connecting a business number to software'],
            [
              'How you use it',
              'An app on your phone or the web',
              'An app on your phone or the web',
              'Connected to a system or software',
            ],
            ['Business profile', 'No', 'Yes', 'Yes'],
            [
              'Replies',
              'By hand',
              'By hand, with fixed greeting, away and quick replies',
              'Automatic or by hand from a dashboard',
            ],
            ['Connect your own AI assistant', 'No', 'No', 'Yes, through a provider that builds on it'],
            ['Meta’s cost', 'Free', 'Free', 'Per message, by type and country'],
            ['Setup', 'Download the app', 'Download a separate app', 'Sign up through Meta or an approved provider'],
          ],
        },
        p2: [
          'WhatsApp says regular WhatsApp is built for personal communication and the Business app for talking to customers. The app suits one person answering a modest number of messages. The API suits a business that wants every inquiry answered to the same standard, with the data kept organised.',
        ],
        links: [
          { label: 'Greeting and away messages in the Business app', path: '/guides/whatsapp-greeting-away-messages' },
        ],
      },
      {
        h: 'What is the WhatsApp 24-hour window?',
        p: [
          'When a customer messages you, a 24-hour customer service window opens, and it resets every time they write again. Inside the window you or your system can send any free-form reply. Once it closes, you can only send a template Meta has approved in advance, such as an appointment reminder or a follow-up.',
          'That is why reply speed matters: an inquiry answered inside the window can be followed up freely, while one left until the window closes needs an approved template.',
        ],
      },
      {
        h: 'How much does the WhatsApp Business API cost?',
        p: [
          'Meta charges per message, and the rate depends on the message category (marketing, utility, authentication or service) and the country of the customer’s number. Since 1 October 2026 Meta has charged for service messages again, after a monthly free allowance per number. Meta changes its rates, so check its official pricing page for current figures.',
          'These charges are separate from any provider’s price. At BznsFlow we explain how Meta’s charges apply to your number before you start, and the Catalyst plan itself has a fixed price.',
        ],
        links: [
          {
            label: 'Meta’s official WhatsApp pricing',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
          },
          { label: 'WhatsApp API pricing in Oman, per message', path: '/guides/whatsapp-api-pricing-oman' },
          { label: 'BznsFlow pricing', path: '/pricing' },
        ],
      },
      {
        h: 'Can I keep using the WhatsApp Business app after connecting?',
        p: [
          'Meta offers a feature called coexistence that lets a number be used in the app and the API at the same time. It has conditions, including a recent app version, and some limits, such as linked companion devices being disconnected. Not every case is the same, so on the free audit we confirm the right route for your number before anything is connected.',
        ],
      },
      {
        h: 'How does BznsFlow connect your number in Oman?',
        p: [
          'BznsFlow has been a Meta Verified Tech Provider since September 2026. Numbers are connected through Meta’s official Embedded Signup: you sign in with your business’s Facebook account and choose the number, and the account stays owned by your business. Then you approve your facts and Layla starts replying.',
        ],
        links: [
          { label: 'How Layla answers on WhatsApp', path: '/whatsapp-ai-assistant' },
          { label: 'About BznsFlow', path: '/about' },
        ],
      },
    ],
    faq: [
      {
        q: 'What is the WhatsApp Business API?',
        a: 'It is Meta’s official way to connect a WhatsApp Business number to software, so an AI assistant or a whole team can answer customers from one dashboard.',
      },
      {
        q: 'What is the difference between WhatsApp and WhatsApp Business?',
        a: 'WhatsApp is built for personal chats. WhatsApp Business is a separate free app for talking to customers, with a business profile and tools such as greeting messages, away messages and quick replies.',
      },
      {
        q: 'Is the WhatsApp Business API free?',
        a: 'No. The WhatsApp Business app is free; on the API, Meta charges per message by type and country, with a monthly free allowance for service messages.',
      },
      {
        q: 'Does the WhatsApp Business API work in Oman?',
        a: 'Yes. WhatsApp Business numbers in Oman can be connected to the API through Meta or an approved provider.',
      },
      {
        q: 'Can I send bulk messages through the API?',
        a: 'You can send Meta-approved templates to customers who agreed to receive them; they are charged as marketing or utility messages depending on their type.',
      },
    ],
  },
};
