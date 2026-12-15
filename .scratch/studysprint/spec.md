# StudySprint: MVP Spec

## Problem
Learners want a tiny flashcard tool: make decks, add question/answer cards, and study them with a Leitner-box system so weak cards come up first.

## Goals
- Create decks, add cards, study a deck.
- Study ordering driven by Leitner boxes (1–5).
- Finish within a 2-hour assignment: keep the MVP tiny.

## Non-goals
- Login, accounts, per-user data (see Known limitations).
- AI features or paid APIs.
- Editing decks/cards, renaming or deleting decks.
- Time-based spaced repetition, progress stats, per-box counts, reset-progress.
- UI or end-to-end tests.

## Stack
Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest. Deployed on Vercel. npm. No AI or paid APIs.

## Known limitations
All decks live in one global pool. Anyone with the URL can see, add and delete cards. Accepted for the MVP.

## Data model
- `decks`: `id` (uuid, pk), `name` (text, required, max 100), `created_at` (timestamptz, default now()).
- `cards`: `id` (uuid, pk), `deck_id` (fk -> decks, on delete cascade), `front` (text, required, max 200), `back` (text, required, max 200), `box` (int, 1–5, default 1), `created_at` (timestamptz, default now()).

## Functional requirements
1. **Create deck**: name required, max 100 chars, validated on the server.
2. **List decks**: home page lists all decks, each linking to its deck page.
3. **Add card**: on the deck page; front and back required, max 200 chars each, validated on the server.
4. **Delete card**: on the deck page.
5. **Study a deck**: one pass through every card in the deck.
   - Order: `box` ascending, then `created_at` ascending (oldest first).
   - Per card: show front, "Show answer" reveals back, then **Correct** / **Wrong**.
   - Correct: `box = min(box + 1, 5)`. Wrong: `box = 1`. Persisted to Postgres immediately.
   - Order is fixed at session start (cards are not re-queued within a session).
   - End: "Session complete" with correct and wrong tallies.
6. **Empty deck**: study entry shows "Add some cards first" instead of starting a session.

## Architecture
- Pure modules, unit-tested first with Vitest:
  - `leitner`: `nextBox(box, correct)`, `orderForStudy(cards)`.
  - `validation`: deck name and card front/back checks (trim, required, max length).
- Server actions (or route handlers) perform all DB access. `SUPABASE_SECRET_KEY` is used only in server code, never in client components. Secrets come only from `process.env`.
- Files under ~200 lines. Ask before adding any new npm package.

## Acceptance criteria
- All Leitner and validation unit tests pass; `npm test`, `npm run lint`, `npm run build` are green.
- A deck can be created, cards added/deleted, and a full study session completed, with box changes persisted across reloads.
- Invalid input (empty or over-length) is rejected server-side with a visible error.
- Deployed on Vercel with env vars configured.
