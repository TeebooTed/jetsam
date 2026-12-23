# Steelmerc

Browser first-person mech combat, the first game on the Jetsam platform. See `CLAUDE.md` and `docs/`.

Built through **M5 gameplay**: log in with your Solid Pod, keep a hangar (start in a Gull, earn and upgrade suits, paint them), and play team battles, free-for-alls and Survival online with other players (CPUs fill to 12) or offline, on Tide Flats, Wreck Yard or Basalt Ridge, against Recruit, Veteran or Ace CPUs. Everything about you lives in your pod as a signed save; the server keeps only a salted save counter.

```bash
pnpm install
pnpm keys:dev   # once: dev signing key + salt in .env (git-ignored)
pnpm pod        # local Community Solid Server on :3001 (separate terminal)
pnpm pod:seed   # once: test pods for ragnar and sigrid
pnpm dev        # client on http://localhost:5173 + API on :3002 + match server on :3003
pnpm test    # simulation unit tests (packages/shared)
pnpm lint    # eslint + prettier --check
pnpm build
```

Test logins on the local pod: `ragnar@pod.test` / `steelmerc-dev-ragnar` and `sigrid@pod.test` / `steelmerc-dev-sigrid`. Dev builds only talk to the local pod. "Play as guest" works without the pod or server; nothing is saved.

## Layout

- `packages/shared`: pure, deterministic simulation (`step(world, inputs, dt)`), constants and types. No DOM or Three.js (enforced by ESLint).
  - `src/constants/`: every balance number (mechs, weapons, heat, jump jets, zones, maps).
  - `src/sim/`: movement, jump jets, heat, damage, weapons, lock, projectiles, collision, world step.
  - `test/`: Vitest unit tests for each rule.
- `packages/jetsam`: Solid pod access (Type Index, containers, age gate, save read/write), signed saves (eddsa-rdfc-2022), the save counter.
- `packages/server`: login as the player's Solid client, in-memory sessions, hangar actions → signed checkpoints; the Colyseus match server (20 Hz authoritative simulation, CPU fill, team battle).
- `packages/client`: Vite + Three.js. Fixed 60 Hz simulation with render interpolation, four detailed suits, cameras, effects, HTML/CSS HUD, login, hangar, upgrade and paint bays.

## Controls

W/S throttle · A/D turn legs · mouse twist and aim · left/right/middle click fire groups 1/2/3 · 1/2/3 toggle chain-fire · Space jump jets · hold O heat override · X zero throttle · Tab scoreboard · V camera.

## Suit showroom

`pnpm dev`, then open http://localhost:5173/suits.html to see all four suits with walk, twist, heat-vent and rotary-spin toggles. Art notes: `docs/art-direction.md`.

## Acceptance checks in a browser

With `pnpm dev` running and Playwright installed:

- `node scripts/m1-acceptance.cjs`: drives the target range through every M1 acceptance item and prints PASS/FAIL for each.
- `node scripts/m2-acceptance.cjs 60`: plays a free-for-all against 11 Recruits (shortened to 60 s) through to the end screen.
- `node scripts/m4-acceptance.cjs`: two separate browsers (Ragnar with 150 ms simulated latency, and a guest) play the same team battle; checks seats, sync, prediction and that client-sent damage is ignored.
- `node scripts/hud-layout.cjs`: no HUD overlaps from 1600×900 down to 640×480.
- `node scripts/m3-acceptance.cjs`: resets Ragnar's game folder on the local pod, then logs in, passes the age gate, upgrades, buys and paints a Corsair, reloads, logs in again, and checks that a hand-edited save is rejected. Needs `pnpm pod` and `pnpm dev`.
