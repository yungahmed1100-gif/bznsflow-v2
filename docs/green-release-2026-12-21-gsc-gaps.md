# Green release, 21 December 2026: Search Console gap content

| | |
| --- | --- |
| Request | Ahmed: find keywords the site is shown for without content, write it, add it to the website, "deploy it to production". |
| Source | `3764ca9` on `seo/gsc-gaps-2026-12-21`, on top of the live `ab5dda0`. |
| Website | `dpl_Cb9cBhFt26bYijWitYyG97aN1koJ`, from a clean `git archive`, staged with `--skip-domain`, promoted 2026-12-21. Rollback: `npx vercel promote dpl_DdLQEbKmZphss5BVQjJNYeHocwXa --yes`. No backend change. |

- **Evidence (12-month Search Console export, 2026-12-21):** "away, leave a message" and its variants about 410 impressions at position about 8 with no clicks, and no page used the phrase. Smaller gaps: setting greeting and away messages from desktop, the "Tools tab missing" follow-ups, Meta Verified price, WhatsApp ad cost, WhatsApp vs Business vs API, "meta tech provider badge".
- **What changed:** greeting and away guide (meaning of the About line, desktop, troubleshooting, examples; now its own module), verification guide (free Official Business Account request vs paid Meta Verified, no price quoted), ads guide (ad cost), API page (three-way table), about page (what a Tech Provider is; Meta lists no badge). New titles and descriptions; sitemap lastmod 2026-12-21 for the guides, the API page and about.
- **Checks:** format, lint, 1,288 unit tests, Convex typecheck and build passed. `npm audit` failed on two advisories in existing dependencies (vite dev server, critical; semver, moderate), not in this change and not in the static site; to fix separately. Browser suites run outside the release script because the audit stops it. Staged and live: the 8 changed URLs return 200 with the new titles, the sitemap carries 12 updated dates, an unknown path returns 404.
- **IndexNow:** 10 URLs, HTTP 200.
- **Not done:** request indexing in Search Console (URL inspection) for the five English and Arabic pages; review clicks on the gap queries at the 2027-01-05 checkpoint.
