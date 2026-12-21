// Which content pages are due a re-check against Meta's and WhatsApp's own pages.
//
//   npm run seo:freshness            pages not updated in 90 days
//   npm run seo:freshness -- 30      a different threshold, in days
//
// A report, not a test: an ageing page should prompt a re-check, never block a release.
// Re-check the facts, change what changed, then bump updatedIso and the visible "updated" date.
import { SEO_CONTENT_PAGES } from '../src/content/seo-pages/index.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const DEFAULT_MAX_AGE_DAYS = 90;

const maxAgeDays = Number(process.argv[2]) || DEFAULT_MAX_AGE_DAYS;
const today = new Date();

const pages = Object.values(SEO_CONTENT_PAGES)
  .filter(page => page.updatedIso)
  .map(page => ({
    path: page.path,
    updatedIso: page.updatedIso,
    ageDays: Math.floor((today - new Date(`${page.updatedIso}T00:00:00Z`)) / DAY_MS),
  }))
  .sort((a, b) => b.ageDays - a.ageDays);

const due = pages.filter(page => page.ageDays >= maxAgeDays);
console.log(`${pages.length} content pages; ${due.length} not updated in ${maxAgeDays} days.`);
for (const page of due) console.log(`  ${page.updatedIso}  ${String(page.ageDays).padStart(4)} days  ${page.path}`);
