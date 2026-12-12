// Guards for the buyer-intent pages (src/content/seo-pages, 2026-12-05) and the
// metadata every indexable page shows in search results and AI answers.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { SEO_CONTENT_PAGES } from '../src/content/seo-pages/index.js';
import { SECTORS } from '../src/content/seo-pages/industries.js';
import { GUIDE_SLUGS } from '../src/content/seo-pages/guides.js';
import { SEO_NAV, SEO_FOOTER, SEO_UI } from '../src/content/seo-pages/chrome.js';
import { PRICES, TESTIMONIALS, TESTIMONIAL_ORDER } from '../src/content/seo-pages/shared.js';
import { SEO_META } from '../src/content/seo-meta.generated.js';
import { GUIDE_PAGES, INDUSTRY_PAGES, SEO_PAGES } from '../src/lib/route-table.js';
import { routeSeo } from '../src/lib/route-seo.js';
import { seoPageSchemas } from '../src/lib/seo-page-schema.js';
import { BILLING_PLANS } from '../config/billing-plans.js';

const LANGS = ['ar', 'en'];
const pages = Object.values(SEO_CONTENT_PAGES);
const sitemapPaths = new Set(SEO_PAGES.map(page => page.path));
const englishPath = path => (path === '/' ? '/en' : `/en${path}`);

/** Every string a page shows, minus the labelled illustrative examples. */
function claimText(page, lang) {
  const doc = page[lang];
  const sections = doc.sections.filter(s => !/illustrative|مثال توضيحي/.test(s.h));
  return [
    doc.lead,
    doc.description,
    ...(doc.facts || []),
    ...(doc.prices || []).flatMap(p => [p.price, p.alt, ...p.points]),
    ...sections.flatMap(s => [...(s.p || []), ...(s.p2 || []), ...(s.list || []), ...(s.table?.rows.flat() || [])]),
    ...(doc.faq || []).flatMap(f => [f.q, f.a]),
  ].join('\n');
}

test('every content page is in the route table, and the sector list agrees', () => {
  for (const page of pages) assert.ok(sitemapPaths.has(page.path), `${page.path} is not in the sitemap`);
  assert.deepEqual(INDUSTRY_PAGES, SECTORS);
  assert.deepEqual(GUIDE_PAGES, GUIDE_SLUGS);
});

test('every page has complete copy in both languages', () => {
  for (const page of pages)
    for (const lang of LANGS) {
      const doc = page[lang];
      for (const key of ['crumb', 'seoTitle', 'description', 'h1', 'updated', 'lead'])
        assert.ok(doc?.[key]?.trim(), `${page.path} ${lang} has no ${key}`);
      assert.ok(doc.sections.length > 0, `${page.path} ${lang} has no sections`);
      assert.equal(
        doc.sections.length,
        page[lang === 'ar' ? 'en' : 'ar'].sections.length,
        `${page.path} languages differ`,
      );
      assert.match(page.updatedIso, /^\d{4}-\d{2}-\d{2}$/);
    }
});

test('titles and descriptions fit a search result and are unique across the site', () => {
  const titles = new Map();
  const descriptions = new Map();
  for (const path of sitemapPaths)
    for (const lang of LANGS) {
      const { title, description } = routeSeo(lang === 'ar' ? path : englishPath(path));
      assert.ok(title.length >= 30 && title.length <= 65, `${lang} ${path} title is ${title.length} chars: ${title}`);
      assert.ok(
        description.length >= 110 && description.length <= 160,
        `${lang} ${path} description is ${description.length} chars`,
      );
      assert.ok(!titles.has(title), `${path} and ${titles.get(title)} share a title`);
      assert.ok(!descriptions.has(description), `${path} and ${descriptions.get(description)} share a description`);
      titles.set(title, path);
      descriptions.set(description, path);
    }
});

test('the generated metadata is current', () => {
  execFileSync(process.execPath, ['scripts/gen-seo-meta.mjs', '--check'], { stdio: 'pipe' });
  for (const page of pages)
    for (const lang of LANGS) assert.equal(SEO_META[page.path][lang].title, page[lang].seoTitle);
});

