# 01 Scaffold app, Vitest and Supabase schema

Status: ready-for-agent
Blocked by: none

## What
Create the Next.js (App Router, TS, Tailwind) app, set up Vitest, add a SQL migration for `decks` and `cards` (see spec data model), and a server-only Supabase client helper reading `SUPABASE_URL` / `SUPABASE_SECRET_KEY` from `process.env`. Add `.env.example` (no real values).

## Acceptance
- `npm run dev | test | lint | build` all work.
- Migration SQL checked in; `box` constrained to 1–5.
- Supabase client lives in a server-only module.
- Ask before installing any package beyond the scaffold defaults and Vitest/Supabase client.
