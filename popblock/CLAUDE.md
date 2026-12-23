# PopBlock

PopBlock is a fast, flashy block-placement puzzle for **Jetsam** (a game platform that stores no player data: everything about a player lives in their own Solid Pod). Drag pieces onto an 8 × 8 grid, clear full rows and columns, chain combos. Its twist: a leaderboard ranking how fast players reach point totals, and blocks that switch to a random new look at milestones. Runs in the browser and installs to phone home screens.

## Read these before writing code

| File                     | What it covers                                                                               |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| `docs/game-plan.md`      | The owner's plan: rules, scoring, modes, leaderboard, themes, feel, Jetsam, tech, build plan |
| `docs/milestones.md`     | Build order and acceptance. **Work on the current milestone only.**                          |
| `docs/open-questions.md` | Undecided items and the default to assume until the owner decides                            |

The Jetsam platform rules are in `../steelmerc/docs/jetsam-platform.md` (spec v0.1). PopBlock's public leaderboard depends on spec v0.2 proposals (P2, P6) that aren't in this repo yet.

## Current milestone

**All six steps are built** (feel, juice, themes, ranked runs, pod features, public leaderboard), plus offline play. What's left is real-device checks and launch items; see `docs/milestones.md` and `docs/open-questions.md`. See `docs/milestones.md`.

## Stack

- TypeScript everywhere, strict mode. pnpm workspaces.
- `packages/shared`: the rules (board, pieces, seeded generator, placing, clearing, scoring, combos). Pure and deterministic, so the server can replay any run exactly. Vitest.
- `packages/client`: Vite + PixiJS, installable as a web app.
- `packages/server`: Node + WebSocket. Solid login, the age gate, signed saves, achievements and look receipts in the player's pod; deals seeds, times moves on its own clock and replays runs; publishing. Memory only (plus the save counter). Secrets in `.env` (see `.env.example`).
- `packages/jetsam`: the Jetsam layer (signing, pod layout, saves, achievements, entitlements, results), ported from Steelmerc's.
- `packages/leaderboard`: the leaderboard service: verifies and ranks published results; needs only the public key.

## Commands

```
pnpm install
pnpm keys:dev   # dev signing key, salt and seed secret in .env (once)
pnpm pod        # local test pod server on :3011 (Community Solid Server), in its own terminal
pnpm pod:seed   # test players Ragnar and Sigrid (once)
pnpm dev        # game on http://localhost:5180, game server :5181, leaderboard :5182 (both reached through the game's address)
node scripts/e2e.cjs   # end-to-end check (pod + dev running)
pnpm test
pnpm lint
pnpm build
```

## Rules that always apply

1. **Rules live in `packages/shared`** and are pure functions of state + move. No PixiJS, DOM, network, clock or `Math.random` there (lint enforces it). The client and the server both run them.
2. **All scoring and tuning numbers live in `packages/shared/src/constants.ts`.**
3. **No player data on our servers.** Never add a database, file store or log that keeps player identity, progress or settings between sessions. A run in progress lives in server memory only.
4. **Don't change the Jetsam vocabulary** on your own; write it up in `docs/open-questions.md` and ask.
5. **Keep it original.** Never use the name Block Blast or anything confusingly close, and don't copy its art, sounds, fonts or interface. Original shapes, themes, sounds and menus only.
6. **Secrets** go in `.env` (git-ignored), never in code, tests or logs.
7. **Tests:** every rule (placing, clearing, scoring, combos, game over, seeded dealing) gets unit tests. Run `pnpm test` and `pnpm lint` before calling a task done.
8. When a decision isn't covered, pick the simplest option that keeps rules 1–5 and note it in `docs/open-questions.md`.
