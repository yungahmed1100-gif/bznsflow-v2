// /instagram-ai-assistant — Instagram DM inquiries ("رد تلقائي انستقرام", "instagram dm automation").
// Limits from vault Resources/Tech-Stack (Instagram row): DMs only — no comments,
// publishing, ads or outbound campaigns; one account per business.
import { PRICES } from './shared.js';

const c = PRICES.catalyst;

export default {
  path: '/instagram-ai-assistant',
  updatedIso: '2026-12-05',
  schema: 'service',
  related: ['/whatsapp-ai-assistant', '/pricing', '/compare', '/industries'],
  ar: {
    crumb: 'رد تلقائي على رسائل إنستغرام',
    seoTitle: 'رد تلقائي ذكي على رسائل إنستغرام للأعمال | BznsFlow',
    description: `ليلى ترد على رسائل إنستغرام المباشرة بالعربية والإنجليزية من معلوماتك المعتمدة، وتؤهل العميل، وتسلّمك المحادثة. ضمن كاتاليست من ${c.monthly} ر.ع شهرياً.`,
    h1: 'رد تلقائي ذكي على رسائل إنستغرام المباشرة',
    updated: 'آخر تحديث: ٥ ديسمبر ٢٠٢٦',
    lead: `كثير من العملاء في عُمان والخليج يسألون عن السعر والتوفّر في رسائل إنستغرام قبل أي قناة أخرى. ليلى ترد على هذه الرسائل المباشرة من معلومات نشاطك المعتمدة، وتسأل أسئلة التأهيل، وتسلّمك المحادثة وسجل العميل. تعمل على إنستغرام وحده أو مع واتساب، ضمن اشتراك كاتاليست بسعر ${c.monthly} ر.ع شهرياً.`,
    facts: [
      'ترد على الرسائل المباشرة (DM) في حساب إنستغرام الخاص بنشاطك',
      'تجيب من المعلومات والأسعار التي تعتمدها، بالعربية أو الإنجليزية',
      'تعمل على إنستغرام أو واتساب أو كليهما، لكل قناة ربطها الخاص',
      'تستطيع استلام أي محادثة من لوحتك',
    ],
    sections: [
      {
        h: 'ماذا تفعل ليلى على إنستغرام بالضبط؟',
        p: [
          'عندما يراسلك عميل في الرسائل المباشرة، ترد ليلى على سؤاله من معلوماتك، وتسأل ما تحتاج معرفته قبل البيع، مثل المنتج المطلوب أو المقاس أو المنطقة أو الموعد. ثم تظهر المحادثة وبيانات العميل في لوحتك مع بقية محادثات واتساب.',
          'الخدمة تغطي الرسائل المباشرة فقط. لا ترد ليلى على التعليقات، ولا تنشر محتوى، ولا ترسل حملات إعلانية من إنستغرام. يرتبط حساب إنستغرام واحد بكل نشاط.',
        ],
      },
      {
        h: 'كيف أربط حساب إنستغرام؟',
        list: [
          'حوّل حسابك إلى حساب احترافي (أعمال أو صانع محتوى) إن لم يكن كذلك.',
          'سجّل الدخول عبر إنستغرام من إعداد كاتاليست ووافق على صلاحية الرسائل.',
          'اعتمد معلومات نشاطك وأسئلة التأهيل، ثم انشر لتبدأ ليلى بالرد.',
        ],
        links: [{ label: 'كيف تعمل ليلى على واتساب', path: '/whatsapp-ai-assistant' }],
      },
      {
        h: 'إنستغرام أم واتساب: أين أبدأ؟',
        p: [
          'ابدأ بالقناة التي تصلك منها معظم الاستفسارات اليوم. إن كان عملاؤك يكتشفونك على إنستغرام ثم ينتقلون إلى واتساب، فربط القناتين يجمع الاستفسارات في لوحة واحدة. الاشتراك نفسه يغطي القناتين.',
        ],
        links: [
          { label: 'الأسعار', path: '/pricing' },
          { label: 'مقارنة الخيارات', path: '/compare' },
        ],
      },
    ],
    faq: [
      { q: 'هل ترد ليلى على تعليقات إنستغرام؟', a: 'لا. الخدمة تغطي الرسائل المباشرة فقط، لا التعليقات ولا النشر.' },
      { q: 'هل أحتاج حساباً احترافياً؟', a: 'نعم، يلزم حساب إنستغرام احترافي (أعمال أو صانع محتوى) لربط الرسائل.' },
      { q: 'هل السعر مختلف عن واتساب؟', a: `لا. كاتاليست ${c.monthly} ر.ع شهرياً ويغطي واتساب أو إنستغرام أو كليهما.` },
    ],
  },
  en: {
    crumb: 'Instagram DM assistant',
    seoTitle: 'Instagram DM auto-reply with AI for businesses | BznsFlow',
    description:
      'Layla answers your Instagram direct messages in Arabic and English from the facts you approve, qualifies the customer and hands you the chat. Part of Catalyst.',
    h1: 'AI replies for your Instagram direct messages',
    updated: 'Updated 5 December 2026',
    lead: `Many customers in Oman and the GCC ask about price and availability in Instagram DMs before anywhere else. Layla answers those direct messages from your approved business facts, asks your qualifying questions and hands you the conversation and customer record. She works on Instagram alone or alongside WhatsApp, on the same Catalyst plan at OMR ${c.monthly} a month.`,
    facts: [
      'Answers direct messages (DMs) on your business Instagram account',
      'Replies from the facts and prices you approve, in Arabic or English',
      'Works on Instagram, WhatsApp or both, each with its own connection',
      'You can take over any conversation from your dashboard',
    ],
    sections: [
      {
        h: 'What exactly does Layla do on Instagram?',
        p: [
          'When a customer DMs you, Layla answers from your facts and asks what you need to know before a sale, such as the product, size, area or timing. The conversation and customer details then appear in your dashboard alongside your WhatsApp chats.',
          'The service covers direct messages only. Layla does not reply to comments, publish posts or send ad campaigns from Instagram. Each business connects one Instagram account.',
        ],
      },
      {
        h: 'How do I connect my Instagram account?',
        list: [
          'Switch your account to a professional (business or creator) account if it is not one already.',
          'Sign in with Instagram from Catalyst setup and allow the messaging permission.',
          'Approve your business facts and qualifying questions, then publish so Layla starts replying.',
        ],
        links: [{ label: 'How Layla works on WhatsApp', path: '/whatsapp-ai-assistant' }],
      },
      {
        h: 'Instagram or WhatsApp: where should I start?',
        p: [
          'Start with the channel most of your inquiries come from today. If customers find you on Instagram and then move to WhatsApp, connecting both puts every inquiry in one dashboard. The same plan covers both channels.',
        ],
        links: [
          { label: 'Pricing', path: '/pricing' },
          { label: 'Compare the options', path: '/compare' },
        ],
      },
    ],
    faq: [
      {
        q: 'Does Layla reply to Instagram comments?',
        a: 'No. The service covers direct messages only, not comments or publishing.',
      },
      {
        q: 'Do I need a professional account?',
        a: 'Yes. A professional (business or creator) Instagram account is required to connect messaging.',
      },
      {
        q: 'Is the price different from WhatsApp?',
        a: `No. Catalyst is OMR ${c.monthly} a month and covers WhatsApp, Instagram or both.`,
      },
    ],
  },
};
