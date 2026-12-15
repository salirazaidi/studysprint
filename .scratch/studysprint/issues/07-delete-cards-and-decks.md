# 07: Delete cards and decks

**What to build:** A learner can remove a card from a deck, and remove a whole deck together with all its cards. Each card on the deck page gets a delete control, and the deck page gets a delete-deck control. Deleting a deck asks for confirmation first because it also deletes every card in it. After a deck is deleted the learner lands on the deck list. Deleting a card that is part of a study session in progress must not leave the session stuck. This reverses the earlier MVP decision "no delete" (spec Out of Scope and the decisions from the grilling session), so the spec is updated to match.

**Blocked by:** None (tickets 03 and 04 are done)

**Status:** ready-for-agent

- [ ] Each card on the deck page has a delete control; deleting removes it from the list and from the database, and the card count on the home page updates
- [ ] The deck page has a delete-deck control that asks for confirmation, then deletes the deck and all its cards and redirects to the deck list
- [ ] Cancelling the confirmation deletes nothing
- [ ] Both deletes validate ids on the server; an unknown or malformed id does not crash and shows a clear message or not-found
- [ ] The deck is gone from the home page after deletion, and its URL shows not-found
- [ ] If a card is deleted while a study session is open, grading it does not strand the session: the learner can continue with the next card
- [ ] The spec's Out of Scope, data decisions and user stories are updated to include delete
- [ ] The Supabase secret key is only used in server code
- [ ] `npm test`, `npm run lint` and `npm run build` pass
