# Green release, 28 December 2026: dashboard with a dark menu, five items and chats first

| | |
| --- | --- |
| Request | Ahmed: the reply panel covers the whole chat, add an X; the dashboard looks pale, has too many tabs and is not practical. |
| Base | `994cb75` on `origin/master`, the live release. |
| Previous website | `dpl_TVcQd3JjoRx8Cho4H46fiuuYkMhB` |

## Ahmed's decisions (28 December 2026)

- **Menu:** five items: Chats, the sector's work, Customers, Marketing, Settings. Insights opens from the work, Website from Settings, Audits from the admin dashboard. Nothing is deleted and old links keep working.
- **Look:** dark menu, white work area; cream only as the background.
- **First screen:** Chats, with those waiting for an answer first and customer details in a side panel that closes.
- **Impractical today:** reading and replying, finding what needs attention, too many clicks, long forms.

## What was wrong

- The closed 24-hour panel took most of the chat. With the website reminder and the founder bar above, about 230px was left for messages on a 1440×820 screen; there are now about 600.
- Cream on cream: menu, lists, bubbles and forms had nearly the same lightness, so nothing stood out.
- Up to nine menu items, then a second row of tabs.
- Every form showed all its fields at once.

## What changed

- **Closed chats:** one line, "Why?" and an X that folds the options to one line until the browser tab closes.
- **Chats:** filters All, Unanswered (with a count) and You reply; waiting chats first; exports in a ⋯ menu; the details panel opens by itself only where it fits beside the messages.
- **Forms:** follow-up rules read as one line with Change; "Add questions and answers" is folded; the business page is less than half its old length.
- **Website reminder:** one line, not on Chats, hidden for a week with its X.
- **"Set up follow-up message":** it had failed with "Couldn't reach Meta". Meta had six seconds to answer; a lookup now has 12 and a new template 25, both languages are sent together and one is enough. A failure now says which kind it is and logs Meta's numeric codes, never its text. The cause of the live failure was not logged at the time, so the time limit is the likely cause, not a proven one.
- **Server:** `conversations` accepts the chat filters in its existing `status` argument. Other callers get the same answer as before. No schema change.

The design rules are in `DESIGN.md`, "Owner dashboard shell".

## Checks

- 1,302 unit tests, format, lint, Convex typecheck, build, `npm audit` (0) and every browser suite passed on `277dde3`, with one exception.
- **Exception:** the home suite reports the orange words in the light-mode headline at 2.1:1 contrast (large text needs 3:1). The live site had the same result before this release, and nothing here touches that page. The checker misses it when the 3D scene is painted behind the text. With only that finding set aside, all 372 home checks pass. Left for Ahmed, since the headline is an approved design.
- Convex dry run against `rare-fish-465`: schema valid. The source contains the live commit and every `green*` tag.

## Release

- Ahmed said "deploy fixes" on 28 December 2026.
- **Convex** `rare-fish-465` first, then the **website** `dpl_C4WA2zxMLzTAVQgoFyWU7hU9dBVV`, both from a clean archive of `277dde3`; staged, then promoted.
- **After:** 11 pages return 200, the dashboard actions refuse unsigned requests with 401, no error logs.
- **Not proven live:** the signed-in dashboard on Ahmed's account, and a real "Set up follow-up message" submission to Meta, which stays the owner's click.

## Rollback

`npx vercel promote dpl_TVcQd3JjoRx8Cho4H46fiuuYkMhB --yes`. The previous website runs on the new functions. Never roll Convex back past `a72b7a8`.