test('prices on the pages are the billing prices', () => {
  assert.equal(PRICES.catalyst.monthly, String(BILLING_PLANS.catalyst.monthly.baisa / 1000));
  assert.equal(PRICES.ascend.yearly, String(BILLING_PLANS.ascend.yearly.baisa / 1000));
  const allowed = new Set(
    [
      ...Object.values(PRICES).flatMap(p => [p.monthly, p.yearly]),
      ...['catalyst', 'ascend'].map(plan =>
        String((BILLING_PLANS[plan].monthly.baisa * 12 - BILLING_PLANS[plan].yearly.baisa) / 1000),
      ),
    ].map(Number),
  );
  for (const page of pages)
    for (const lang of LANGS) {
      const text = claimText(page, lang);
      const amounts = [...text.matchAll(/OMR\s?(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s?ر\.ع/g)].map(m =>
        Number(m[1] || m[2]),
      );
      for (const amount of amounts) assert.ok(allowed.has(amount), `${page.path} ${lang} quotes OMR ${amount}`);
    }
});

test('no page makes a claim the vault forbids', () => {
  const forbidden = [
    /guarantee(?!d sales)(?! offered)/i,
    /voice agent/i,
    /\b78%/,
    /under 30 seconds/i,
    /24\/7/,
    /perfect/i,
  ];
  for (const page of pages)
    for (const lang of LANGS) {
      const text = claimText(page, lang).replace(/do not (promise|offer)[^.]*\./gi, '');
      for (const pattern of forbidden) assert.doesNotMatch(text, pattern, `${page.path} ${lang}`);
    }
});

test('quotes are attributed and every approved quote is shown on /customers', () => {
  assert.deepEqual([...TESTIMONIAL_ORDER].sort(), Object.keys(TESTIMONIALS).sort());
  for (const quote of Object.values(TESTIMONIALS)) {
    assert.ok(quote.en && quote.name.en && quote.name.ar && quote.logo);
    assert.ok(readFileSync(`public${quote.logo}`).length > 0, `${quote.logo} is missing`);
  }
  for (const page of pages) if (page.quote) assert.ok(TESTIMONIALS[page.quote], `${page.path}: unknown quote`);
});

test('every link goes to a real page with a name, and no new page is an orphan', () => {
  const inbound = new Map(pages.map(page => [page.path, 0]));
  const count = path => inbound.has(path) && inbound.set(path, inbound.get(path) + 1);
  const known = path => path === '/' || sitemapPaths.has(path);
  for (const page of pages) {
    const links = [
      ...page.related,
      ...(page.children || []),
      ...LANGS.flatMap(lang => page[lang].sections.flatMap(s => (s.links || []).filter(l => l.path).map(l => l.path))),
    ];
    for (const path of new Set(links)) {
      assert.ok(known(path), `${page.path} links to ${path}, which is not a page`);
      if (path !== page.path) count(path);
    }
    for (const path of page.related)
      assert.ok(SEO_UI.en.pageNames[path] && SEO_UI.ar.pageNames[path], `no name for ${path}`);
  }
  for (const item of SEO_NAV) count(item.path);
  for (const path of SEO_FOOTER.flatMap(group => group.paths)) {
    assert.ok(known(path), `footer links to ${path}`);
    count(path);
  }
  for (const [path, links] of inbound) assert.ok(links >= 3, `${path} has only ${links} inbound links`);
});

test('llms.txt lists every new page, and llms-full.txt is built from them', () => {
  const llms = readFileSync('public/llms.txt', 'utf8');
  for (const page of pages)
    assert.ok(llms.includes(`https://www.bznsflowai.com/en${page.path}`), `${page.path} missing`);
  execFileSync(process.execPath, ['scripts/gen-llms-full.mjs'], { stdio: 'pipe' });
  const full = readFileSync('public/llms-full.txt', 'utf8');
  for (const page of pages) for (const lang of LANGS) assert.ok(full.includes(page[lang].h1), `${page.path} ${lang}`);
});

test('every page has parseable schema with breadcrumbs and its FAQ', () => {
  for (const page of pages)
    for (const lang of LANGS) {
      const trail = [
        { name: 'Home', path: '/' },
        { name: page[lang].crumb, path: page.path },
      ];
      const blocks = JSON.parse(JSON.stringify(seoPageSchemas(page, lang, trail)));
      const types = blocks.map(b => b['@type']);
      assert.ok(types.includes('BreadcrumbList'), `${page.path} has no breadcrumbs`);
      if (page[lang].faq?.length) assert.ok(types.includes('FAQPage'), `${page.path} has no FAQPage`);
      assert.ok(!JSON.stringify(blocks).includes('aggregateRating'), 'no rating markup');
    }
});

// A sitemap date is the only signal search engines get that a page changed.
// Pages that state a price must not carry a date older than the last pricing change.
test('price-bearing pages carry a sitemap lastmod no older than the repricing', async () => {
  const { SEO_PAGES } = await import('../src/lib/route-table.js');
  const PRICING_RELEASE = '2026-12-10';
  const priceBearing = [
    '/',
    '/pricing',
    '/compare',
    '/about',
    '/industries',
    '/whatsapp-ai-assistant',
    '/instagram-ai-assistant',
    '/whatsapp-business-api',
  ];
  for (const path of priceBearing) {
    const entry = SEO_PAGES.find(page => page.path === path);
    assert.ok(entry, `${path} is in the sitemap`);
    assert.ok(entry.lastmod >= PRICING_RELEASE, `${path} lastmod ${entry.lastmod} predates ${PRICING_RELEASE}`);
  }
});
