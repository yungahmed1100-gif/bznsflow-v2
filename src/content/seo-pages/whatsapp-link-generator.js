// /whatsapp-link-generator — the free tool (2026-12-06). Demand: Google autocomplete
// (hl=ar/en, gl=om) returns full suggestion lists for "رابط واتساب", "انشاء رابط واتساب",
// "باركود واتساب", "whatsapp link generator" and "whatsapp qr code"; Wati, SleekFlow and
// Gallabox all rank pages for them. Link format: WhatsApp's click-to-chat FAQ
// (faq.whatsapp.com/5913398998672934): wa.me/<full international number, digits only>,
// with ?text= for a URL-encoded message. The tool itself: src/components/tools/WhatsAppLinkTool.jsx.
export default {
  path: '/whatsapp-link-generator',
  updatedIso: '2026-12-21',
  schema: 'tool',
  related: [
    '/guides/whatsapp-greeting-away-messages',
    '/guides/ramadan-eid-away-messages',
    '/whatsapp-ai-assistant',
    '/guides',
    '/whatsapp-business-api',
  ],
  ar: {
    crumb: 'إنشاء رابط واتساب',
    seoTitle: 'إنشاء رابط واتساب مباشر مع رسالة ورمز QR مجاناً | BznsFlow',
    description:
      'أداة مجانية لإنشاء رابط واتساب مباشر wa.me لرقمك مع رسالة جاهزة، ورمز QR للطباعة، وكود زر لموقعك. تعمل في متصفحك ولا نحفظ رقمك.',
    h1: 'إنشاء رابط واتساب مباشر مع رسالة جاهزة ورمز QR',
    updated: 'آخر تحديث: ٢١ ديسمبر ٢٠٢٦',
    lead: 'اكتب رقمك واختر رسالة جاهزة، فتحصل على رابط واتساب مباشر بصيغة wa.me يفتح محادثة معك بضغطة واحدة، دون أن يحفظ العميل رقمك. تحصل أيضاً على رمز QR للطباعة وكود زر تضعه في موقعك. الأداة مجانية وتعمل في متصفحك، ولا نحفظ الرقم ولا الرسالة.',
    facts: [
      'صيغة الرابط من واتساب نفسه: wa.me ثم الرقم الدولي كاملاً',
      'الرقم بدون علامة + أو 00 أو مسافات. مثال عُماني: 96891234567',
      'الرسالة الجاهزة تظهر في خانة الكتابة عند العميل، وهو من يرسلها',
      'يعمل الرابط مع واتساب العادي وواتساب للأعمال',
    ],
    sections: [
      {
        h: 'كيف أكتب الرقم في رابط واتساب؟',
        p: [
          'تطلب واتساب الرقم بصيغته الدولية الكاملة: رمز الدولة ثم الرقم، بأرقام فقط. احذف علامة + والصفرين 00 والمسافات والشرطات والأقواس، واحذف الصفر الذي يسبق الرقم المحلي إن وُجد.',
          'في عُمان رمز الدولة 968 والرقم المحلي ثمانية أرقام، فيصبح الرابط مثلاً wa.me/96891234567. الأداة أعلاه تفعل هذا تلقائياً عندما تختار الدولة وتكتب رقمك.',
        ],
        links: [
          {
            label: 'شرح واتساب الرسمي لروابط الدردشة',
            href: 'https://faq.whatsapp.com/5913398998672934/',
          },
        ],
      },
      {
        h: 'أين أستخدم رابط واتساب؟',
        table: {
          head: ['المكان', 'كيف تستخدمه'],
          rows: [
            ['حساب إنستغرام', 'ضع الرابط في خانة الموقع في الملف الشخصي أو في رابط الستوري'],
            ['ملف نشاطك في خرائط Google', 'أضفه في خانة الموقع أو رابط الحجز'],
            ['الإعلانات والمنشورات', 'اجعله وجهة زر الإعلان أو ضعه في الوصف'],
            ['المطبوعات والمحل', 'اطبع رمز QR على الفاتورة أو اللافتة أو بطاقة العمل'],
            ['موقعك الإلكتروني', 'الصق كود الزر في أي صفحة'],
          ],
        },
        p2: ['اكتب رسالة جاهزة مختلفة لكل مكان، مثل "وصلت من إعلان إنستغرام"، فتعرف من أول رسالة من أين جاء العميل.'],
      },
      {
        h: 'ماذا يحدث عندما تبدأ الرسائل بالوصول؟',
        p: [
          'الرابط يسهّل على العميل أن يراسلك، لكنه لا يرد عنك. عندما تكثر الاستفسارات يتكرر السؤال نفسه: السعر، والموقع، والمواعيد. لهذا بنينا ليلى: ترد على واتساب وإنستغرام من المعلومات التي تعتمدها، وتسأل أسئلة التأهيل التي تحددها، ثم تسلّمك المحادثة مع تفاصيل العميل.',
        ],
        links: [
          { label: 'كيف ترد ليلى على واتساب', path: '/whatsapp-ai-assistant' },
          { label: 'رسائل الترحيب والغياب المجانية في التطبيق', path: '/guides/whatsapp-greeting-away-messages' },
        ],
      },
    ],
    faq: [
      {
        q: 'أي دولة رمزها 968 في واتساب؟',
        a: 'عُمان. رمز الاتصال الدولي لعُمان هو 968، فيُكتب الرقم العُماني في رابط واتساب هكذا: 968 ثم الرقم المحلي المكوّن من 8 أرقام، دون صفر أو علامة +.',
      },
      {
        q: 'هل أداة إنشاء رابط واتساب مجانية؟',
        a: 'نعم، مجانية بالكامل ولا تحتاج تسجيلاً. الرابط ورمز QR وكود الزر لك تستخدمها كما تشاء.',
      },
      {
        q: 'هل تنتهي صلاحية رابط واتساب؟',
        a: 'لا يحمل الرابط تاريخ انتهاء. يعمل ما دام الرقم مفعّلاً على واتساب.',
      },
      {
        q: 'هل تحفظون رقمي أو رسالتي؟',
        a: 'لا. يُنشأ الرابط في متصفحك، ولا يُرسل الرقم ولا الرسالة إلى BznsFlow.',
      },
      {
        q: 'هل يعمل الرابط مع واتساب للأعمال؟',
        a: 'نعم. صيغة wa.me تعمل مع أي رقم مفعّل على واتساب، سواء في التطبيق العادي أو تطبيق واتساب للأعمال أو منصة واتساب للأعمال.',
      },
    ],
  },
  en: {
    crumb: 'WhatsApp link generator',
    seoTitle: 'Free WhatsApp link generator with message and QR code',
    description:
      'Create a free wa.me WhatsApp link for your number with a pre-filled message, a printable QR code and a website button. Runs in your browser; nothing is stored.',
    h1: 'Free WhatsApp link generator, with a message and QR code',
    updated: 'Updated 21 December 2026',
    lead: 'Type your number and an optional message to get a wa.me click-to-chat link that opens a WhatsApp chat with you in one tap, without the customer saving your number. You also get a printable QR code and a button you can paste into your website. The tool is free and runs in your browser; we do not store the number or the message.',
    facts: [
      'The link format comes from WhatsApp itself: wa.me followed by the full international number',
      'Write the number without +, 00 or spaces. An Omani example: 96891234567',
      'The pre-filled message appears in the customer’s text box; they send it',
      'The link works with WhatsApp and WhatsApp Business',
    ],
    sections: [
      {
        h: 'How do I write the number in a WhatsApp link?',
        p: [
          'WhatsApp asks for the full number in international format: the country code, then the number, digits only. Remove the +, the leading 00, spaces, dashes and brackets, and drop the trunk 0 in front of a local number if it has one.',
          'In Oman the country code is 968 and local numbers have eight digits, so a link looks like wa.me/96891234567. The tool above does this for you when you choose the country and type your number.',
        ],
        links: [
          {
            label: 'WhatsApp’s official click-to-chat help',
            href: 'https://faq.whatsapp.com/5913398998672934/',
          },
        ],
      },
      {
        h: 'Where should I use a WhatsApp link?',
        table: {
          head: ['Where', 'How to use it'],
          rows: [
            ['Instagram profile', 'Put the link in your profile’s website field or a story link'],
            ['Google Business Profile', 'Add it as your website or booking link'],
            ['Ads and posts', 'Use it as the ad’s destination or put it in the caption'],
            ['Print and your shop', 'Print the QR code on receipts, signs or business cards'],
            ['Your website', 'Paste the button code into any page'],
          ],
        },
        p2: [
          'Write a different pre-filled message for each place, such as "I came from your Instagram ad", so the first message tells you where the customer found you.',
        ],
      },
      {
        h: 'What happens when the messages start arriving?',
        p: [
          'A link makes it easy for customers to message you, but it does not reply for you. As inquiries grow, the same questions repeat: price, location, timings. That is why we built Layla. She replies on WhatsApp and Instagram from the facts you approve, asks the qualifying questions you set, and hands you the chat with the customer’s details.',
        ],
        links: [
          { label: 'How Layla answers on WhatsApp', path: '/whatsapp-ai-assistant' },
          { label: 'Free greeting and away messages in the app', path: '/guides/whatsapp-greeting-away-messages' },
        ],
      },
    ],
    faq: [
      {
        q: 'Which country is code 968 on WhatsApp?',
        a: 'Oman. 968 is Oman’s international calling code, so an Omani number goes into a WhatsApp link as 968 followed by the 8-digit local number, with no leading zero or + sign.',
      },
      {
        q: 'Is the WhatsApp link generator free?',
        a: 'Yes, completely free, with no sign-up. The link, QR code and button code are yours to use as you like.',
      },
      {
        q: 'Does a WhatsApp link expire?',
        a: 'The link has no expiry date. It works as long as the number is active on WhatsApp.',
      },
      {
        q: 'Do you store my number or message?',
        a: 'No. The link is made in your browser, and neither the number nor the message is sent to BznsFlow.',
      },
      {
        q: 'Does the link work with WhatsApp Business?',
        a: 'Yes. The wa.me format works with any number active on WhatsApp, whether in WhatsApp, the WhatsApp Business app or the WhatsApp Business Platform.',
      },
    ],
  },
};
