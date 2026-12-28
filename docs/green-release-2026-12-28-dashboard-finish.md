# Green release — dashboard finish and phone layout (2026-12-28)

Ahmed: "now refactor, polish ui and make it more premium check on phone layout apply best practices … then deploy".

## What the phone audit found, and what changed

Measured on 15 screens in English and Arabic (320, 375, 390, 768, and 812×375).

| Found | Now |
| --- | --- |
| Every text field was 13–15px, so iPhones zoomed the page on tap | 16px on phones |
| An open chat spent 173px on two headers | The business header steps aside; messages 468 → 547px at 375×740 |
| Phone on its side: "Layla replies here" and Details overlapped, 80px of messages | List or chat, never both; 207px |
| The open page's tab could be off-screen | The row scrolls to it |
| Customer, product and order cards had no edges; order amounts had no labels | Cards with labelled facts, two by two |
| Menu badge floated outside the More sheet; the Arabic "Broadcasts" tab was cut | Fixed |
| Row links 17–25px tall, text down to 10.5px | 44px targets; text 12px (11px tab labels at 360px and under) |

## Finish

Flat buttons and cards, one 6px radius, chips with a dot, real icons instead of text characters, no gradients. "In progress" no longer repeats on every chat row, so more chats fit. See DESIGN.md "Quiet finish and phones".

## Refactor

`MessageBubble.jsx` and `ConversationRow.jsx` split out of `ThreadView.jsx` and `ChatsView.jsx`; `dashboard-shell.css` split into shell, chats, finish and phone sheets. No backend, URL, permission or data change.
