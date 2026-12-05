# Green release: SEO and AI-search pages, 5 December 2026

| | |
| --- | --- |
| Request | Ahmed: optimise SEO and GEO with best practice (discoveredlabs/awesome-aeo-seo) for discoverability and conversion. Scope chosen: technical work plus new buyer-intent pages plus visible conversion changes within the Ledger design; deploy once the release check passes. |
| Source | `e57e6dc` on branch `seo/geo-buyer-pages`, built on master `7d32896`, which contains the live `812b8eb`. |
| Convex | Not deployed: no change under `convex/`. |
| Website | `dpl_EU4QYXPrEoi54z25Xkm2X7DDk397`, staged with `--skip-domain` from a clean `git archive` of `e57e6dc` and promoted at 09:09:15Z. Ahmed later redeployed it as `dpl_AYxvybd1G4wPGzNERhQgrq26u7Pv`; live checks confirm it serves this release. |
| Rollback | `npx vercel promote dpl_2xU27S6c6EbrAEJvt8xdf6d1RhFT --yes` (the landing release). No backend change. |

## Baseline (Search Console, read-only, 1 Sep to 4 Dec 2026)

- 261 impressions, 70 clicks, average position 10.9. Every query was a brand search.
- Oman accounted for all 70 clicks.
- 22 sitemap URLs. A stale `/` entry is still submitted as a second sitemap.

## What changed

- **13 new pages, in Arabic and English** (26 URLs, sitemap 22 → 48), chosen from a fresh `hl=ar/en, gl=om` autocomplete harvest (`seo/keywords/harvest-gcc.mjs`): `/pricing`, `/whatsapp-ai-assistant`, `/instagram-ai-assistant`, `/whatsapp-business-api`, `/compare`, `/industries` and `/industries/{real-estate, retail, automotive, air-conditioning, fitness}`, `/customers`, `/about`.
  - One template, `src/pages/SeoPage.jsx`, renders content from `src/content/seo-pages`: an answer-first lead, facts, tables, price cards, quotes, an FAQ and a call to action.
  - JSON-LD is rendered in the body: BreadcrumbList, FAQPage, and OfferCatalog, Service or Article to fit the page.
- **Claims:**
  - Prices are read from `config/billing-plans.js`.
  - The seven approved quotes appear verbatim and attributed.
  - MyBizBay figures are stated with their source and window.
  - Meta pricing facts were checked on 2026-12-05 (service messages charged again since 2026-10-01); the pages link to Meta's own rates rather than quoting them.
- **Corrections:** the homepage FAQ answer and the tiers note said "setup fee, 90-day minimum". They now state the current terms: no setup fee, no minimum term.
- **Bundle:** `src/lib/route-seo.js` reads generated titles (`scripts/gen-seo-meta.mjs`, checked in prebuild) instead of importing every legal document. Home modulepreloads went from 26 to 23.
- **Conversion:**
  - The homepage has a client-quotes section, Pricing and Industries links in the nav, and footer links to every new page.
  - `/audit` now explains what to expect, with an FAQ.
  - `AuditBooked` and `ApexRequestSubmit` are tracked as custom events, so running ads that optimise for the click-level Schedule event are unaffected.
  - Fixed the Solutions WhatsApp prefill.
- **Discovery:**
  - `llms.txt` updated, and `llms-full.txt` generated from the page content.
  - Bingbot and Applebot-Extended entries in `robots.txt`.
  - `/.well-known/security.txt`, an IndexNow key file and `scripts/indexnow-ping.mjs`.
  - A bilingual 404, and `X-Robots-Tag: noindex` on `/__spa-fallback`.
  - `og:locale` changed from `ar_AE` to `ar_AR`.
- **Speed:** preload of the headline font, and a Poppins metric fallback. English-page CLS went from 0.16 to about 0; every page is under 0.1.

## Evidence

- **Release check on the committed source:** format, lint (no new findings), the full unit suite including 10 new guard tests (`tests/seo-pages.test.mjs`), Convex typecheck, build, `npm audit`, and every browser suite. Among them: home 372, audit 40, geo 46, the navigation crawl with 6,842 checks on 80 public pages and 11 dashboards and 0 known problems, and Ascend end-to-end 107.
- **Two browser failures found and fixed before release:** a link contrast problem on `/audit`, and a schema `name` that had picked up the title suffix.
- **`npm run seo:audit` against the local build:** 0 errors on 48 pages. All warnings are oversized images; the client logos were resized to 96 px.
- **Staged deployment:** every key page returned 200, the noindex header was present, and an unknown path returned 404.
- **Live:** the new pages return 200, the homepage quotes are served, the sitemap has 48 URLs and `/__spa-fallback` sends noindex.
- **Independent code review:** no critical or high findings. The medium ones are fixed: page-scoped schema `@id`s, prices and the audit length read from config, and a qualifier under the homepage quotes.

## Not done (needs Ahmed, or later)

- In Search Console: delete the stale `/` sitemap entry, and request indexing for `/pricing` and `/whatsapp-ai-assistant`.
- Add the site to Bing Webmaster Tools (import from Search Console).
- Run `node scripts/indexnow-ping.mjs` once the key file is confirmed live.
- Off-site authority work (Google Business Profile, directories, LinkedIn) and AI-visibility measurement (`seo/ai-visibility-prompts.md`).
- No claim is made about rankings, traffic or AI citations. Measure from the baseline above.

