# StudySprint: Assignment Runbook

Work top to bottom. One command per line. If you run over time, cut features, never steps.
Target: ~2 hours. Pass = tested, committed, live.

## Submission checklist (7 items)

- [ ] 1. GitHub repo link (public)
- [ ] 2. Live Vercel URL
- [ ] 3. PRD file in repo
- [ ] 4. Tickets folder in repo
- [ ] 5. Screenshot: `npm test` passing (6+ tests)
- [ ] 6. Screenshot: `git log --oneline` (6+ commits)
- [ ] 7. Reflection (5 short answers, see end)

Grading: PRD 20, Tickets 10, Tests 20, Git 20, Deploy 20, Reflection 10.
**Automatic zero on Git:** any API key or `.env*` file in the repo.

---

## Part 0: Setup check (10 min)

```
node -v
git --version
claude --version
git config --global user.name "Your Name"
git config --global user.email "same-email-as-github"
```

Accounts: GitHub, Supabase (sign in with GitHub), Vercel (sign up with GitHub, Hobby plan).

## Part 1: Folder, git, skills, CLAUDE.md (15 min)

Current state: you are already in the folder, `.gitignore` exists (untracked), and the branch is `master`.

1. Verify `.gitignore` contains exactly:
   ```
   .env*
   node_modules
   .next
   .vercel
   .DS_Store
   ```
2. Rename the branch now so it matches the guide: `git branch -M main`
3. In Claude Code, run one at a time (restart with `/exit` then `claude` if asked):
   ```
   /plugin install mattpocock-skills@claude-plugins-official
   /plugin install frontend-design@claude-plugins-official
   /mattpocock-skills:setup-matt-pocock-skills
   ```
   Issue tracker: choose **local markdown files**. Ignore a "triage skill not installed" message.
4. `CLAUDE.md` content (check the file already open in your IDE matches):
   ```
   # StudySprint
   A flashcard app: decks of cards, study mode with Leitner boxes.
   The PRD and tickets are in this repo (created by /to-spec and /to-tickets).

   ## Stack
   Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest.
   Deployed on Vercel. Package manager: npm. No AI or paid APIs.

   ## Commands
   npm run dev | npm test | npm run lint | npm run build

   ## Rules
   - One ticket at a time. Show a plan and wait for approval before coding.
   - Write tests first for all logic. Never delete or weaken a test to make it pass.
   - Secrets only from process.env. Never print or commit .env files.
   - SUPABASE_SECRET_KEY is server-only: use it only in server code, never in client components.
   - Validate input on the server: card front and back are required, max 200 characters.
   - Ask before adding any new npm package.
   - Keep files under ~200 lines. Prefer simple, readable code.
   ```
5. Commit #1:
   ```
   git status
   git add .
   git commit -m "chore: project setup, skills config and CLAUDE.md"
   ```
   Checkpoint: `git log --oneline` shows 1 commit.

## Part 2: PRD (20 min)

1. `/clear`, then paste:
   ```
   /mattpocock-skills:grill-me I want to build StudySprint, a flashcard app.
   Users create decks, add cards (front = question, back = answer), and study a deck.
   Study mode uses Leitner boxes: a correct answer moves the card up one box (max 5),
   a wrong answer sends it back to box 1, and lower boxes are shown first.
   Stack: Next.js on Vercel, Supabase Postgres. No login, no AI.
   This is a 2-hour assignment, so keep the MVP tiny.
   Ask at most 8 questions, the ones with the biggest impact on scope.
   ```
2. Answer in plain English. **You must disagree with at least one recommendation and say why** (graded, and it is reflection Q1). Write down which one.
3. After ~8 answers or 12 min:
   ```
   Stop grilling. List every decision we've made, then list the open questions
   with your recommended default for each. I accept all the defaults.
   ```
