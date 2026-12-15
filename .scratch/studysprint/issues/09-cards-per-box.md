# 09: Cards per box

**What to build:** Each deck shows how many of its cards are in each Leitner box, 1 to 5, so a learner can see their progress at a glance. The deck page shows all five boxes with their counts (including empty boxes). Each deck on the home list shows the same five counts in a compact form next to its card total. The counting is a pure, tested function. This reverses the earlier MVP decision to skip per-box counts, so the spec's out-of-scope list is updated.

**Blocked by:** None (tickets 03, 04 and 05 are done)

**Status:** ready-for-agent

- [ ] A pure `countByBox` returns five counts (box 1 to 5) for a list of cards, with zeros for empty boxes and zeros for an empty deck; tests are written first
- [ ] The deck page shows the five boxes and their counts
- [ ] The home deck list shows the five counts for each deck
- [ ] Counts update after a study session and after cards are added or deleted
- [ ] The spec's out-of-scope list and the README no longer say per-box counts are out of scope
- [ ] Readable at 360px wide; `npm test`, `npm run lint` and `npm run build` pass
