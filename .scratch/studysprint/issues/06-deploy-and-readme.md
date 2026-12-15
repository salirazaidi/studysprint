# 06: Deploy and README

**What to build:** The app is live on Vercel and a new reader can run it locally from the README. The README covers how to install and run, the required environment variables (names only, no values), how to run tests, and the known limitation: everyone shares one global set of decks and there is no login.

**Blocked by:** 05 (study mode)

**Status:** ready-for-agent

- [ ] Env vars are set in the Vercel dashboard and never committed
- [ ] The production URL can complete the full flow: create a deck, add cards, study, and see boxes persist after reload
- [ ] README explains how to run the app, lists the env var names, and states the global-pool limitation
- [ ] `npm test`, `npm run lint` and `npm run build` pass
