# 01: Leitner logic

**What to build:** Two pure functions that decide how a study session behaves. `nextBox(box, correct)` returns the box a card moves to after an answer: correct goes up one box (never above 5), wrong goes back to box 1. `orderForStudy(cards)` returns the cards in study order: lowest box first, then oldest first, without changing the input list. Tests are written first.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Tests written first and seen failing before the code exists
- [ ] Correct moves each of boxes 1 to 4 up by one; correct in box 5 stays 5
- [ ] Wrong returns 1 from every box 1 to 5
- [ ] Ordering is by box ascending, then created time ascending (oldest first)
- [ ] Ordering an empty list returns an empty list, and the input list is not mutated
- [ ] No database or React imports in these modules
- [ ] `npm test` and `npm run lint` pass
