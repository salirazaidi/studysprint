# 05 Add and delete cards

Status: ready-for-agent
Blocked by: 04, 03

## What
Deck page `/decks/[id]` shows the deck's cards, an add-card form (front/back), and a delete button per card. Server actions validate and write. Link to Study.

## Acceptance
- Empty or >200-char front/back rejected server-side with a visible error.
- New cards start in box 1.
- Delete removes the card; unknown deck id shows not-found.
