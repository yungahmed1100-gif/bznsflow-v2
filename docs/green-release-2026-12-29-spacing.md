# Spacing across the site and dashboard (2026-12-29)

Ahmed: "fix margins and spacing as well before deploying … of all website components". The message arrived just after the
Settings overlap fix had been published, so this is its own release.

## What was wrong, and the rule now

- **Dashboard rhythm.** Page blocks were 0 to 32px apart because margins added to their parent's gap. Now 16px between
  blocks, 4px from a title to its line, 24px before Contacts.
- **Expenses on a phone** had its words against the edge of the table. Each expense is now a card with labels, like orders.
- **Phone filters** wrapped into tall, cut-off cells. They stay on one line and slide sideways. Header buttons are full width.
- **Buyer pages:** the breadcrumb lines up with the sheet, the comparison table fits on a desktop, footer columns fill the
  row, and long footer links keep the same rhythm.
- **Link generator, Apex, audit, policy, AI Connections and plan cards:** blocks and buttons that touched have room.

## Guard

`tests/helpers/spacing-probe.mjs` fails when a box touches its neighbour or words touch their box. The navigation crawl runs
it, with the overlap check, on every public page and dashboard view, on desktop and phone. On the previous version it
reported 43 kinds of fault (some were sideways-scrolling tables, now excluded); on this one, none.

## Checks

1,302 unit tests, format, lint, Convex types, build and `npm audit` passed. All 16 browser groups passed on the final or
next-to-final code: after the last one-line style change (serial scanner) only the crawl, electronics and real estate,
dashboard and business-details suites were run again. The crawl made 17,048 checks on 96 public pages and 11 dashboards.
The home headline contrast in light mode still fails now and then (once in this round, passed on the rerun).

## Release

- **Website only:** `dpl_HhmXt7sZj2s2qZotMgahjj6McUju` from a clean archive of `1304166`. Convex unchanged.
- **After:** 11 pages return 200, unsigned dashboard requests get 401, all styles and the dashboard script are identical to
  the tested build, MCP health 17 of 17, no error logs.
- **Not proven live:** the signed-in dashboard in Ahmed's own account or on a real phone.

## Rollback

`npx vercel promote dpl_7gdtS7q2KFaATymPShj3UPbBnsDH --yes`.
