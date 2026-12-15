Status: ready-for-agent

# StudySprint: MVP Spec

## Problem Statement

Learners want a tiny flashcard tool where they can write question/answer cards, group them into decks, and drill them so that cards they get wrong come back more often than cards they know. Today they use paper or heavyweight apps that need accounts and setup.

## Solution

A small web app with no login. Anyone opening it sees one shared set of decks. They can create a deck, add cards (front = question, back = answer), and study a deck. Studying is a single pass through every card in the deck, using Leitner boxes 1 to 5: cards in lower boxes are shown first, a correct answer moves a card up one box (max 5), and a wrong answer sends it back to box 1. Boxes are saved, so progress persists across sessions and reloads.

## User Stories

1. As a learner, I want to open the app and immediately see all decks, so that I can start without signing up.
2. As a learner, I want to create a deck by giving it a name, so that I can group related cards.
3. As a learner, I want to be told if the deck name is empty, so that I can fix it.
4. As a learner, I want to be told if the deck name is longer than 200 characters, so that I can shorten it.
5. As a learner, I want whitespace-only names treated as empty, so that I don't create invisible decks.
6. As a learner, I want leading and trailing spaces trimmed from what I type, so that stray spaces don't end up in my cards.
7. As a learner, I want each deck in the list to show how many cards it has, so that I can pick one worth studying.
8. As a learner, I want to click a deck to open its page, so that I can see and add its cards.
9. As a learner, I want to add a card with a front and a back, so that I can build my study material.
10. As a learner, I want a clear inline error when the front or back is empty, so that I know what to fix.
11. As a learner, I want a clear inline error when the front or back is over 200 characters, so that I know what to fix.
12. As a learner, I want my typed text kept in the form when validation fails, so that I don't retype it.
13. As a learner, I want new cards to start in box 1, so that I see them early.
14. As a learner, I want to see the list of cards in a deck, so that I can check what I've added.
15. As a learner, I want to start studying from the deck page, so that studying is one click away.
16. As a learner, I want an empty deck to say "Add some cards first" instead of starting a session, so that I'm not shown a blank study screen.
17. As a learner, I want a study session to go through every card in the deck once, so that I know when I'm done.
18. As a learner, I want cards in lower boxes shown first, so that I practise my weakest cards before easy ones.
19. As a learner, I want cards in the same box shown oldest first, so that the order is predictable.
20. As a learner, I want to see only the front of a card at first, so that I can try to recall the answer.
21. As a learner, I want a "Show answer" button that reveals the back, so that I can check myself.
22. As a learner, I want to mark my answer "I got it" or "I missed it" after the answer is shown, so that the app tracks how I did.
23. As a learner, I want a correct answer to move the card up one box, so that I see it less often as I learn it.
24. As a learner, I want a card in box 5 to stay in box 5 when I get it right, so that the box never goes past 5.
25. As a learner, I want a wrong answer to send the card back to box 1, so that I practise it again soon.
26. As a learner, I want my grade saved immediately, so that closing the tab mid-session doesn't lose progress.
27. As a learner, I want the card order fixed when the session starts, so that cards don't reshuffle under me or repeat in the same session.
28. As a learner, I want to see how far through the session I am, so that I know how much is left.
29. As a learner, I want a "Session complete" screen with my correct and missed counts, so that I get a sense of how I did.
30. As a learner, I want a way back to the deck list from the end screen, so that I can pick another deck.
31. As a learner, I want my boxes to still be there next time I open the deck, so that studying builds on earlier sessions.
32. As the app owner, I want invalid input rejected on the server, so that bypassing the form can't store bad data.
33. As the app owner, I want the database key used only in server code, so that it can never leak to the browser.
34. As a learner, I want to delete a card, so that I can remove a mistake or a card I no longer need.
35. As a learner, I want to delete a whole deck, so that I can get rid of decks I no longer use.
36. As a learner, I want to be asked to confirm before a deck and all its cards are deleted, so that I don't lose them by accident.
37. As a learner, I want a study session to carry on if a card was deleted while I was studying, so that I don't get stuck.
38. As a learner, I want to see how many cards are in each box on the deck page, so that I can see my progress at a glance.
39. As a learner, I want to see the same box counts for every deck on the home page, so that I can choose which deck to study.
40. As a learner, I want an in-page "Are you sure?" step before a deck is deleted, with a Cancel button, so that I don't lose a deck by accident.

