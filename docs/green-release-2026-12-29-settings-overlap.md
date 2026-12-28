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

## Checks

1,302 unit tests, format, lint, Convex typecheck, build and `npm audit` (0) passed. 15 of 16 browser groups passed first time. The other stopped at the known light-mode headline contrast on the home page (`h1 > .mark`, intermittent, code unchanged); the home suite then passed all 372 checks on a second run.

## Release

- **Website only:** `dpl_7gdtS7q2KFaATymPShj3UPbBnsDH` from a clean archive of `08d38af`, promoted after Ahmed said "deploy". Convex unchanged.
- **After:** 11 pages return 200, unsigned dashboard requests get 401, the live dashboard script and styles are identical to the tested build, MCP health 17 of 17, no error logs.
- **Not proven live:** the signed-in Settings page in Ahmed's own account.

## Rollback

`npx vercel promote dpl_5hAwY6CiN9GNDiXSDQ5SzQGSbrJ2 --yes`.
