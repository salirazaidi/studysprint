This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Assignment details

### Links

- **Git repository:** https://github.com/salirazaidi/studysprint
- **Live application (Vercel):** https://studysprint-jade.vercel.app/

### PRD

The PRD is in [`.scratch/studysprint/spec.md`](.scratch/studysprint/spec.md). It contains:

- **Testable acceptance criteria:** `npm test`, `npm run lint` and `npm run build` pass; a deck can be created, cards added and deleted, and a full study session completed with box changes still there after a reload; empty or over-length input is rejected on the server with a visible error; the app is deployed on Vercel with its environment variables set. Each ticket also ends in a checklist of checkable criteria.
- **Out-of-scope list:**
  - Login, accounts and per-user data (everyone shares one global set of decks).
  - AI features and paid APIs.
  - Editing cards and renaming decks (deleting cards and decks was added later as ticket 07).
  - Time-based spaced repetition and due dates.
  - Typed-answer checking (answers are self-graded).
  - Progress statistics over time and reset-progress.
  - Re-queuing missed cards inside the same session.
  - UI and end-to-end tests.
- **Data model:**
  - `decks`: `id` (uuid, primary key), `name` (text, required, 1 to 200 characters), `created_at` (timestamptz, default now).
  - `cards`: `id` (uuid, primary key), `deck_id` (foreign key to `decks`, on delete cascade), `front` and `back` (text, required, 1 to 200 characters each), `box` (integer, 1 to 5, default 1), `created_at` (timestamptz, default now).
  - SQL lives in `supabase/migrations/` (`0001_init.sql`, then `0002_deck_name_200.sql`).
- **Exact Leitner rules:**
  - A new card starts in box 1.
  - A correct answer moves the card up one box: `min(box + 1, 5)`. A card in box 5 stays in box 5.
  - A wrong answer sends the card back to box 1, from any box.
  - A study session is one pass through every card in the deck, ordered by box ascending and then by creation time, oldest first.
  - The order is fixed when the session starts, and cards are not re-queued.
  - Each grade is saved immediately, so progress persists across sessions.

### Tickets

The tickets are in [`.scratch/studysprint/issues/`](.scratch/studysprint/issues/), one file per ticket. Six vertical-slice tickets came from the PRD, and two more were added later.

| # | Ticket | Blocked by |
|---|---|---|
| 01 | Leitner logic (`nextBox`, `orderForStudy`) | None |
| 02 | Validation (`validateText`) | None |
| 03 | Create and list decks | 02 |
| 04 | Deck page: add and list cards | 02, 03 |
| 05 | Study mode | 01, 04 |
| 06 | Deploy and README | 05 |
| 07 | Delete cards and decks (added after the PRD) | None |
| 08 | Calm visual design (added after the PRD) | None |
| 09 | Cards per box (added after the PRD) | None |
| 10 | In-page "Are you sure?" for deck delete (added after the PRD) | None |

### Tests

There are 22 Vitest tests, all passing (`npm test`). They cover pure logic only, in line with the PRD.

- **Leitner rules** (`src/lib/leitner.test.ts`, 11 tests):
  - A correct answer moves a card up one box.
  - A correct answer keeps a card in box 5.
  - A wrong answer sends a card back to box 1 from any box.
  - Lower boxes come first in the study order.
  - The oldest card comes first within the same box.
  - Timestamps are compared by instant, not by text, across UTC offsets.
  - An empty deck returns an empty list.
  - The input list is not mutated.
  - The per-box counts: five zeros for an empty deck, correct counts per box, and boxes outside 1 to 5 left out.
- **Validation** (`src/lib/validation.test.ts`, 8 tests):
  - A normal value is accepted.
  - Surrounding whitespace is trimmed.
  - Empty and whitespace-only input are rejected.
  - A generic label is used when none is given.
  - Exactly 200 characters is accepted.
  - 201 characters is rejected.
  - Non-string input is treated as missing and does not throw.
  - Length is measured after trimming.
- **Other** (3 tests): the deck id check in `src/lib/uuid.test.ts` (2 tests) and a runner smoke test.

### Reflection

#### The grill-me session

The decisions were made one question at a time. Each question came with a recommended answer.

| # | Question | Recommended | Answer |
|---|---|---|---|
| 1 | Who sees which decks, with no login? | One global set of decks | Agreed: every visitor shares one global set of decks |
| 2 | Deck and card management | Create, list and delete for decks and cards, no editing | **Disagreed: no.** Create and list only, no delete and no edit |
| 3 | What "study a deck" means | A single pass, ordered by box, with no time-based scheduling | Agreed: a single pass over all cards in the deck |
| 4 | Where the Leitner logic lives | A pure, unit-tested `nextBox` function, with the box stored on the card | Agreed |
| 5 | How the user answers | Show the front, "Show answer", then self-grade | Agreed |
| 6 | Validation | Trim, required, 1 to 200 characters, server-side, error shown inline, same rule for deck names | Agreed |
| 7 | End state and progress display | A session summary and a total card count per deck, with no per-box breakdown | Agreed |
| 8 | Pages and testing scope | Three routes, unit tests for logic only, Supabase only from server code | Agreed |

This table records the answers as they were given. Later changes are listed under "Changes after the first plan" below.

Follow-up questions in the spec and ticket steps:

- **Existing spec conflict:** an older spec file already existed, with card delete and a 100-character deck name. The agreed answer was to overwrite it with the version from the grill-me session.
- **Test seam:** there is one seam, the pure logic modules tested through their public functions. Agreed.
- **Ticket breakdown:** six tickets with the dependencies above, and the scaffold ticket dropped because it already existed. Agreed.

#### The recommendation I disagreed with

Question 2. The recommendation was to include deleting cards and decks and to leave editing out. The answer given was "no", which meant a smaller MVP with only create and list. The brief asked for a tiny MVP for a 2-hour assignment, and leaving delete out kept it smaller.

That choice was reversed later. Delete was added after the first build as ticket 07 (cards without confirmation, decks with a confirmation prompt), and the spec's out-of-scope list was updated to match.

#### What was cut from scope

- **Login and accounts:** with no ownership, every visitor shares one global pool of decks. This is a known limitation, and anyone with the URL can add or delete cards.
- **Editing cards and renaming decks:** deleting and re-adding covers a typo.
- **Time-based spaced repetition:** the Leitner box only affects the order cards appear in. Every card still shows up every session, and nothing is delayed by days.
- **Typed answers and statistics over time:** answers are self-graded, and there are no history or progress charts.
- **UI and end-to-end tests:** only the pure logic is tested, which is where the rules live.
- **Everything AI and paid:** none is used.

#### Changes after the first plan

- Delete was added (ticket 07).
- Cards per box are shown on the deck page and for every deck on the home page (ticket 09), and deck delete uses an in-page "Are you sure?" step instead of the browser popup (ticket 10).
- A card's box is shown on the deck page and during study, with a short result line after each grade, because it was otherwise impossible to see the Leitner rule working.
- A bug where studying a deck again showed the old finished session was fixed. Next.js keeps a visited page's client state, so each study page render now gets its own session key.
- The look was redesigned for phone screens (ticket 08).
