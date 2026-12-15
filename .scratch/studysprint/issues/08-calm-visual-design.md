# 08: Calm visual design

**What to build:** A calm, readable look for the whole app that works on a phone. Warm off-white paper background, one strong accent colour (cobalt blue), a serif for reading and a sans for controls. Study mode gets a big card in the centre that flips to show the answer, a progress bar, the card's Leitner box shown as five pips, and large "Missed it" / "Got it" buttons within thumb reach. No behaviour changes: the same data, rules and routes as before. The grade buttons are renamed from "I got it" / "I missed it" to "Got it" / "Missed it".

**Blocked by:** None (tickets 03, 04 and 05 are done)

**Status:** ready-for-agent

- [ ] Warm off-white background, one accent colour used for primary actions, progress and focus; no dark theme
- [ ] Study card is large and centred, flips in 3D to show the answer when tapped or when "Show answer" is pressed; with reduced-motion enabled it fades instead of flipping
- [ ] "Missed it" and "Got it" buttons are clearly distinct, at least 48px tall, side by side at the bottom of the study screen
- [ ] Progress bar and the card's box (five pips plus text) are visible during study
- [ ] Home, deck page, forms and delete buttons share the same look; touch targets are at least 44px
- [ ] Usable at 360px wide with no horizontal scrolling; keyboard focus is clearly visible; text contrast is readable
- [ ] No logic changes: all existing tests still pass, `npm run lint` and `npm run build` pass
