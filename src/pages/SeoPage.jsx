import { Icon } from '../components/ui/Icon';
import { trackEvent } from '../lib/analytics';
import { waLink } from '../lib/whatsapp';
import { auditPath, homePath, localePath, otherLanguagePath } from '../lib/paths';
import { seoPageSchemas } from '../lib/seo-page-schema';
import { SEO_NAV, SEO_FOOTER, SEO_UI } from '../content/seo-pages/chrome';
import { TESTIMONIALS, TESTIMONIAL_ORDER } from '../content/seo-pages/shared';
import '../styles/legal.css';
import '../styles/seo-page.css';

// The buyer-intent pages (/pricing, /whatsapp-ai-assistant, /industries/...).
// Everything renders at prerender time: the answer-first lead, facts, tables,
// FAQ and JSON-LD are in the static HTML for crawlers and AI answer engines.
// Content lives in src/content/seo-pages; each route module passes its page.

/** @typedef {{ label: string, path?: string, href?: string }} PageLink */

const href = (lang, link) => link.href || localePath(lang, link.path);

function Links({ lang, links }) {
  if (!links?.length) return null;
  return (
    <ul className="legal-actions">
      {links.map(link => (
        <li key={link.label}>
          <a href={href(lang, link)} {...(link.href ? { rel: 'noopener', target: '_blank' } : {})}>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Table({ table, label }) {
  return (
    <div className="legal-table-wrap" role="region" aria-label={label} tabIndex={0}>
      <table className="legal-table sp-table">
        <thead>
          <tr>
            {table.head.map((cell, i) => (
              <th key={i} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([first, ...rest], row) => (
            <tr key={row}>
              <th scope="row">{first}</th>
              {rest.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({ lang, section }) {
  return (
    <section className="sp-section">
      <h2 className="legal-h2">{section.h}</h2>
      {section.p?.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
      {section.list && (
        <ol className="sp-steps">
          {section.list.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      )}
      {section.table && <Table table={section.table} label={section.h} />}
      {section.p2?.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
      <Links lang={lang} links={section.links} />
    </section>
  );
}

function Quote({ id, lang }) {
  const quote = TESTIMONIALS[id];
  const text = quote[lang] || quote.en;
  const quoteLang = quote[lang] ? lang : 'en';
  return (
    <figure className="sp-quote">
      <blockquote lang={quoteLang} dir={quoteLang === 'ar' ? 'rtl' : 'ltr'}>
        <p>{text}</p>
      </blockquote>
      <figcaption>
        <img src={quote.logo} alt="" width="40" height="40" loading="lazy" decoding="async" />
        <span>
          <strong>{quote.name[lang]}</strong>
          {quote.place && <span>{quote.place[lang]}</span>}
        </span>
      </figcaption>
    </figure>
  );
}

function CtaRow({ lang, source }) {
  const ui = SEO_UI[lang];
  return (
    <div className="sp-cta-row">
      <a
        className="btn btn-primary btn-large"
        href={auditPath(lang)}
        onClick={() => trackEvent('PageAuditClick', { source })}
      >
        {ui.audit}
        <Icon name="arrow-right" size={16} className="sp-flip" />
      </a>
      <a
        className="btn btn-ghost btn-large"
        href={waLink(ui.waMessage)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('WhatsAppClick', { source })}
      >
        <Icon name="whatsapp" size={16} />
        {ui.whatsapp}
      </a>
    </div>
  );
}

/**
 * @param {{ lang?: 'ar'|'en', page: object, parent?: { path: string, ar: { crumb: string }, en: { crumb: string } },
 *           childPages?: object[], children?: import('react').ReactNode }} props
 * `children` renders an interactive tool under the answer (e.g. /whatsapp-link-generator).
 */
export default function SeoPage({ lang = 'ar', page, parent, childPages = [], children }) {
  const doc = page[lang];
  const ui = SEO_UI[lang];
  const source = page.path.slice(1).replace(/\//g, '-');
  const trail = [
    { name: ui.home, path: '/' },
    ...(parent ? [{ name: parent[lang].crumb, path: parent.path }] : []),
    { name: doc.crumb, path: page.path },
  ];
  const schemas = seoPageSchemas(page, lang, trail);

  return (
    <div className="sp-page">
      <a className="sp-skip" href="#main-content">
        {ui.skip}
      </a>
      <header className="sp-nav">
        <a className="legal-brand" href={homePath(lang)}>
          <img src="/logo.png" alt="" width="36" height="36" />
          <span>BznsFlow</span>
        </a>
        <nav className="sp-nav-links" aria-label={ui.navLabel}>
          {SEO_NAV.map(item => (
            <a
              key={item.path}
              href={localePath(lang, item.path)}
              aria-current={item.path === page.path ? 'page' : undefined}
            >
              {item[lang]}
            </a>
          ))}
        </nav>
        <div className="sp-nav-end">
          <a
            className="legal-lang"
            href={otherLanguagePath(lang, page.path)}
            hrefLang={lang === 'ar' ? 'en' : 'ar'}
            aria-label={ui.otherLanguage}
          >
            <Icon name="globe" size={15} />
            <span className="sp-lang-long">{ui.otherLanguage}</span>
            <span className="sp-lang-short" aria-hidden="true">
              {ui.otherLanguageShort}
            </span>
          </a>
          <a
            className="btn btn-primary sp-nav-cta"
            href={auditPath(lang)}
            onClick={() => trackEvent('PageAuditClick', { source: `${source}-nav` })}
          >
            {ui.auditShort}
          </a>
        </div>
      </header>

      <main id="main-content" className="sp-main">
        <nav className="sp-crumbs" aria-label={ui.breadcrumb}>
          <ol>
            {trail.map((step, index) => (
              <li key={step.path}>
                {index < trail.length - 1 ? (
                  <a href={localePath(lang, step.path)}>{step.name}</a>
                ) : (
                  <span aria-current="page">{step.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <article className="sp-article">
          <header className="sp-hero">
            <h1 className="legal-h1 sp-h1">{doc.h1}</h1>
            <p className="legal-updated">
              <time dateTime={page.updatedIso}>{doc.updated}</time>
            </p>
            <div className="sp-answer">
              <p className="sp-answer-label">{ui.inShort}</p>
              <p>{doc.lead}</p>
            </div>
            <CtaRow lang={lang} source={source} />
          </header>

          {children}

          {doc.facts && (
            <ul className="sp-facts" aria-label={ui.keyFacts}>
              {doc.facts.map(fact => (
                <li key={fact}>
                  <Icon name="check" size={16} />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          )}

          {doc.prices && (
            <ul className="sp-prices" aria-label={ui.plans}>
              {doc.prices.map(plan => (
                <li key={plan.name} className="sp-price">
                  <h2 className="sp-price-name">{plan.name}</h2>
                  <p className="sp-price-amount">{plan.price}</p>
                  <p className="sp-price-alt">{plan.alt}</p>
                  <ul>
                    {plan.points.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}

          {childPages.length > 0 && (
            <ul className="sp-children">
              {childPages.map(child => (
                <li key={child.path}>
                  <a href={localePath(lang, child.path)}>
                    <h2>{child[lang].crumb}</h2>
                    <p>{child[lang].description}</p>
                    <span className="sp-more">
                      {ui.readMore}
                      <Icon name="arrow-right" size={14} className="sp-flip" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}

          {doc.sections.map(section => (
            <Section key={section.h} lang={lang} section={section} />
          ))}

          {page.quote && <Quote id={page.quote} lang={lang} />}

          {page.testimonials && (
            <section className="sp-section">
              <h2 className="legal-h2">{ui.testimonials}</h2>
              <div className="sp-quotes">
                {TESTIMONIAL_ORDER.map(id => (
                  <Quote key={id} id={id} lang={lang} />
                ))}
              </div>
            </section>
          )}

          {doc.faq?.length > 0 && (
            <section className="sp-section sp-faq">
              <h2 className="legal-h2">{ui.faq}</h2>
              {doc.faq.map(({ q, a }) => (
                <details key={q}>
                  <summary>
                    <h3>{q}</h3>
                    <Icon name="chevron-down" size={18} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </section>
          )}

          <aside className="sp-band" aria-label={ui.nextStep}>
            <h2>{ui.bandTitle}</h2>
            <p>{ui.bandText}</p>
            <CtaRow lang={lang} source={`${source}-band`} />
          </aside>

          {page.related?.length > 0 && (
            <nav className="sp-related" aria-label={ui.related}>
              <h2>{ui.related}</h2>
              <ul>
                {page.related.map(path => (
                  <li key={path}>
                    <a href={localePath(lang, path)}>{ui.pageNames[path]}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </article>
      </main>

      <footer className="sp-footer">
        {SEO_FOOTER.map(group => (
          <nav key={group.en} aria-label={group[lang]}>
            <h2>{group[lang]}</h2>
            <ul>
              {group.paths.map(path => (
                <li key={path}>
                  <a href={localePath(lang, path)}>{ui.pageNames[path]}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <p className="sp-copy">© 2026 BznsFlow</p>
      </footer>

      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
      ))}
    </div>
  );
}
