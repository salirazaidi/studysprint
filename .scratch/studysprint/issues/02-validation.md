# 02: Validation

**What to build:** One pure validation function used for deck name, card front and card back. It trims the input, then either returns the cleaned value or a clear error message. A value must be non-empty after trimming and at most 200 characters. Tests are written first.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Tests written first and seen failing before the code exists
- [ ] Empty and whitespace-only input are rejected with a "required" style message
- [ ] A value of exactly 200 characters passes; 201 characters is rejected with a "too long" style message
- [ ] Leading and trailing whitespace is trimmed from valid values
- [ ] No database or React imports in this module
- [ ] `npm test` and `npm run lint` pass