4. Cut scope. Reply to remove any of these if present: login/accounts/sharing; edit/delete decks; images, rich text, import/export; stats, charts, streaks, reminders; any paid service or API key besides Supabase. (Write down what you cut: reflection Q2.)
5. Run `/mattpocock-skills:to-spec`. Say yes to test seams (a pure Leitner function and a card-validation function).
6. Check the PRD file has all of:
   - [ ] Problem and users (one paragraph)
   - [ ] User stories
   - [ ] Testable acceptance criteria (e.g. empty front shows "Front is required")
   - [ ] Out of scope list
   - [ ] Data model (tables and columns)
   - [ ] Exact Leitner rules (boxes 1-5, right/wrong effect, card order)
7. Commit #2:
   ```
   git add .
   git commit -m "docs: PRD for StudySprint"
   ```

## Part 3: Tickets (10 min)

1. Run `/mattpocock-skills:to-tickets`. Aim for 4-5 vertical slices:

   | # | Delivers | Depends on |
   |---|----------|-----------|
   | 1 | App skeleton + create deck + list decks (Supabase) | none |
   | 2 | Add cards with validation | 1 |
   | 3 | Study mode with Leitner boxes | 2 |
   | 4 | Polished UI (frontend-design) | 3 |
   | 5 | Deploy | **1 only** |

2. Tell it explicitly: "Make the deploy ticket depend only on ticket 1."
3. Commit #3:
   ```
   git add .
   git commit -m "docs: tickets"
   ```

## Part 4: Supabase (10 min)

1. supabase.com/dashboard, New project, name `studysprint`, save the DB password, pick the nearest region, wait ~2 min.
2. SQL Editor, New query, paste and Run (or use SQL from ticket 1 if given):
   ```sql
   create table decks (
     id uuid primary key default gen_random_uuid(),
     name text not null check (char_length(name) between 1 and 80),
     created_at timestamptz default now()
   );

   create table cards (
     id uuid primary key default gen_random_uuid(),
     deck_id uuid not null references decks(id) on delete cascade,
     front text not null check (char_length(front) between 1 and 200),
     back text not null check (char_length(back) between 1 and 200),
     box int not null default 1 check (box between 1 and 5),
     created_at timestamptz default now()
   );

   alter table decks enable row level security;
   alter table cards enable row level security;
   ```
3. Project Settings, API Keys: copy Project URL and the secret key (`sb_secret_...`).
   Never paste the secret key into chat, code, Slack or screenshots.
4. Create `.env.local` in the project root:
   ```
   SUPABASE_URL=https://xxxx.supabase.co
   SUPABASE_SECRET_KEY=sb_secret_xxxxxxxx
   ```
5. Run `git status`. **`.env.local` must NOT appear.** If it does, fix `.gitignore` first.

## Part 5: GitHub (10 min)

1. github.com, New repository, name `studysprint`, **Public**, **no** README / .gitignore / license.
2. Push (replace YOUR-USERNAME):
   ```
   git remote add origin https://github.com/YOUR-USERNAME/studysprint.git
   git branch -M main
   git push -u origin main
   ```
3. If asked for a password: install GitHub CLI, run `gh auth login`, push again.
4. Checkpoint on github.com: you see CLAUDE.md, docs, PRD, tickets; no `.env.local`.

## Part 6: Build tickets with tests (35 min)

Repeat for each ticket N (start with 1):

```
git checkout main
git checkout -b ticket-N
```
In Claude Code: `/clear`, then
```
/mattpocock-skills:implement <path to ticket N file>
```
- Read the plan. Reject anything not in the ticket. Approve Next.js, Tailwind, @supabase/supabase-js, Vitest.
- Watch the red then green test cycle.
- Verify yourself:
  ```
  npm test
  npm run dev
  ```
  Try it at http://localhost:3000, stop with Ctrl+C.
- Review and commit:
  ```
  git status
  git diff
  git add .
  git commit -m "feat: <what the ticket did>"
  ```
- Merge and push:
  ```
  git checkout main
  git merge ticket-N
  git push
  ```

**Deploy right after ticket 1 merges** (Part 7), then continue with tickets 2-4.

Suggested commit messages: `feat: create and list decks`, `feat: add cards with validation`, `feat: study mode with leitner boxes`, `feat: polished study UI`. That gives you 7+ commits including setup and docs.

