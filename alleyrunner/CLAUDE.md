# Alley Runner (working title)

An endless third-person runner for **Jetsam** (a game platform that stores no player data: everything about a player lives in their own Solid Pod). Run through three lanes in the back alleys of Jetsam's harbor district at night, jump, slide, strike giant sewer rats, thugs and muggers, and climb planks onto dumpsters and scaffolding. Runs in the browser and installs to phone home screens.

## Read these before writing code

| File                     | What it covers                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `docs/game-plan.md`      | The owner's plan: run, combat, elevation, rewards, tone, scoring, Jetsam, tech, build plan |
| `docs/milestones.md`     | Build order and acceptance. **Work on the current milestone only.**                        |
| `docs/open-questions.md` | Undecided items and the default to assume until the owner decides                          |
| `docs/art/references.md` | The owner's drawings (runner, thug, mugger, rat) and how each is used                      |

Jetsam platform rules: `../steelmerc/docs/jetsam-platform.md` (spec v0.1). PopBlock (`../popblock`) already does seeded runs, server replay, signed saves and the opt-in leaderboard; reuse its approach.

## Current milestone

**All seven steps are built**, plus a graphics pass (cel-shaded, outlined characters: `packages/client/src/toon.ts`; the lineup page `lineup.html` shows the models) and a phone pass (the alley as merged chunks from one compressed atlas, lit in its own shader: `scenery.ts`, `atlas.ts`) and a motion pass (`motion.ts`: every pose the people take; look only, never the simulation). Next is play-testing on real phones and the owner's open questions. See `docs/milestones.md` and `docs/open-questions.md`.

## Stack

- TypeScript everywhere, strict mode. pnpm workspaces.
- `packages/shared`: the simulation (runner, lanes, jump, slide, speed, track, collisions; later enemies and scoring). Pure and deterministic on a fixed timestep, so a server can replay any run from its seed and inputs. Vitest.
- `packages/client`: Vite + Three.js, low-poly stylized, installable as a web app.
- `packages/server`: Node game server (runs over a WebSocket, replay checks, Solid login, the signed save, results). Port 5186.
- `packages/jetsam`: signing, saves, pod locations, achievements, entitlements, results (from PopBlock).
- `packages/leaderboard`: the opt-in Daily Alley leaderboard. Port 5187.

## Commands

```
pnpm install
pnpm keys:dev   # once: dev signing key, salt and seed secret in .env
pnpm pod        # local Solid test pod on :3021 (another terminal)
pnpm pod:seed   # once: test players ragnar and sigrid
pnpm dev        # client on http://localhost:5185, server and leaderboard behind it
node scripts/e2e.cjs   # end-to-end check (needs pod and dev running)
node scripts/build-atlas.cjs   # after changing scenery textures (atlas.ts): rebuild public/atlas.ktx2 (needs dev running)
pnpm figures                   # after changing the people's shapes (figure-sculpt.ts, sculpt.ts): rebuild src/figures.bin
pnpm test
pnpm lint
pnpm build
```

## Rules that always apply

1. **The simulation lives in `packages/shared`**: pure functions of state + inputs + a fixed timestep. No Three.js, DOM, network, clock or `Math.random` there, and **no `Math.sin`, `Math.cos`, `Math.exp`, `Math.pow`, `Math.log` or other built-in math that can differ between browsers** (lint enforces it). `+ - * /` and `Math.sqrt`, `Math.floor`, `Math.min`, `Math.max`, `Math.abs`, `Math.round` are exact and allowed.
2. **All speeds, sizes, timings and points live in `packages/shared/src/constants.ts`.**
3. **No player data on our servers.** Never add a database, file store or log that keeps player identity, progress or settings between sessions. A run in progress lives in server memory only.
4. **Don't change the Jetsam vocabulary** on your own; write it up in `docs/open-questions.md` and ask.
5. **Keep it original.** Never use Subway Surfers' name, characters, art, sounds, or its chasing inspector and dog. Enemies are clearly fictional cartoon goons told apart by costume and silhouette, never coded by race, ethnicity, religion, accent or any real neighborhood. Combat is cartoon slapstick: no blood, nobody seriously hurt.
6. **Secrets** go in `.env` (git-ignored), never in code, tests or logs.
7. **Tests:** every simulation rule gets unit tests, including that a run replays exactly from its seed and inputs. Run `pnpm test` and `pnpm lint` before calling a task done.
8. When a decision isn't covered, pick the simplest option that keeps rules 1–5 and note it in `docs/open-questions.md`.
