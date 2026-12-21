# WhatsApp Business guides: weekly backlog

**Cadence:** one new guide a week, Arabic first, with an English twin, under `/guides/<slug>`. Started on 2026-12-06.

## How each guide is made

1. **Pick the next topic below.** Re-check demand with Google autocomplete (`hl=ar` and `hl=en`, `gl=om`). Autocomplete shows what people type, not volume.
2. **Check every fact against the primary source.** That means Meta's developer documentation (the Meta developer tools MCP, `devtools_discovery` then `devtools_docs`) or WhatsApp's own help pages. Name the source and the check date in the module's header comment. If a fact cannot be checked, leave it out.
3. **Write it in its own module,** `src/content/seo-pages/guide-<slug>.js`:
   - answer first, sections under question headings, an FAQ
   - illustrative examples labelled as such
   - no prices except from `config/billing-plans.js`
   - no reply-time or result claims
   - follow the humanizer rules
4. **Register it in four places:**
   - `GUIDE_SLUGS` and `GUIDE_PAGES` (`guides.js`)
   - `GUIDE_PAGES` (`src/lib/route-table.js`)
   - `PAGE_NAMES` (`chrome.js`)
   - `public/llms.txt`

   Then give it at least 3 inbound links and run `npm run gen:seo`.
5. **Release:**
   - free port 5199, then run `npm run test:release`
   - deploy from a clean `git archive`, staged with `--skip-domain`, then promote
   - run `node scripts/indexnow-ping.mjs /guides/<slug>`
   - request indexing in Search Console (URL inspection)

## Published

| Date | Slug | Main queries |
| --- | --- | --- |
| 2026-12-06 | whatsapp-business-verification | whatsapp green tick, توثيق واتساب للاعمال |
| 2026-12-06 | whatsapp-message-templates | whatsapp message templates, قوالب رسائل واتساب |
| 2026-12-06 | whatsapp-greeting-away-messages | whatsapp away message, greeting message |
| 2026-12-06 | click-to-whatsapp-ads | click to whatsapp ads, اعلانات واتساب |
| 2026-12-21 | whatsapp-api-pricing-oman | اسعار رسائل واتساب, whatsapp api pricing oman |
| 2026-12-21 | ramadan-eid-away-messages | رسالة غياب رمضان, eid away message |

## Next, in order

| Week of | Slug (proposed) | Evidence (autocomplete, gl=om, 2026-12-06) | Primary source to check |
| --- | --- | --- | --- |
| 2026-12-13 | whatsapp-broadcast | "whatsapp broadcast" (10: limit, charges, list) | Meta docs: marketing messages, messaging limits; WhatsApp help on broadcast lists |
| 2026-12-20 | connect-whatsapp-instagram | "connect whatsapp to instagram" (10), "ربط واتساب بالانستقرام" | WhatsApp and Instagram help (linking accounts, profile button) |
| 2026-12-27 | whatsapp-catalogue | "whatsapp catalogue" (10: image size, link) | WhatsApp Business help on catalogues; Meta commerce docs |
| 2027-01-03 | whatsapp-business-account-banned | "whatsapp business account banned" (10: solution, recover) | WhatsApp Business Messaging Policy; Meta docs on quality rating and enforcement |

Review this list on each checkpoint (2026-12-20, 2027-01-05) against Search Console queries pulled through mcp-gsc. A query that already shows impressions moves up.

## Quarterly re-check (from 2026-12-21)

Meta changes prices, menus and policies often, and stale how-to pages lose both rankings and AI citations.

1. Run `npm run seo:freshness`. It lists content pages not updated in 90 days (pass a number for another threshold).
2. For each one, re-check every fact against the source named in the module's header comment, and change what changed.
3. Bump `updatedIso`, the visible "updated" line and the page's `lastmod` in `src/lib/route-table.js`. Do this only when something really changed: a new date on unchanged text is not a refresh.
4. Rate-card pages (`whatsapp-api-pricing-oman`): re-read the USD list rate card on Meta's pricing page each quarter, and whenever Meta announces a change.
5. Seasonal pages (`ramadan-eid-away-messages`): update the expected dates each December for the coming Ramadan.
