# Competitor discoverability gap analysis, 6 December 2026

**Method.** We crawled the public sitemaps, `robots.txt` and `llms.txt` of six alternatives named in the vault's `Market/Competitive-Landscape.md`, then grouped their URLs by section. We read Search Console through `mcp-gsc` (read-only; installed at `~/tools/mcp-gsc` and registered as the `gsc` MCP server for this project). We checked search demand with Google autocomplete (`hl=ar/en`, `gl=om`). Autocomplete shows what people type, not how often.

## What they publish

| Site | Indexed URLs (sitemap) | Arabic | What ranks for them |
| --- | ---: | --- | --- |
| respond.io | 15,590 | Blog (380), help centre (316), `/ar/alternatives/*` | Blog, help docs, named-competitor alternatives |
| Wati | 2,234 | Blog (40), free tools, pricing by country | **Free tools**: link generator, QR generator, chat button, pricing calculator, ban-risk checker; template library; `wati-vs-*` |
| SleekFlow | 7,313 | Blog (277) | Blog (link generators, green tick, templates), regional sites, customer stories |
| Gallabox | 183 | Homepage only | Case studies (62), `alternatives/*` and `compare/*`, AI template generator, free templates |
| WideBot | 252 | Full Arabic twin | Blog, solutions, integrations, its own encyclopedia |
| QwicLink (Muscat) | 55 | Full Arabic twin | Sector pages (clinics, gyms, cafés, coaches), 10 blog posts incl. "WhatsApp automation in Oman" |

All of them except QwicLink publish an `llms.txt`.

## Where BznsFlow stood (Search Console, mcp-gsc, 6 Dec)

- 28 days: 13 clicks and 95 impressions. 90 days: every query was a brand query, except "استقبال ذكي" (position 5.8) and "qualified inquiries".
- Google last read `sitemap.xml` on **2 December**, before the 48-URL release, so it still counts 22 URLs. The stale `/` sitemap entry still shows an error.
- URL inspection: `/en/pricing`, `/customers` and `/en/industries/real-estate` are already indexed with breadcrumbs. `/pricing`, `/whatsapp-ai-assistant` (both languages) and `/en/apex` are still "unknown to Google".

## Gaps and what we did

| Gap | Evidence | Done 2026-12-06 |
| --- | --- | --- |
| No free tool | Full autocomplete lists for "رابط واتساب", "انشاء رابط واتساب", "باركود واتساب", "whatsapp link generator", "whatsapp qr code", "whatsapp button for website"; Wati ranks with Arabic tool pages | `/whatsapp-link-generator` (AR/EN): wa.me link, QR code (PNG), website button. Runs in the browser and stores nothing. `WebApplication` schema |
| No guides or blog | Every competitor publishes Arabic guides; "whatsapp green tick", "business verification", "greeting message", "away message" and "message templates" each return full autocomplete lists | `/guides` hub plus three guides, each checked against Meta's documentation: verification (blue checkmark), message templates, greeting and away messages |
| Fewer pages for AI engines to cite | Competitors' `llms.txt` runs to 16–250 KB | `llms.txt` lists the new pages; `llms-full.txt` is generated from them |

## Recommended next, needing a decision or access

1. **Named-competitor comparison pages** ("BznsFlow vs Wati", `/alternatives/*`). respond.io, Gallabox and SleekFlow all rank with them. The risk is that competitor prices go stale (last checked 2026-10-25) and the claims rules. **Needs Ahmed's decision**; if yes, only facts from official pages, dated, with no superlatives.
2. **Resubmit the sitemap in Search Console** and delete the stale `/` entry. mcp-gsc can do this if it is re-authorised with write scope (`GSC_ALLOW_DESTRUCTIVE=true`, then `reauthenticate`), or Ahmed can do it in the Search Console UI.
3. **More guides, one a week**, from the autocomplete lists: WhatsApp Business API pricing in Oman (once Meta's Oman rate card is confirmed), click-to-WhatsApp ads, connecting WhatsApp to Instagram, WhatsApp catalogue.
4. **More sector pages**, matching QwicLink's clinics, cafés and coaches, once the matching Ascend pack or Catalyst copy is approved.
5. **A public help centre.** respond.io has 316 Arabic help pages. Our setup and support docs could be published the same way.
6. **Off-site authority** (unchanged from `strategy.md`): Google Business Profile, Omani directories, LinkedIn articles.
