import { Icon } from '../ui/Icon';
import { localePath } from '../../lib/paths';
import { MYBIZBAY, TESTIMONIALS } from '../../content/seo-pages/shared';

// Client quotes on the home page (2026-12-05), the "testimonials" section the
// 2026-12-04 redesign planned. Quotes are approved wording, verbatim and always
// attributed (vault Resources/client-materials/Testimonials). Four on the home
// page; all seven, with the measured MyBizBay result, are on /customers.

const HOME_QUOTES = ['bizbay', 'mawa', 'fivegates', 'wildmuscat'];

// The measured result leads, with its figures read from MYBIZBAY (one source); the
// closing clause keeps one client's log from reading as a promise.
const { answered, inquiries, medianSeconds } = MYBIZBAY;
const COPY = {
  ar: {
    title: 'بكلمات <span class="mark">عملائنا</span>',
    sub: `بين 6 يونيو و4 أغسطس 2026 ردّ متجر mybizbay.com على ${answered} من ${inquiries} استفساراً وصلته على واتساب، وكان الوسيط لزمن الرد الأول ${medianSeconds} ثانية بحسب سجلات الرسائل. هذه نتيجة عميل واحد وليست وعداً لنشاطك. الآراء أدناه بنصّها كما وافق عليها أصحابها، والأرقام داخلها من كلامهم.`,
    more: 'كل الآراء والنتيجة الموثّقة',
  },
  en: {
    title: 'In our <span class="mark">clients’</span> words',
    sub: `Between 6 June and 4 August 2026, mybizbay.com answered ${answered} of the ${inquiries} WhatsApp inquiries it received, and the median first reply took ${medianSeconds} seconds in the message logs. That is one client's result, not a promise for yours. The quotes below are word for word, as each business approved them, and any figures in them are the client's own.`,
    more: 'All quotes and the measured result',
  },
};

export function TestimonialsSection({ lang }) {
  const copy = COPY[lang] || COPY.ar;
  return (
    <section className="section lp-quotes" id="clients" aria-labelledby="clients-title">
      <div className="container">
        <h2 id="clients-title" className="section-title" data-reveal dangerouslySetInnerHTML={{ __html: copy.title }} />
        <p className="section-subtitle lp-quotes-sub" data-reveal>
          {copy.sub}
        </p>
        <ul className="lp-quotes-grid">
          {HOME_QUOTES.map(id => {
            const quote = TESTIMONIALS[id];
            const quoteLang = quote[lang] ? lang : 'en';
            return (
              <li key={id} data-reveal>
                <figure className="lp-quote">
                  <blockquote lang={quoteLang} dir={quoteLang === 'ar' ? 'rtl' : 'ltr'}>
                    <p>{quote[quoteLang]}</p>
                  </blockquote>
                  <figcaption>
                    <img src={quote.logo} alt="" width="44" height="44" loading="lazy" decoding="async" />
                    <span>
                      <strong>{quote.name[lang]}</strong>
                      {quote.place && <span>{quote.place[lang]}</span>}
                    </span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
        <p className="lp-quotes-more" data-reveal>
          <a href={localePath(lang, '/customers')}>
            {copy.more}
            <Icon name="arrow-right" size={16} className="lp-quotes-arrow" />
          </a>
        </p>
      </div>
    </section>
  );
}
