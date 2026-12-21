# Green release, 21–22 December 2026: SEO and AI-search, round 2

| | |
| --- | --- |
| Request | Ahmed: act on every SEO/GEO point listed after the gap release, with full control of the code and the browser. Plan approved: `~/.claude/plans/you-have-full-control-deep-glacier-*.md`. Ahmed skipped screenshots and YouTube; directories yes, Reddit drafted only. |
| Source | `0f93958` on `seo/gsc-gaps-2026-12-21` (adds `82c7843` and the docs commit on top of the live `3764ca9` release). |
| Website | `dpl_W4v7bSen8n8XJLtq1WULwgRveyBT`, from a clean `git archive`, staged with `--skip-domain`, promoted 2026-12-22. Rollback: `npx vercel promote dpl_Cb9cBhFt26bYijWitYyG97aN1koJ --yes` (round 1). No backend change. |

## What changed

- **New guides (Arabic and English):**
  - `/guides/whatsapp-api-pricing-oman`: the Oman row of Meta's USD rate card, effective 2026-10-01, read from Meta's own rate-card file on 2026-12-21.
  - `/guides/ramadan-eid-away-messages`: Ramadan 2027 expected on 8 February and Eid al-Fitr on 9 or 10 March, per Umm al-Qura and the Gulf press.
- **Home page:** a "WhatsApp guides" column in the footer (eight links) and a line to `/guides` under the FAQ, in both languages.
- **Search Console fixes** (findings in `seo/gsc-review-2026-12-21.md`):
  - link generator: a "+968 is Oman" FAQ
  - ads guide: an ad-context FAQ (Meta's `referral` webhook object)
  - away guide: quick-reply examples and an "automatic messages" FAQ
  - query-first titles for the templates guide and the API page
- **AI referrals:** PostHog registers a first-touch `ai_source` (chatgpt, perplexity, gemini, copilot or claude) from the referrer host or `utm_source`. Only that one word is kept. Public pages already sent `$referring_domain`; this makes AI traffic one filter.
- **Freshness:** `npm run seo:freshness` lists content pages older than 90 days. The quarterly routine is in `seo/guides-backlog.md`.
- **Dependencies:** `npm audit fix`, patch versions only: vite 6.4.6, and semver 7.8.6 and 6.3.2. The audit is now at 0.

## Checks

- Format, lint (no new findings), 1,289/1,289 unit tests, Convex typecheck, build and audit all passed.
- Browser suites all passed, including the nav crawl (which failed on round 1 until blog.whatsapp.com and whatsappbusiness.com were reviewed) and the responsive matrix (579 checks), except `home-browser`.
  - `home-browser` failed once on a `page.goto ERR_ABORTED` in the signed-in Paymob checkout step.
  - Rerun alone, it passed 372/372 twice on this build.
  - The pre-change commit `ab5dda0` showed the same error once. It is an existing flaky test, not this change.
- Staged and live:
  - new and changed URLs return 200 with their new titles
  - the home page carries 7 distinct guide links
  - the sitemap has 64 URLs
  - an unknown path returns 404

## Search engines

- IndexNow: 18 URLs, HTTP 200.
- Search Console (Ahmed's Chrome): indexing requested for 10 URLs:
  - English greeting guide, verification guide, ads guide, API page, link generator and both new guides
  - Arabic greeting guide (it had never been indexed), Oman pricing guide and Ramadan guide
- Sitemap resubmitted: read immediately, 64 pages discovered.

## Not done, needs Ahmed

- **Bing Webmaster Tools:** sign-in stopped at Google's account chooser (Ahmed's sign-in). After signing in, choose "Import from Google Search Console".
- **Clutch, GoodFirms, G2:** each needs an account. Copy and fields are in `seo/offsite-pack-2026-12.md`.
- **Reddit:** four drafts are in the same pack. Reddit blocks automated browsing, so threads are Ahmed's to pick, and nothing was posted.
- **Redirect (#3):** Vercel already redirects `bznsflowai.com` → `www` with a single 308. The extra hop for `http://bznsflowai.com` is Vercel's automatic HTTPS upgrade on the same host, which can't be configured. This is a platform limit, so nothing was changed.