## Implementation Decisions

- **No ownership.** One global pool of decks and cards. Anyone with the URL can see and add everything. Accepted for the MVP.
- **Data model.**
  - `decks`: id (uuid, pk), name (text, required, max 200), created_at (timestamptz, default now()).
  - `cards`: id (uuid, pk), deck_id (fk to decks, on delete cascade), front (text, required, max 200), back (text, required, max 200), box (int, 1 to 5, default 1), created_at (timestamptz, default now()).
  - The initial migration already exists in the repo. It must match the 200-character deck name limit and the 1 to 5 box constraint.
- **Pages.** Three routes: the home page (deck list with card counts, plus create-deck form); the deck page (card list plus add-card form, and a link to study); the study page.
- **Leitner module (pure).**
  - `nextBox(box, correct)`: correct returns min(box + 1, 5); wrong returns 1.
  - `orderForStudy(cards)`: sorts by box ascending, then created_at ascending (oldest first). Returns a new array and does not mutate its input.
- **Validation module (pure).** One function that trims its input, then returns either the cleaned value or an error message. Rules: required (non-empty after trim), max 200 characters. Used for deck name, card front and card back.
- **Study flow.** The server loads the deck's cards and orders them once at session start. The client steps through that fixed list: show front, "Show answer" reveals back, then "I got it" or "I missed it". Each grade calls a server action that computes the new box with `nextBox` and saves it right away. Cards are not re-queued within a session. At the end, a summary shows correct and missed counts.
- **Delete.** Cards and decks can be deleted (added after the first grilling session, as ticket 07). Deleting a deck asks for confirmation on the page (Cancel or "Yes, delete") and removes its cards through the database cascade, then returns to the deck list. A study session that meets a card deleted in the meantime skips it.
- **Box counts.** The deck page shows a count for each of the five boxes, and the home list shows the same counts compactly per deck (added as ticket 09). Counting is a pure function (`countByBox`) in the Leitner module.
- **Empty deck.** The study entry shows "Add some cards first" and does not start a session.
- **Server-only data access.** All database access happens in server actions or server components. The Supabase secret key is read from `process.env` in server code only and never imported by client components. Validation runs on the server; forms show the returned error inline.
- **Constraints from CLAUDE.md.** Files stay under about 200 lines. Ask before adding any new npm package. No AI or paid APIs.
- **Deployment.** Vercel, with Supabase env vars configured.

## Testing Decisions

- **One test seam:** the pure logic modules, tested through their public functions with Vitest. No UI, server action, database or end-to-end tests.
- **What makes a good test:** it checks external behaviour (inputs and outputs of the public functions), not implementation details. Tests are written before the code, and never deleted or weakened to make them pass.
- **Modules tested:**
  - Leitner: correct moves up one box; correct in box 5 stays 5; wrong from any box returns 1; ordering by box then oldest first; ordering does not mutate the input; empty list.
  - Validation: valid value passes; value is trimmed; empty, whitespace-only and 201-character values are rejected; exactly 200 characters passes.
- **Prior art:** the existing smoke test in the repo shows the Vitest setup.
- **Manual acceptance:** create a deck, add cards, complete a session, reload, and confirm the boxes persisted.

## Out of Scope

- Login, accounts, per-user data.
- AI features or paid APIs.
- Editing cards, and renaming decks.
- Time-based spaced repetition or due dates.
- Typed-answer checking (grading is self-reported).
- Progress statistics over time and reset-progress.
- Re-queuing missed cards within the same session.
- UI and end-to-end tests.

## Further Notes

- This replaces an earlier draft that included card deletion and a 100-character deck name limit. The grilling session changed both: no delete at the time, and a 200-character limit. Delete was added back later as ticket 07, and per-box counts and an in-page delete confirmation as tickets 09 and 10.
- The existing ticket files under `issues/` came from that earlier draft. The card-delete ticket (05) and anything touching the deck name limit need updating when `/to-tickets` is run.
- Acceptance: `npm test`, `npm run lint` and `npm run build` are green; the app is deployed on Vercel.
