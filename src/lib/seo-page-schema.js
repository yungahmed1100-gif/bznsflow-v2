// JSON-LD for the buyer-intent pages (src/content/seo-pages). Rendered in the page
// body by SeoPage, so the root bundle never carries page content. Built only from
// what the page shows: no ratings, no review markup (self-serving reviews are not
// eligible), no invented address.
import { SITE, urlFor } from '../routes-manifest.js';
import { PRICES } from '../content/seo-pages/shared.js';

const ORG = { '@id': `${SITE}/#organization` };
const AUTHOR = {
  '@type': 'Person',
  name: 'Ahmed Darwish',
  jobTitle: 'Founder, BznsFlow',
  sameAs: ['https://www.linkedin.com/in/ahmed-darwish-723822230/'],
};

/** A plan's price as Offers: monthly and yearly, in OMR. */
export function planOffers(plan, lang) {
  const url = urlFor('/pricing', lang);
  const offer = (price, duration, unit) => ({
    '@type': 'Offer',
    price,
    priceCurrency: 'OMR',
    url,
    availability: 'https://schema.org/InStock',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price,
      priceCurrency: 'OMR',
      billingDuration: duration,
      unitCode: unit,
    },
  });
  return [offer(PRICES[plan].monthly, 'P1M', 'MON'), offer(PRICES[plan].yearly, 'P1Y', 'ANN')];
}

/** Home › [parent] › page. */
export function breadcrumbSchema(trail, lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: urlFor(path, lang),
    })),
  };
}

/** The visible FAQ as FAQPage. */
export function faqSchema(faq, lang) {
  if (!faq?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

const PAGE_TYPE = { about: 'AboutPage', collection: 'CollectionPage', pricing: 'WebPage', customers: 'WebPage' };

/** Every schema block for one page, in one language. */
export function seoPageSchemas(page, lang, trail) {
  const doc = page[lang];
  const url = urlFor(page.path, lang);
  const webPage = {
    '@context': 'https://schema.org',
    '@type': PAGE_TYPE[page.schema] || 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: doc.seoTitle,
    description: doc.description,
    inLanguage: lang,
    dateModified: page.updatedIso,
    isPartOf: { '@id': `${SITE}/#website` },
    about: ORG,
    publisher: ORG,
  };
  if (page.schema === 'about') webPage.mainEntity = ORG;
  if (page.schema === 'collection')
    webPage.hasPart = (page.children || []).map(path => ({ '@type': 'WebPage', url: urlFor(path, lang) }));

  const blocks = [webPage, breadcrumbSchema(trail, lang)];

  if (page.schema === 'pricing')
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: doc.h1,
      url,
      itemListElement: ['catalyst', 'ascend'].map(plan => ({
        '@type': 'Service',
        '@id': `${url}#${plan}`,
        name: doc.prices[plan === 'catalyst' ? 0 : 1].name,
        provider: ORG,
        areaServed: ['Oman', 'GCC'],
        offers: planOffers(plan, lang),
      })),
    });

  if (page.schema === 'service')
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: doc.h1,
      description: doc.lead,
      serviceType: doc.crumb,
      url,
      provider: ORG,
      areaServed: ['Oman', 'GCC'],
      availableLanguage: ['Arabic', 'English'],
      offers: planOffers('catalyst', lang),
    });

  if (page.schema === 'article')
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: doc.h1,
      description: doc.description,
      inLanguage: lang,
      datePublished: page.updatedIso,
      dateModified: page.updatedIso,
      author: AUTHOR,
      publisher: ORG,
      mainEntityOfPage: { '@id': `${url}#webpage` },
      image: `${SITE}/og-image.jpg`,
    });

  if (page.schema === 'tool')
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      '@id': `${url}#app`,
      name: doc.h1,
      description: doc.description,
      url,
      inLanguage: lang,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'OMR' },
      provider: ORG,
    });

  const faq = faqSchema(doc.faq, lang);
  return faq ? [...blocks, faq] : blocks;
}
