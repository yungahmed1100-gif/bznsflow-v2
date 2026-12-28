# Green release — Settings: nothing overlaps, nothing typed is lost (2026-12-29)

Ahmed sent a screenshot of Settings › Business details with the alert setting drawn over the business document: "fix it and insure that there are no mistakes what so ever operationally and design wise".

## Causes and fixes

| Fault on the live version | Cause | Fix |
| --- | --- | --- |
| The alert setting was drawn over the document (desktop, every sector with an alert setting) | The Settings grid's default rows shrink to the window; the document block has `min-height: 0`, so it spilled | Rows are as tall as their content (`dashboard-shell.css`) |
| Follow-up rules and the alert days reset while being edited | The dashboard re-reads settings every minute as new objects, which refilled the forms | Only a changed value refills a form (`RulesForm.jsx`, `IndustrySetup.jsx`) |
| Unsaved document text was lost on leaving the page or opening the Catalog tab | The text lived in the page only | `useUnsavedText`: kept while moving around, and a reload asks first |
| BznsBrain "Publish" could send the older saved text | The page never heard about unsaved edits | They are saved first; the same before accepting a suggestion |
| Bold document text and field values, broken Write/Preview box, stray "·", buttons touching a line | General form rules outranked the page's own | Fixed in `dashboard-finish.css`; the editor has its own sheet, `business-editor.css` |

## Why the last release missed it

Its screenshots used an empty business document, and overflow and accessibility checks do not notice one block drawn over another. Now:

- `tests/helpers/overlap-probe.mjs` lists every pair of texts or controls drawn over each other. The navigation crawl runs it on every page of all 11 dashboards.
- `tests/business-details-browser.mjs` edits, leaves, returns, saves and publishes a full document in two sectors, and checks the layout at five sizes in both languages. Its rule, draft and overlap checks were seen failing on the previous live version.
