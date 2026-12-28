# Green release, 28 December 2026: every message visible, chats kept, one-tap follow-up

| | |
| --- | --- |
| Request | Ahmed: see, hear, watch or click anything a customer sends; message customers after 24 hours; see the saved chats again. |
| Base | `22f528e` on `seo/gsc-gaps-2026-12-21`, which contains the live `0f93958`. |
| Previous website | `dpl_W4v7bSen8n8XJLtq1WULwgRveyBT` |

## Ahmed's decisions (28 December 2026)

- Chats and broadcast records stay until the business deletes the contact or closes its account. Clinical text still goes after a day.
- Chats from an earlier number connection are shown, read-only.
- After 24 hours, one tap sends an approved follow-up template.
- Layla's reading of voice notes and photos is to be switched on.

## Why chats opened empty

Messages and broadcast recipients were deleted after 30 days. A read-only check on 28 December found one WhatsApp message left across 101 conversations and no broadcast recipients. This release stops the deletion; it does not bring back what was already deleted.

## What changed

- **Incoming messages:** locations, contact cards, catalog orders, form answers and shared Instagram posts are stored as readable, clickable text. When Meta sends no content, the chat says so.
- **Retention:** `KEPT_MS` (a century) replaces 30 days. Rows still carrying the old date are extended by maintenance, not deleted.
- **Deletion:** a contact with a very long chat is deleted in passes. Account and chat resets also remove stored files.
- **Earlier connections:** listed and searchable with an "Earlier connection" label; no reply, no Layla switch.
- **Follow-up:** `chat_followup` (Arabic and English, marketing, with the opt-out button). The manager's click submits it to Meta; it is sent through the existing broadcast path, so consent, opt-out and limits still apply.
- **Public data-deletion page:** updated in both languages.
- **Dependencies:** hono, axios and koa updated for new advisories; `npm audit` reports 0.

## Checks

- 1,297 unit tests, format, lint, Convex typecheck, build, `npm audit` (0) and every browser suite passed.
- Convex dry run against `rare-fish-465`: schema valid, no index deleted.
- Lineage: the source contains the live commit and every `green*` tag.
- Alibaba probe with synthetic samples: both the voice and photo models answer 403 `insufficient_quota`. Until paid usage is on, Layla asks the customer to type, as before.

## Release

- Ahmed said "deploy" and "commit to production" on 28 December 2026.
- **Convex** `rare-fish-465` first, from a clean archive of `7ee5400`; no index deleted.
- **Setting:** `LAYLA_MEDIA_READING=on` added to Vercel production.
- **Website:** `dpl_TVcQd3JjoRx8Cho4H46fiuuYkMhB` from a clean archive of `a72b7a8`, staged, checked, then promoted.
- **Git:** `origin/master` fast-forwarded to the release.
- **After:** 11 public and dashboard pages return 200, the new action refuses an unsigned request with 401, no error logs. All 38 remaining messages are present; they still carry their old date and are extended, not deleted, when it comes.
- **Not proven live:** a real follow-up template submission or send, and a real location or contact card from a customer.

## Rollback

The new Convex fields are optional, so the previous website runs on the new functions: `npx vercel promote dpl_W4v7bSen8n8XJLtq1WULwgRveyBT --yes`. Do **not** roll Convex back to the earlier code: its maintenance deletes messages after 30 days.
