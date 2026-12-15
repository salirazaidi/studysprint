# 02 Leitner logic (pure module, tests first)

Status: ready-for-agent
Blocked by: 01

## What
`nextBox(box, correct)`: correct -> min(box+1, 5), wrong -> 1. `orderForStudy(cards)`: sort by `box` asc then `created_at` asc, without mutating input.

## Acceptance
- Tests written first: each box transition, cap at 5, wrong from every box, ordering across boxes, tie-break by oldest, empty list, input not mutated.
- No DB or React imports.
