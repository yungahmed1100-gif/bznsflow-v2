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
