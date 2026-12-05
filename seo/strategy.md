# Keyword and page strategy: Oman and the GCC, Arabic first

**Updated 2026-12-05.** This replaces the September plan, which aimed at English speakers worldwide and at "AI receptionist" and voice. BznsFlow does not offer voice. Its market is owner-run SMEs in Oman and the GCC, and they buy in Arabic first. The September data stays in `keywords/all-keywords.txt` and `keywords/clusters.md` for reference.

## Where we start (Search Console, 1 Sep to 4 Dec 2026)

- **261 impressions and 70 clicks.** Every query was a brand search: "bzns", "bznsbuilder", "bzns whatsapp".
- **No visibility for buyer queries.**
- 86 of the impressions came from Oman, which also produced all 70 clicks. Egypt (66 impressions) and Saudi Arabia (21) follow.
- **Sitemap:** Google reads `/sitemap.xml`. A stale homepage entry is still submitted as a second sitemap; Ahmed should delete it in Search Console.

## New data: `keywords/harvest-gcc.mjs`

Google autocomplete with `hl=ar&gl=om` and `hl=en&gl=om` returned 596 unique suggestions (`keywords/gcc-keywords.txt`). Autocomplete shows what people ask, not how often, so read it for intent, not volume.

| Cluster (what people type) | Owning page |
| --- | --- |
| رد آلي واتساب، بوت رد آلي واتساب، كيف اسوي رد آلي واتساب، شات بوت واتساب، whatsapp chatbot for business, chatbot whatsapp arabic | `/whatsapp-ai-assistant` |
| ما هو واتساب API، whatsapp api how it works, whatsapp api oman, whatsapp business api vs app | `/whatsapp-business-api` |
| سعر واتساب API، whatsapp api pricing, whatsapp api how much, cost of whatsapp chatbot, ai customer service price | `/pricing` (Meta's own charges are explained on `/whatsapp-business-api`) |
| بوت رد تلقائي انستقرام، instagram dm automation | `/instagram-ai-assistant` |
| شات بوت واتساب مجاني، free whatsapp chatbot, ai customer service vs human, chatbot vs ai | `/compare` |
| ai services for real estate agents, ai answering service for real estate | `/industries/real-estate` |
| sector + WhatsApp (stores, workshops, AC, gyms) | `/industries/*` |
| arabic ai customer service | `/whatsapp-ai-assistant`, `/about` |

Some clusters we ignore on purpose:

- **"free" queries.** We don't offer a free plan. `/compare` answers them honestly: the app's auto-replies are free and fixed, and anything smarter costs at least Meta's charges.
- **Navigational queries for other brands**, such as "oman air whatsapp".

## How every page is written

1. **One page per question.** How closely a page answers the question asked is the strongest citation signal in the AEO research.
2. **The answer comes first.** Every page opens with a two-to-three-sentence answer AI answer engines can quote whole. Prices and dates are stated outright, which the research links to more citations.
3. **Each section stands alone,** under a heading phrased as a question. Tables only where a comparison helps.
4. **The visible FAQ is mirrored in `FAQPage` schema,** alongside `BreadcrumbList`, `WebPage` and a schema type that fits the page (`OfferCatalog`, `Service`, `Article`, `AboutPage`, `CollectionPage`). No rating markup.
5. **Claims come only from the vault:** `Market/Pricing`, `Market/Product-Marketing-Context`, `Resources/Tech-Stack` and verbatim `Testimonials`. `tests/seo-pages.test.mjs` checks prices against `config/billing-plans.js` and blocks forbidden claims.
6. **No orphans:** at least three internal links in to every page. The header, footer and related links enforce this.
7. **Arabic and English:** Arabic first, with the English page under `/en`. Both go into the sitemap with reciprocal hreflang.

## Not done yet (in order)

1. **Off-site authority.** The research ranks earned media, reviews and directories above anything we can do on our own pages. Next steps: Google Business Profile, Omani business directories, LinkedIn articles, and answers in relevant Reddit and Arabic community threads.
2. **Bing Webmaster Tools.** Import the site from Search Console; Bing feeds ChatGPT search and Copilot. After each release, run `node scripts/indexnow-ping.mjs`.
3. **More pages, if the data supports them:** Saudi and UAE pages, more sectors (clinics only once that pack is released), and a case study per client who approves one.
4. **Measurement:** the prompt set in `ai-visibility-prompts.md`, run three times a month.

## Expectations

- Brand and long-tail Arabic queries with little competition: the first impressions in 2 to 6 weeks.
- The pricing and WhatsApp API pages: 1 to 3 months.
- AI citations depend more on third-party mentions than on these pages, so off-site work comes next. None of this is a ranking or traffic promise.
