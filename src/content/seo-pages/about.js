// /about — entity clarity for search and AI answers: one stable definition, the
// founder, the Meta credential and the offer, all already published facts
// (src/lib/schemas.js Organization; vault Resources/Tech-Stack for the credential).
// Tech Provider explainer added 2026-12-21 (Search Console: "meta tech provider badge"),
// checked against developers.facebook.com .../solution-providers/overview and
// .../get-started-for-tech-providers: business verification plus App Review for advanced
// access; clients pay Meta with their own payment method; Tech Providers are not Meta
// Business Partners (Solution Partners and Tech Partners are); no Tech Provider badge.
import { DEFINITION, PRICES } from './shared.js';
import { AUDIT_SLOT_MIN } from '../../../config/audit.js';

const c = PRICES.catalyst;
const a = PRICES.ascend;

export default {
  path: '/about',
  updatedIso: '2026-12-21',
  schema: 'about',
  related: ['/customers', '/pricing', '/contact', '/whatsapp-business-api'],
  ar: {
    crumb: 'عن BznsFlow',
    seoTitle: 'عن BznsFlow: ذكاء اصطناعي لواتساب وإنستغرام في عُمان والخليج',
    description:
      'BznsFlow تبني وتشغّل الذكاء الاصطناعي والأتمتة للأعمال الصغيرة والمتوسطة في عُمان والخليج. مزوّد تقني موثّق من Meta. تعرّف على الفريق والخدمات.',
    h1: 'عن BznsFlow',
    updated: 'آخر تحديث: ٢١ ديسمبر ٢٠٢٦',
    lead: DEFINITION.ar,
    facts: [
      'التركيز: الأعمال الصغيرة والمتوسطة في عُمان ودول الخليج',
      'اللغات: العربية أولاً، مع الإنجليزية',
      'المؤسس: أحمد درويش',
      'مزوّد تقني موثّق من Meta (Meta Verified Tech Provider) منذ سبتمبر 2026',
      'التأسيس: 2024',
    ],
    sections: [
      {
        h: 'ماذا تقدّم BznsFlow؟',
        p: [
          `ثلاث خطط. كاتاليست (${c.monthly} ر.ع شهرياً): ليلى ترد على استفسارات واتساب وإنستغرام وتؤهلها وتسلّمها لصاحب العمل. أسيند (${a.monthly} ر.ع شهرياً): كل ما في كاتاليست، مع مساحة عمل حسب القطاع، وعروض أسعار تعتمدها، وموقع ونطاق وبريد عمل، وربط بوابة Paymob. أبيكس: وكلاء مخصّصون للشركات بسعر بعد دراسة الاحتياج.`,
        ],
        links: [
          { label: 'الأسعار', path: '/pricing' },
          { label: 'نطاق الخدمات', path: '/services' },
        ],
      },
      {
        h: 'كيف نعمل؟',
        p: [
          `نبني معك ونشغّل نحن. تبدأ بتدقيق مجاني مدته ${AUDIT_SLOT_MIN} دقيقة نراجع فيه ما يحدث لاستفسارات عملائك. ثم نعدّ معك معلومات نشاطك وأسئلة التأهيل، وتجرّب ليلى قبل النشر. لا ترد ليلى إلا من المعلومات والأسعار التي تعتمدها، وتستطيع استلام أي محادثة في أي وقت.`,
          'لا نعد بمبيعات مضمونة ولا ندّعي أن الذكاء الاصطناعي يحل محل فريقك. ما نتفق عليه لكل نشاط يُكتب قبل البدء.',
        ],
        links: [{ label: 'احجز التدقيق المجاني', path: '/audit' }],
      },
      {
        h: 'ما معنى أننا مزوّد تقني موثّق من Meta؟',
        p: [
          'وثّقت Meta نشاط BznsFlow كمزوّد تقني في 16 سبتمبر 2026، ووافقت على صلاحيات المراسلة والإدارة المتقدمة لواتساب. هذا يعني أن ربط رقمك يتم عبر تسجيل Meta الرسمي، ويبقى حساب واتساب ملكاً لنشاطك.',
          'بحسب Meta، المزوّد التقني (Tech Provider) شركة تبني على منصة واتساب للأعمال وتربط الأنشطة التجارية عبر التسجيل المضمّن من Meta (Embedded Signup). ولتصبح الشركة مزوّداً تقنياً يجب أن توثّق نشاطها لدى Meta وتجتاز مراجعة التطبيق (App Review) لصلاحيات المراسلة والإدارة المتقدمة. ويدفع عملاؤها رسوم الرسائل لـMeta بوسيلة الدفع الخاصة بهم.',
          'وهذا يختلف عن Meta Verified، الاشتراك المدفوع الذي يضيف علامة التوثيق لحساب النشاط نفسه، ويختلف عن صفة شريك أعمال Meta (Meta Business Partner) التي يحملها شركاء الحلول والشركاء التقنيون (Tech Partners).',
        ],
        links: [
          { label: 'شرح واتساب API', path: '/whatsapp-business-api' },
          {
            label: 'Meta: كيف تصبح مزوّداً تقنياً',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/get-started-for-tech-providers',
          },
        ],
      },
      {
        h: 'كيف تتواصل معنا؟',
        p: ['البريد: ahmed@bznsflowai.com · واتساب: +20 103 675 5930'],
        links: [{ label: 'عن الشركة والتواصل', path: '/contact' }],
      },
    ],
    faq: [
      { q: 'ما هي BznsFlow؟', a: DEFINITION.ar },
      {
        q: 'من هي ليلى؟',
        a: 'ليلى مساعدة الذكاء الاصطناعي في BznsFlow. ترد على استفسارات العملاء في واتساب وإنستغرام من معلومات النشاط المعتمدة، وتسأل أسئلة التأهيل، وتسلّم المحادثة لصاحب العمل.',
      },
      { q: 'أين تعمل BznsFlow؟', a: 'نخدم الأعمال في عُمان ودول الخليج، بالعربية والإنجليزية.' },
      {
        q: 'هل توجد شارة للمزوّد التقني من Meta؟',
        a: 'لا تذكر وثائق Meta شارة للمزوّدين التقنيين، وتصنّفهم على أنهم ليسوا شركاء أعمال Meta، بخلاف شركاء الحلول والشركاء التقنيين. ما يملكه المزوّد التقني هو نشاط موثّق لدى Meta وصلاحيات واتساب معتمدة، وقد حصلت عليها BznsFlow في سبتمبر 2026.',
      },
    ],
  },
  en: {
    crumb: 'About',
    seoTitle: 'About BznsFlow: AI for WhatsApp & Instagram in Oman, GCC',
    description:
      'BznsFlow builds and runs AI and automation for small and medium businesses in Oman and the GCC. A Meta Verified Tech Provider. Meet the team and services.',
    h1: 'About BznsFlow',
    updated: 'Updated 21 December 2026',
    lead: DEFINITION.en,
    facts: [
      'Focus: small and medium businesses in Oman and the GCC',
      'Languages: Arabic first, with English',
      'Founder: Ahmed Darwish',
      'Meta Verified Tech Provider since September 2026',
      'Founded: 2024',
    ],
    sections: [
      {
        h: 'What does BznsFlow offer?',
        p: [
          `Three plans. Catalyst (OMR ${c.monthly} a month): Layla answers WhatsApp and Instagram inquiries, qualifies them and hands them to the owner. Ascend (OMR ${a.monthly} a month): everything in Catalyst, plus a sector workspace, quotes you approve, a website with a domain and business mailbox, and a Paymob gateway. Apex: custom agents for companies, quoted after scoping.`,
        ],
        links: [
          { label: 'Pricing', path: '/pricing' },
          { label: 'Service scope', path: '/services' },
        ],
      },
      {
        h: 'How do we work?',
        p: [
          `Built with you, run by us. You start with a free ${AUDIT_SLOT_MIN}-minute audit of what happens to your customer inquiries. We then set up your business facts and qualifying questions with you, and you test Layla before publishing. Layla answers only from the facts and prices you approve, and you can take over any conversation at any time.`,
          'We do not promise guaranteed sales or claim that AI replaces your team. What we agree for each business is written down before we start.',
        ],
        links: [{ label: 'Book the free audit', path: '/audit' }],
      },
      {
        h: 'What does Meta Verified Tech Provider mean?',
        p: [
          'Meta verified BznsFlow as a Tech Provider on 16 September 2026 and approved advanced WhatsApp messaging and management access. It means your number is connected through Meta’s official signup, and the WhatsApp account stays owned by your business.',
          'In Meta’s terms, a Tech Provider builds on the WhatsApp Business Platform and onboards client businesses through Meta’s Embedded Signup. To become one, a company must verify its business with Meta and pass App Review for advanced access to WhatsApp messaging and management. Its clients pay Meta for messages with their own payment method.',
          'It is a different thing from Meta Verified, the paid subscription that adds a verified badge to a business’s own account, and from Meta Business Partner status, which Solution Partners and Tech Partners hold.',
        ],
        links: [
          { label: 'The WhatsApp Business API explained', path: '/whatsapp-business-api' },
          {
            label: 'Meta: becoming a Tech Provider',
            href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/get-started-for-tech-providers',
          },
        ],
      },
      {
        h: 'How can you reach us?',
        p: ['Email: ahmed@bznsflowai.com · WhatsApp: +20 103 675 5930'],
        links: [{ label: 'Company & Contact', path: '/contact' }],
      },
    ],
    faq: [
      { q: 'What is BznsFlow?', a: DEFINITION.en },
      {
        q: 'Who is Layla?',
        a: 'Layla is BznsFlow’s AI assistant. She answers customer inquiries on WhatsApp and Instagram from approved business facts, asks qualifying questions and hands the conversation to the owner.',
      },
      { q: 'Where does BznsFlow operate?', a: 'We serve businesses in Oman and the GCC, in Arabic and English.' },
      {
        q: 'Is there a Meta Tech Provider badge?',
        a: 'Meta’s documentation does not describe a badge for Tech Providers, and it lists them as not Meta Business Partners, unlike Solution Partners and Tech Partners. What a Tech Provider has is a business verified by Meta and approved WhatsApp access, which BznsFlow received in September 2026.',
      },
    ],
  },
};