### Tests required (6+ passing)

- [ ] Box 2 answered correctly moves to box 3
- [ ] Box 5 answered correctly stays in box 5
- [ ] Box 4 answered wrong goes to box 1
- [ ] Cards in boxes 3, 1, 2: next card is the box-1 card
- [ ] Empty front rejected with "Front is required"
- [ ] 201-character back rejected

Missing one? Ask: "Add a test that a card in box 5 answered correctly stays in box 5."

### Ticket 4 prompt (UI)

```
Implement ticket 4. Visual direction: calm study app. Warm off-white background,
one strong accent colour, a big readable card in the centre of study mode that
flips to show the answer, and clear "Got it" / "Missed it" buttons.
It must work on a phone screen. Plan first and list the components.
```

### When something breaks

```
Use diagnosing-bugs. When I <action> I get this error: <paste the error>.
Find the root cause before changing anything, and add a test that would have caught it.
```
Undo uncommitted mess: `git restore .` (commit often).

Gotcha: `permission denied for table` means DB calls are running in the browser. Move them to server actions or API routes using `SUPABASE_SECRET_KEY`.

## Part 7: Deploy to Vercel (10 min)

1. vercel.com, Add New, Project, Import `studysprint` (use Adjust GitHub App Permissions if not listed). Framework should auto-detect Next.js.
2. Before deploying, add Environment Variables:
   - `SUPABASE_URL`
   - `SUPABASE_SECRET_KEY`
3. Deploy, open the live URL, create a deck to confirm it saves.
4. Failures:
   - Build failed: run `npm run build` locally, paste the error into Claude Code.
   - Loads but saving fails: fix env vars in Settings, then Deployments, Redeploy.
   - Other: Deployments, latest, Logs, paste red lines into Claude Code.
5. After this, every `git push` to `main` redeploys.

## Part 8: Final check, submit, reflect (5 min)

```
git status
git log --oneline
npm test
```
Needs: "working tree clean", "up to date with 'origin/main'", 6+ commits, tests passing. Take both screenshots. Verify the live URL can create a deck, add cards, and study.

### Reflection (1-2 sentences each; write in your own words)

1. **Which /grill-me recommendation did you disagree with, and why?** Name the question, what Claude recommended, what you chose, and the reason (e.g. scope or simplicity).
2. **What did you cut from scope, and why?** List items (e.g. auth, edit/delete, stats) and tie to the 2-hour limit.
3. **One bug or mistake a test or `git diff` caught.** Use a real one from your build (e.g. a card in box 5 moving to box 6, or a stray file/secret spotted in the diff).
4. **CLAUDE.md rules vs a skill like tdd?** CLAUDE.md = always-on project rules and facts loaded every session (stack, secrets, limits). A skill = a reusable recipe for one kind of job, used when that job comes up (tdd for the red/green workflow).
5. **Why never commit `.env.local`, and where do keys live in production?** Anyone with repo access (public here) could use the secret key to read or write your whole database. In production the keys live in Vercel's Environment Variables settings.

## Stretch (bonus, only if time remains)

- Delete deck with "Are you sure?"
- Card count per box per deck
- `/mattpocock-skills:code-review` on your branch
- GitHub Action running `npm test` on push

## Troubleshooting quick table

| Problem | Fix |
|---------|-----|
| `unknown switch 'm'` | Two commands on one line; one per line |
| `Please tell me who you are` | Run the two `git config --global` commands |
| `remote origin already exists` | `git remote set-url origin <url>` |
| Push rejected (fetch first) | `git pull origin main --allow-unrelated-histories`, then `git push` |
| `/grill-me` won't stop | Paste the stop prompt from Part 2 |
| Skill not found | Type `/` and pick from menu (names start `mattpocock-skills:`) |
| Works locally, not on Vercel | Env vars missing in Vercel; redeploy after fixing |

If a secret ever reaches GitHub: delete the key in Supabase immediately (Project Settings, API Keys), create a new one, and tell your instructor.
