import { Icon } from '../ui/Icon';
import { localePath } from '../../lib/paths';
import { TESTIMONIALS } from '../../content/seo-pages/shared';

// Client quotes on the home page (2026-12-05), the "testimonials" section the
// 2026-12-04 redesign planned. Quotes are approved wording, verbatim and always
// attributed (vault Resources/client-materials/Testimonials). Four on the home
// page; all seven, with the measured MyBizBay result, are on /customers.

const HOME_QUOTES = ['bizbay', 'mawa', 'fivegates', 'wildmuscat'];

const COPY = {
  ar: {
    title: 'بكلمات <span class="mark">عملائنا</span>',
    sub: 'آراء منشورة بنصّها كما وافق عليها أصحابها. الأرقام في الآراء من كلام العملاء أنفسهم؛ النتيجة التي قسناها، بمصدرها وفترتها، في صفحة عملائنا.',
    more: 'كل الآراء والنتيجة الموثّقة',
  },
  en: {
    title: 'In our <span class="mark">clients’</span> words',
    sub: 'Published word for word, as each business approved it. Figures in a quote are the client’s own words; the result we measured, with its source and window, is on our customers page.',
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
