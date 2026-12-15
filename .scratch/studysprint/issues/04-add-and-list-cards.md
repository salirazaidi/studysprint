# 04: Deck page: add and list cards

**What to build:** Opening a deck shows its name, its list of cards (front and back), an add-card form, and a link to study the deck. Front and back are validated on the server, with inline errors and the typed text kept when validation fails. New cards start in box 1. There is no card editing or deleting. An unknown deck id shows a not-found page.

**Blocked by:** 02 (validation), 03 (create and list decks)

**Status:** ready-for-agent

- [ ] Deck page lists all cards in the deck, and shows a friendly empty state when there are none
- [ ] Adding a card with valid front and back shows it in the list, still there after reload
- [ ] New cards are stored in box 1
- [ ] Empty, whitespace-only and over-200-character front or back are rejected on the server with a visible inline error, and the typed text is kept
- [ ] Unknown deck id shows not-found
- [ ] The deck page links to the study page
- [ ] `npm test`, `npm run lint` and `npm run build` pass
