// /guides/ramadan-eid-away-messages (2026-12-21), Arabic first. Seasonal: Arabic searches for Ramadan
// hours and Eid closures rise before the month, and the greeting and away guide already ranks for
// "away message" queries. Facts checked on 2026-12-21:
// - Dates: Ramadan 1448 is expected to begin on Monday 8 February 2027 by the Umm al-Qura calendar,
//   with Eid al-Fitr expected on 9 or 10 March 2027 (Gulf News, Khaleej Times, The National, Wego);
//   moon sighting confirms them, so the page says "expected" and names no country's announcement.
// - Steps: faq.whatsapp.com/2565868990219715 (Tools tab; Always send, Custom schedule, Outside of business
//   hours, which needs business hours in the profile; recipient options; phone needs internet).
// Examples are labelled illustrative and are never a client's messages.

export default {
  path: '/guides/ramadan-eid-away-messages',
  updatedIso: '2026-12-21',
  schema: 'article',
  related: [
    '/guides/whatsapp-greeting-away-messages',
    '/whatsapp-ai-assistant',
    '/whatsapp-link-generator',
    '/guides/whatsapp-message-templates',
  ],
  ar: {
    crumb: 'رسائل غياب رمضان والعيد',
    seoTitle: 'رسائل غياب رمضان والعيد في واتساب للأعمال مع أمثلة',
    description:
      'رسائل غياب جاهزة لرمضان وعيد الفطر في واتساب للأعمال، وكيف تجدولها مسبقاً وتعدّل ساعات العمل، مع موعد رمضان 2027 المتوقع.',
    h1: 'رسائل غياب رمضان والعيد في واتساب للأعمال',
    updated: 'آخر تحديث: ٢١ ديسمبر ٢٠٢٦',
    lead: 'يُتوقع أن يبدأ رمضان 2027 يوم الاثنين 8 فبراير، وعيد الفطر يوم 9 أو 10 مارس، بحسب رؤية الهلال. جهّز رسالة غياب لساعات رمضان وأخرى لإجازة العيد قبل الموسم: في تطبيق واتساب للأعمال تختار رسالة الغياب، ثم "جدول مخصص" بتاريخ البداية والنهاية، فتُرسل وحدها في تلك الأيام فقط.',
    facts: [
      'رمضان 2027 متوقع يوم 8 فبراير، وعيد الفطر يوم 9 أو 10 مارس',
      'رسالة الغياب تُجدول بتاريخ بداية ونهاية من "جدول مخصص"',
      'خيار "خارج ساعات العمل" يتبع الساعات المحددة في ملف نشاطك',
      'الرسالة مجانية في تطبيق واتساب للأعمال',
    ],
    sections: [
      {
        h: 'متى يبدأ رمضان 2027 ومتى عيد الفطر؟',
        p: [
          'بحسب تقويم أم القرى، يُتوقع أن يبدأ رمضان 1448 يوم الاثنين 8 فبراير 2027، وأن يكون عيد الفطر يوم الثلاثاء 9 مارس أو الأربعاء 10 مارس، حسب عدد أيام الشهر. التاريخ الفعلي يُعلن بعد رؤية الهلال، وقد يختلف يوماً بين دولة وأخرى، فاضبط رسالتك ثم عدّل يومها إن لزم.',
        ],
      },
      {
        h: 'كيف أجدول رسالة غياب لرمضان أو العيد؟',
        list: [
          'افتح تطبيق واتساب للأعمال على هاتفك، ثم تبويب الأدوات (Tools)، ثم رسالة الغياب (Away message)، وفعّل إرسالها.',
          'اكتب الرسالة، ثم اختر "جدول مخصص" (Custom schedule) وحدد بداية الفترة ونهايتها، مثل أيام إجازة العيد.',
          'اختر المستلمين: الجميع، أو من ليسوا في جهات الاتصال، أو قائمة تحددها، ثم احفظ.',
        ],
        p2: [
          'لساعات رمضان اليومية استخدم خيار "خارج ساعات العمل" بدلاً من الجدول المخصص، بعد تعديل ساعات العمل في ملف النشاط. وتذكر واتساب أن هاتفك يحتاج اتصالاً بالإنترنت لتُرسل رسالة الغياب.',
        ],
        links: [{ label: 'الدليل الكامل لرسالة الترحيب والغياب', path: '/guides/whatsapp-greeting-away-messages' }],
      },
      {
        h: 'مثال توضيحي: رسائل غياب لساعات رمضان',
        list: [
          '"رمضان كريم! ساعات عملنا في رمضان من {الساعة} إلى {الساعة}، ومن بعد التراويح حتى {الساعة}. اترك رسالتك وسنرد عليك في أول وقت دوام."',
          '"أهلاً بك في {اسم النشاط}. نحن خارج الدوام الآن. اكتب طلبك وولايتك، وسنؤكد لك التوصيل بعد الإفطار إن شاء الله."',
          '"شكراً لتواصلك. مواعيد رمضان: صباحاً من {الساعة} ومساءً من {الساعة}. لحجز موعد اكتب: حجز، مع اليوم المناسب لك."',
        ],
        p2: ['هذه أمثلة للتوضيح. استبدل ما بين القوسين بمعلومات نشاطك.'],
      },
      {
        h: 'مثال توضيحي: رسائل غياب لإجازة العيد',
        list: [
          '"عيدكم مبارك! {اسم النشاط} في إجازة العيد ونعود يوم {التاريخ}. اترك رسالتك وسنرد عليك فور عودتنا."',
          '"كل عام وأنتم بخير. الطلبات التي تصلنا في العيد نجهّزها يوم {التاريخ}. اكتب طلبك الآن ليكون أول القائمة."',
          '"عيد مبارك! نحن مغلقون حتى {التاريخ}. للحالات العاجلة اتصل على {الرقم}."',
        ],
        p2: ['هذه أمثلة للتوضيح. استبدل ما بين القوسين بمعلومات نشاطك.'],
      },
      {
        h: 'ما حدود رسالة الغياب في موسم مزدحم؟',
        p: [
          'رسالة الغياب نص واحد ثابت: تخبر العميل أنك غير متاح، لكنها لا تجيب عن سؤاله ولا تسجّل طلبه. في رمضان والعيد تكثر الاستفسارات عن العروض والمواعيد والتوصيل، وكل رسالة تنتظر حتى تعود قد تذهب لمنافس.',
          'ليلى ترد على استفسارات واتساب وإنستغرام من معلوماتك المعتمدة، وتسأل أسئلة التأهيل التي تحددها، وتسلّمك المحادثة مع تفاصيل العميل.',
        ],
        links: [
          { label: 'كيف ترد ليلى على واتساب', path: '/whatsapp-ai-assistant' },
          { label: 'رابط واتساب برسالة جاهزة لعرض رمضان', path: '/whatsapp-link-generator' },
        ],
      },
    ],
    faq: [
      {
        q: 'هل أستطيع جدولة رسالة الغياب لأيام العيد مسبقاً؟',
        a: 'نعم. اختر "جدول مخصص" في رسالة الغياب وحدد بداية الإجازة ونهايتها، فتُرسل الرسالة في تلك الفترة فقط.',
      },
      {
        q: 'هل أعدّل ساعات العمل في ملف النشاط لرمضان؟',
        a: 'نعم إن تغيّر دوامك. خيار "خارج ساعات العمل" في رسالة الغياب يتبع الساعات المحددة في ملف النشاط.',
      },
      {
        q: 'هل تصل رسالة الغياب لكل من يراسلني؟',
        a: 'تصل لمن تختارهم: الجميع، أو من ليسوا في جهات الاتصال، أو الجميع باستثناء من تحددهم، أو قائمة محددة فقط.',
      },
    ],
  },
  en: {
    crumb: 'Ramadan and Eid away messages',
    seoTitle: 'Ramadan and Eid away messages for WhatsApp Business',
    description:
      'Ready-to-copy Ramadan and Eid al-Fitr away messages for WhatsApp Business, how to schedule them in advance, and the expected Ramadan 2027 dates.',
    h1: 'Ramadan and Eid away messages for WhatsApp Business',
    updated: 'Updated 21 December 2026',
    lead: 'Ramadan 2027 is expected to begin on Monday 8 February, and Eid al-Fitr on 9 or 10 March, depending on the moon sighting. Prepare one away message for Ramadan hours and another for the Eid holiday before the season starts: in the WhatsApp Business app, open Away message, choose Custom schedule and set the start and end, and it sends on those days only.',
    facts: [
      'Ramadan 2027 is expected on 8 February, and Eid al-Fitr on 9 or 10 March',
      'An away message can run between set dates with Custom schedule',
      'The "outside business hours" option follows the hours in your business profile',
      'Away messages are free in the WhatsApp Business app',
    ],
    sections: [
      {
        h: 'When do Ramadan 2027 and Eid al-Fitr start?',
        p: [
          'By the Umm al-Qura calendar, Ramadan 1448 is expected to begin on Monday 8 February 2027, with Eid al-Fitr on Tuesday 9 March or Wednesday 10 March, depending on whether the month has 29 or 30 days. The actual date is announced after the moon sighting and can differ by a day between countries, so set your message and adjust it on the day if needed.',
        ],
      },
      {
        h: 'How do I schedule an away message for Ramadan or Eid?',
        list: [
          'Open the WhatsApp Business app on your phone, go to the Tools tab, tap Away message and turn on Send away message.',
          'Write the message, choose Custom schedule and set the start and end of the period, such as your Eid holiday.',
          'Choose the recipients: everyone, people not in your contacts, or a list you pick. Then save.',
        ],
        p2: [
          'For daily Ramadan hours, use "outside business hours" instead of a custom schedule, after updating the hours in your business profile. WhatsApp also says your phone needs an internet connection for away messages to be sent.',
        ],
        links: [{ label: 'The full greeting and away message guide', path: '/guides/whatsapp-greeting-away-messages' }],
      },
      {
        h: 'Illustrative examples: away messages for Ramadan hours',
        list: [
          '"Ramadan Kareem! Our Ramadan hours are {time} to {time}, and again after Taraweeh until {time}. Leave your message and we will reply as soon as we are back."',
          '"Welcome to {business name}. We are outside working hours now. Send your order and your area, and we will confirm delivery after Iftar."',
          '"Thanks for getting in touch. Ramadan hours: mornings from {time} and evenings from {time}. To book, type: book, with the day that suits you."',
        ],
        p2: ['These are examples only. Replace the parts in brackets with your business details.'],
      },
      {
        h: 'Illustrative examples: away messages for the Eid holiday',
        list: [
          '"Eid Mubarak! {business name} is closed for Eid and back on {date}. Leave your message and we will reply when we return."',
          '"Eid Mubarak. Orders that reach us over Eid are prepared on {date}. Send yours now to be first in line."',
          '"Eid Mubarak! We are closed until {date}. For anything urgent, call {number}."',
        ],
        p2: ['These are examples only. Replace the parts in brackets with your business details.'],
      },
      {
        h: 'What are the limits of an away message in a busy season?',
        p: [
          'An away message is one fixed text: it tells the customer you are unavailable, but it does not answer their question or take their order. In Ramadan and Eid, questions about offers, appointments and delivery pile up, and a message left waiting until you return can go to a competitor.',
          'Layla replies to WhatsApp and Instagram inquiries from the facts you approve, asks the qualifying questions you set, and hands you the chat with the customer’s details.',
        ],
        links: [
          { label: 'How Layla answers on WhatsApp', path: '/whatsapp-ai-assistant' },
          { label: 'A WhatsApp link with a ready message for your Ramadan offer', path: '/whatsapp-link-generator' },
        ],
      },
    ],
    faq: [
      {
        q: 'Can I schedule an away message for the Eid holiday in advance?',
        a: 'Yes. Choose Custom schedule in Away message and set the start and end of the holiday; the message sends during that period only.',
      },
      {
        q: 'Should I change my business hours for Ramadan?',
        a: 'Yes, if your hours change. The "outside business hours" option follows the hours set in your business profile.',
      },
      {
        q: 'Does the away message go to everyone who messages me?',
        a: 'It goes to the people you choose: everyone, people not in your contacts, everyone except people you pick, or only people you pick.',
      },
    ],
  },
};
