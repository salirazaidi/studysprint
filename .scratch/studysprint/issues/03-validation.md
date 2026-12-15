# 03 Validation module (pure, tests first)

Status: ready-for-agent
Blocked by: 01

## What
`validateDeckName` (required, max 100) and `validateCard` (front and back required, max 200 each). Trim whitespace; return field-level error messages.

## Acceptance
- Tests first: empty, whitespace-only, exactly at limit, one over limit, valid.
- No DB or React imports.