## Follow-up release: WhatsApp alert for audit bookings (switched off)

| | |
| --- | --- |
| Request | Ahmed: Layla should notify him on WhatsApp (+968 99656590) for every new audit booking, without breaking anything. |
| Source | `eacacba` (on top of `e57e6dc`): `api/_lib/audit-whatsapp.js`, wired into `api/_lib/audit-api.js` in parallel with the email. |
| Website | `dpl_ANgbwrMyxUY6gvjDVcdTmXuavGFj`, from a clean archive, promoted at 09:43:09Z. Rollback: `dpl_EU4QYXPrEoi54z25Xkm2X7DDk397`. |
| Settings | `AUDIT_WHATSAPP_TOKEN` and `AUDIT_WHATSAPP_PHONE_NUMBER_ID` set by Ahmed as Sensitive; `AUDIT_WHATSAPP_TO=96899656590`; `AUDIT_WHATSAPP_ALERT_ENABLED=false`. |
| Template | `audit_booking_alert` (English, Utility, positional variables {{1}}–{{4}}), submitted by Ahmed in WhatsApp Manager; approval pending at release time. |

- **Evidence:**
  - Release check passed, except `owner-browser`, which timed out once on a nav click. It passed 69/69 on two reruns, and the change is API-only.
  - The suites the check skipped after that failure were run separately and passed, including Ascend end-to-end 107.
  - 14 audit tests with a fake fetcher: the alert stays off by default, Layla's credentials are never borrowed, and a refusal never affects the booking or email.
  - Staged and live: the booking slots API answers normally.
- **To switch on:** once Meta approves the template, set `AUDIT_WHATSAPP_ALERT_ENABLED=true`, redeploy, make one test booking, then cancel it in the Audits tab. Setting it back to `false` stops alerts after the next redeploy.

## Follow-up release: free WhatsApp link tool, guides and plainer homepage copy (6 December 2026)

| | |
| --- | --- |
| Request | Ahmed: optimise discoverability, SEO, AEO and GEO against competitors and similar apps, using mcp-gsc; then "deploy". |
| Source | `07d46a8` on `seo/geo-buyer-pages` (also carries `cfdf114`, the humanized homepage copy), on top of the live `eacacba`. |
| Website | `dpl_2TB8jLdRdzU3LpMTvHADrkYcJfXf`, from a clean `git archive`, staged with `--skip-domain` and promoted at 21:17:28Z. Rollback: `npx vercel promote dpl_ANgbwrMyxUY6gvjDVcdTmXuavGFj --yes`. No backend change. |

- **What changed:** `/whatsapp-link-generator` (wa.me link, QR code, website button, runs in the browser), the `/guides` hub and three guides checked against Meta's documentation, nav, footer, `llms.txt`, and a sitemap of 58 URLs. Gap analysis: `seo/competitors/gap-analysis-2026-12-06.md`.
- **Evidence:**
  - The release check passed. The first run found one new external host (`faq.whatsapp.com`), which is now on the reviewed list; the rerun passed in full.
  - Navigation crawl: 7,850 checks on 90 pages and 11 dashboards.
  - Ascend end-to-end: 107 checks.
  - On the staged and live deployments, every new URL returns 200 and an unknown path returns 404.
  - Live: the sitemap has 58 URLs and the new homepage copy is served.
- **IndexNow:** 18 URLs submitted (HTTP 200).
- **Search Console baseline (mcp-gsc, 6 Dec, 28 days):** 13 clicks, 95 impressions, average position 11.4, almost all brand queries. Google last fetched the sitemap on 2 December.
- **Not done:** resubmit the sitemap and delete the stale `/` entry in Search Console (Ahmed, or mcp-gsc with write scope); a decision on named-competitor comparison pages.

## Same day: Search Console, Business Profile and the first weekly guide (6 December 2026)

- **Search Console** (done in Ahmed's browser):
  - `sitemap.xml` resubmitted; Google read it immediately and found 58 pages.
  - The stale `/` sitemap entry ("Sitemap is HTML") was removed.
  - Indexing requested for `/pricing`, `/whatsapp-ai-assistant`, `/whatsapp-link-generator`, `/guides` and `/guides/click-to-whatsapp-ads`. All were "Discovered – currently not indexed" or unknown to Google before.
- **Google Business Profile:** the profile already existed and was verified ("bznsflow", service area). Two edits are pending Google's review:
  - a WhatsApp chat link (`wa.me/201036755930`, the website's number)
  - a new description, replacing one that said "based in the Netherlands" and carried the withdrawn "within seconds" claim
  - **Not changed, pending Ahmed:** the name (lowercase "bznsflow"), the category ("E-commerce service") and the service area (it includes "Cairo, IL, USA").
- **Guide:** `/guides/click-to-whatsapp-ads`, commit `37f7a61`, `dpl_Ggpnagq1inEz5sbM6eBM8dJgxWGe`, promoted at 21:54:53Z.
  - Rollback: `dpl_2TB8jLdRdzU3LpMTvHADrkYcJfXf`.
  - Release check passed (crawl: 8,034 checks on 92 pages); IndexNow 8 URLs sent; the sitemap has 60 URLs.
  - Weekly process and backlog: `seo/guides-backlog.md`.
