# 10: In-page "Are you sure?" for deck delete

**What to build:** Deleting a deck uses an in-page confirmation step instead of the browser's popup. Pressing "Delete deck" reveals "Delete this deck and all N cards?" with "Cancel" and "Yes, delete" buttons. Cancel closes the step and deletes nothing; only "Yes, delete" deletes the deck and sends the learner to the deck list. The look matches the rest of the app and works the same in every browser.

**Blocked by:** None (ticket 07 is done)

**Status:** ready-for-agent

- [ ] "Delete deck" does not delete anything by itself; it shows the confirmation with the card count
- [ ] "Cancel" hides the confirmation and deletes nothing
- [ ] "Yes, delete" deletes the deck and all its cards and returns to the deck list
- [ ] The confirmation is keyboard accessible and readable at 360px wide
- [ ] The browser `confirm()` popup is no longer used
- [ ] `npm test`, `npm run lint` and `npm run build` pass
