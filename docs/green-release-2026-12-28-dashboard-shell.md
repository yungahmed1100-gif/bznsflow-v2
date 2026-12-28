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
