import { localePath } from '../../lib/paths';
import { faqSchema } from '../../lib/seo-page-schema';
import { TESTIMONIALS } from '../../content/seo-pages/shared';
import { AUDIT_SLOT_MIN } from '../../../config/audit.js';

// What the free audit is, under the booking widget on /audit (2026-12-05).
// The booking slots load in the browser, so without this the page a crawler or
// a hesitant visitor sees is a heading and a spinner. Offer terms: vault
// Market/Pricing (30-minute audit, no written deliverable or implementation implied).

const COPY = {
  ar: {
    expectTitle: 'ماذا يحدث في التدقيق؟',
    expect: [
      `مكالمة مدتها ${AUDIT_SLOT_MIN} دقيقة مع أحمد درويش، مؤسس BznsFlow، بالعربية أو الإنجليزية.`,
      'نراجع معك من أين تصل استفسارات عملائك، ومن يرد عليها اليوم، وأين تضيع.',
      'نخبرك بصراحة إن كانت ليلى أو خدمة أخرى تناسب نشاطك، وكم تكلّف. بلا التزام.',
    ],
    faqTitle: 'أسئلة قبل الحجز',
    faq: [
      { q: 'هل التدقيق مجاني فعلاً؟', a: 'نعم، مجاني ودون التزام. لا نطلب بيانات دفع للحجز.' },
      {
        q: 'ماذا أحضّر للمكالمة؟',
        a: 'لا شيء إلزامي. يفيدنا أن تعرف تقريباً كم استفساراً يصلك أسبوعياً وعلى أي قنوات.',
      },
      {
        q: 'هل سأحصل على تقرير مكتوب؟',
        a: 'التدقيق محادثة لمراجعة وضعك واقتراح الخطوة المناسبة، وليس تقريراً مكتوباً أو تنفيذاً.',
      },
    ],
    pricing: 'اطّلع على الأسعار قبل المكالمة',
  },
  en: {
    expectTitle: 'What happens on the audit?',
    expect: [
      `A ${AUDIT_SLOT_MIN}-minute call with Ahmed Darwish, BznsFlow’s founder, in Arabic or English.`,
      'We look at where your customer inquiries arrive, who answers them today and where they get lost.',
      'We tell you honestly whether Layla or another service fits your business, and what it costs. No commitment.',
    ],
    faqTitle: 'Questions before you book',
    faq: [
      {
        q: 'Is the audit really free?',
        a: 'Yes, free and with no commitment. We do not ask for payment details to book.',
      },
      {
        q: 'What should I prepare?',
        a: 'Nothing is required. It helps to know roughly how many inquiries you get each week, and on which channels.',
      },
      {
        q: 'Will I get a written report?',
        a: 'The audit is a conversation to review your situation and suggest the right next step, not a written report or implementation.',
      },
    ],
    pricing: 'See pricing before the call',
  },
};

export function AuditInfo({ lang }) {
  const c = COPY[lang === 'ar' ? 'ar' : 'en'];
  const quote = TESTIMONIALS.mawa;
  const schema = faqSchema(c.faq, lang);
  return (
    <section className="audit-info" aria-labelledby="audit-expect">
      <h2 id="audit-expect">{c.expectTitle}</h2>
      <ol className="audit-info-steps">
        {c.expect.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ol>
      <figure className="audit-info-quote">
        <blockquote>
          <p>{quote[lang] || quote.en}</p>
        </blockquote>
        <figcaption>— {quote.name[lang]}</figcaption>
      </figure>
      <h2>{c.faqTitle}</h2>
      <dl className="audit-info-faq">
        {c.faq.map(({ q, a }) => (
          <div key={q}>
            <dt>{q}</dt>
            <dd>{a}</dd>
          </div>
        ))}
      </dl>
      <p>
        <a href={localePath(lang, '/pricing')}>{c.pricing}</a>
      </p>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </section>
  );
}
