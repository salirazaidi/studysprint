# 03: Create and list decks

**What to build:** The home page lists all decks, each showing its card count and linking to its deck page. A create-deck form adds a new deck. The name is validated on the server, and an invalid name shows an inline error and creates nothing. The database check on deck name length is updated from 100 to 200 characters to match the spec. Replace the default Next.js starter page.

**Blocked by:** 02 (validation)

**Status:** ready-for-agent

- [ ] Home page shows every deck with its card count, ordered newest first
- [ ] Each deck links to its deck page
- [ ] Creating a deck with a valid name adds it to the list, still there after reload
- [ ] Empty, whitespace-only and over-200-character names are rejected on the server with a visible inline error
- [ ] The deck name limit in the database migration is 200, not 100
- [ ] The Supabase secret key is only used in server code, never in client components
- [ ] `npm test`, `npm run lint` and `npm run build` pass
