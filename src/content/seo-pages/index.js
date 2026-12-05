// Every buyer-intent page by Arabic path. Read by the build scripts and tests
// (scripts/gen-seo-meta.mjs, scripts/gen-llms-full.mjs, tests/seo-pages.test.mjs).
// Route modules import their own page file directly, so each route chunk carries
// only its own copy.
import pricing from './pricing.js';
import whatsappAiAssistant from './whatsapp-ai-assistant.js';
import instagramAiAssistant from './instagram-ai-assistant.js';
import whatsappBusinessApi from './whatsapp-business-api.js';
import compare from './compare.js';
import customers from './customers.js';
import about from './about.js';
import { INDUSTRIES_HUB, SECTOR_PAGES, SECTORS } from './industries.js';

export const SEO_CONTENT_PAGES = Object.freeze(
  Object.fromEntries(
    [
      pricing,
      whatsappAiAssistant,
      instagramAiAssistant,
      whatsappBusinessApi,
      compare,
      INDUSTRIES_HUB,
      ...SECTORS.map(slug => SECTOR_PAGES[slug]),
      customers,
      about,
    ].map(page => [page.path, page]),
  ),
);
