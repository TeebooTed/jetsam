# Steelmerc

Steelmerc is a browser-based, first-person mech combat game. Players pick a mech, paint it, and drop into a map with other players and CPU mechs. It is the first game on **Jetsam**, a game platform that stores no player data: everything about a player lives in their own Solid Pod and is loaded at login.

## Read these before writing code

| File | What it covers |
| --- | --- |
| `docs/game-design.md` | Mechs, weapons, heat, damage, modes, maps, CPU behavior, with tunable numbers |
| `docs/jetsam-platform.md` | The Jetsam rules this game must follow: pod layout, data vocabulary, signed saves, login flow |
| `docs/architecture.md` | Repo layout, tech stack, simulation and netcode design |
| `docs/milestones.md` | Build order and acceptance criteria. **Work on the current milestone only.** |
| `docs/open-questions.md` | Undecided items and the default to assume until the owner decides |

## Current milestone

**M6 (Jetsam features) is done except sharing a paint scheme as an avatar item, which waits on a vocabulary decision. M5 art items also wait on the owner. M6 is the last milestone in `docs/milestones.md`.** See `docs/milestones.md`. M1 is complete except the owner's 60 fps check on a real laptop.

## Stack

- TypeScript everywhere, strict mode. pnpm workspaces.
- Client: Vite + Three.js.
- Server (from M4): Node + Colyseus, authoritative.
- Tests: Vitest. Lint and format: ESLint + Prettier.

## Commands (create these in M1)

```
pnpm install
pnpm dev          # client dev server (and the game server once it exists)
pnpm test         # all unit tests
pnpm lint
pnpm build
```

## Rules that always apply

1. **Simulation lives in `packages/shared`.** Movement, heat, damage and weapons are pure, deterministic functions of state + input + fixed timestep. The client and server both run them. No Three.js, DOM or network code in `shared`.
2. **All balance numbers live in `packages/shared/src/constants/`.** Never hard-code a speed, damage or heat value elsewhere.
3. **No player data on our servers.** Never add a database, file store or log that keeps player identity, progress or settings between sessions. Live match state is in memory only and dropped at match end. See `docs/jetsam-platform.md`.
4. **Don't change the Jetsam vocabulary** (`jetsam:` classes and fields) on your own. If something seems missing, write it up in `docs/open-questions.md` and ask.
5. **Keep it original.** Never use the names MechWarrior or BattleTech, or their mech names, factions, places, weapon names, lore or the spelling "'Mech". Mech models must be original silhouettes. Use the names in `docs/game-design.md`.
6. **Secrets:** signing keys and any credentials go in `.env` (git-ignored) and never in code, tests or logs. Commit a `.env.example` with placeholder values.
7. **Tests:** every simulation rule (heat, damage zones, weapon cooldowns, ammo, jump jets) gets unit tests in `shared`. Run `pnpm test` and `pnpm lint` before calling a task done.
8. When a decision isn't covered by the docs, pick the simplest option that keeps rules 1 to 5, and note it in `docs/open-questions.md`.
