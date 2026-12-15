# 05: Study mode

**What to build:** Studying a deck is a single pass through every card. The card order is decided once when the session starts (lowest box first, then oldest first) and does not change during the session. For each card the learner sees the front, clicks "Show answer" to reveal the back, then clicks "I got it" or "I missed it". The grade moves the card to its new box and is saved immediately. A progress indicator shows how far through the session they are. At the end a "Session complete" screen shows the correct and missed counts, with a way back to the deck list. A deck with no cards shows "Add some cards first" instead of starting a session.

**Blocked by:** 01 (Leitner logic), 04 (deck page: add and list cards)

**Status:** ready-for-agent

- [ ] Cards are shown in box-ascending, oldest-first order, fixed for the whole session
- [ ] Only the front is visible until "Show answer" is clicked; grading buttons appear after the answer is shown
- [ ] "I got it" moves the card up one box (max 5); "I missed it" sends it to box 1
- [ ] The new box is saved to the database on each grade, and still there after reload
- [ ] Cards are not re-queued within the same session
- [ ] A progress indicator shows the position in the session
- [ ] "Session complete" shows correct and missed counts and links back to the deck list
- [ ] An empty deck shows "Add some cards first" and does not start a session
- [ ] The box update happens in server code, using the tested `nextBox` function
- [ ] `npm test`, `npm run lint` and `npm run build` pass
