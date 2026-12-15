# 06 Study mode

Status: ready-for-agent
Blocked by: 02, 05

## What
`/decks/[id]/study`: load cards, order with `orderForStudy` once at session start, then per card: front -> "Show answer" -> Correct/Wrong. A server action applies `nextBox` and persists `box`. At the end show "Session complete" with correct/wrong tallies. Empty deck shows "Add some cards first".

## Acceptance
- Order is box asc, oldest first; fixed for the session.
- Box changes persist across reload.
- No progress stats, per-box counts, or reset button.
