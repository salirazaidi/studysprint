# 04 Create and list decks

Status: ready-for-agent
Blocked by: 01, 03

## What
Home page lists decks (newest or alphabetical, pick one) with a create-deck form. Server action validates with the validation module, inserts via the server Supabase client, and shows errors inline. Each deck links to `/decks/[id]`.

## Acceptance
- Invalid names rejected on the server with a visible error.
- Created deck appears in the list after reload.
- Secret key never reaches client code.
