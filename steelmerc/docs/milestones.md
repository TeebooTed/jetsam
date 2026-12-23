# Steelmerc milestones

Work one milestone at a time. A milestone is done only when every acceptance check passes and `pnpm test` and `pnpm lint` are clean.

## M1: Feel prototype

Goal: piloting one mech feels good. Client only, no server, no pods.

Tasks:

1. Set up the pnpm monorepo with `shared` and `client`, TypeScript strict, Vite, Vitest, ESLint, Prettier and the commands in `CLAUDE.md`.
2. Put all M1 constants in `shared/src/constants/` (Corsair, its four weapons, heat, Tide Flats size).
3. Implement in `shared/src/sim/`: throttle movement, leg turning, torso twist, jump jets, heat with shutdown and override, the five weapon types, projectiles, missile lock and homing, and zone damage. Unit-test each.
4. Client: a flat 1 km × 1 km Tide Flats placeholder (sand plane, a few water patches, some rocks for cover), the Corsair as a placeholder model with visible torso twist, first-person and third-person cameras.
5. Controls and weapon groups exactly as in `game-design.md`.
6. HUD: heat gauge, own damage diagram, throttle, weapon cooldowns and ammo, jump fuel, target readout.
7. Five stationary target dummies built as mechs, using the same damage zones, that can be destroyed.

Acceptance:

- `pnpm dev` opens the game in a browser and you can pilot the Corsair around Tide Flats.
- Torso twist works while walking another direction.
- Firing raises heat; above 70% the mech slows and aim sways; at 100% it shuts down for 5 s unless override is held; standing in water cools faster.
- Shooting a dummy's arm destroys the weapons on that arm; destroying its center torso destroys the dummy.
- Missiles home after a lock and fly straight without one.
- 60 fps on a mid-range laptop.
- Unit tests cover heat, each damage rule, cooldowns, ammo and jump fuel.

Status (2026-11-19): all seven tasks built. Every acceptance item except frame rate is checked twice: by unit tests in `packages/shared/test/` and in a real browser by `scripts/m1-acceptance.cjs` (11 of 11 checks pass). **Open: 60 fps on a mid-range laptop** still needs a run on real hardware (watch the fps counter, top right). Rendering cost is about 470 draw calls and 130k triangles with six suits on screen, the simulation costs about 0.1 ms per tick, and an adaptive pixel ratio lowers render resolution before frame rate drops.

## M2: CPU combat

- All four mechs with their loadouts.
- Suit configs in `shared`: a chassis plus a loadout (weapon per hardpoint) and armor plating. The sim reads armor, weapons and weight from the config. Top speed and acceleration scale by base weight ÷ current weight. Pure validation of a config: hardpoint count, max tonnage. Unit tests for each rule.
- Recruit-level CPU mechs using the `patrol → engage → flank → retreat → regroup` state machine.
- Free-for-all against CPUs on Tide Flats, with a timer and scoreboard.
- Accept: a full free-for-all match against 11 Recruit CPUs runs to the end with no errors.

Status (2026-11-19): built. All four mechs with base loadouts and hit boxes matched to their suits; suit configs with weight, plating and validation; Recruit CPUs; free-for-all with timer, kill credit, respawns, scoreboard and end screen; a start menu to pick mode and suit. Acceptance: a full 10-minute match with the player and 11 Recruits runs to the end headlessly in `packages/shared/test/ai.test.ts` (36,001 ticks, no invalid values); `scripts/m2-acceptance.cjs` runs a shortened match through the client to the end screen.

## M3: Hangar, paint bay and pods

- Hangar shows the player's owned suits and commendations. New players own only a Gull.
- Upgrade bay: buy armor plating, buy weapons, fit weapons from the armory, with the weight and speed shown before confirming. Suit shop: buy the next suit up the ladder.
- Paint bay with three colors, four patterns, callsign and emblem; preview the painted mech.
- The server applies purchases and refits (checking prices, ladder order, hardpoints and max tonnage) and signs the save. A dev-only commendation grant on the local server stands in for match rewards until M6.
- `packages/jetsam`: Solid login, Type Index setup, age gate, load and verify the save, sign and write the save. Local Community Solid Server for development.
- A minimal server endpoint (not the match server yet) handles Solid sessions and signing.
- Accept: Ragnar logs in on a local pod for the first time and owns only a Gull. With dev-granted commendations he plates and refits the Gull, buys a Corsair and paints it, reloads the page, logs in again and sees the same suits, upgrades, paint and balance. A save with hand-edited commendations is rejected.

Status (2026-11-19): built. `packages/jetsam` (JSON-LD context, eddsa-rdfc-2022 signing and verification with Digital Bazaar's libraries, Type Index discovery and first-run setup, age gate, conditional save writes, the salted save counter in SQLite), `packages/server` (Solid-OIDC login as the player's client, in-memory sessions, hangar actions applied with the shared rules, signed checkpoints, ETag conflicts, pod-unreachable and access-revoked handling), and the client's login, age gate, hangar, upgrade bay, suit shop and paint bay with a live preview. Acceptance: `scripts/m3-acceptance.cjs` passes 12 of 12 checks against a local Community Solid Server.

## M4: Multiplayer

- Colyseus match server, authoritative simulation at 20 Hz, client prediction and interpolation.
- Matchmaking: players first, CPUs fill to 12, with CPU suits matched to the players' average weight. Team battle mode, with teams balanced by total tonnage.
- Accept: two browsers on different machines play the same match with CPU fill; damage is decided by the server only.

Status (2026-11-20): built. Colyseus match server (port 3003) running the shared simulation at 20 Hz; players join with a one-use ticket from the API so their seat (suit, upgrades, paint, callsign) comes from the signed save; an 8 s lobby, then CPUs fill to 12 (weight-matched); late joiners take a CPU's seat and leavers hand theirs to a CPU. Client prediction of the player's own motion with replay of unacknowledged inputs, others interpolated 100 ms in the past. Team battle: two balanced teams of six, three capture points, no respawns, win by elimination or points held at 12 minutes; no friendly fire. Snapshots measure about 9.8 KB/s per client in a busy 12-mech match. Acceptance: `scripts/m4-acceptance.cjs` passes 11 of 11 with two separate browser instances (one logged in with 150 ms simulated latency, one guest).

## M5: Full launch set

- Wreck Yard and Basalt Ridge maps; Survival mode; Veteran and Ace CPUs.
- Original low-poly mech models and the lighting pass.

Status (2026-11-20): gameplay built; art pending the owner's decision. Wreck Yard (stranded hulls with superstructures, container yards with alleys, gantry cranes you can walk under, a flooded dock) and Basalt Ridge (a ridge with ramps, a roofed tunnel, mesas for high ground, one reachable only with jump jets, basalt columns) on a new block obstacle type (oriented boxes, ramps, overhangs) in the shared sim. Survival offline and online (waves grow in size, weight and skill; repairs between waves). Veteran and Ace CPUs with the behaviors in `game-design.md`. Maps use the existing placeholder art style. The mech-model and lighting items are held: the owner asked for environment art later and for the next suit pass to match the concept sheet exactly (see `art-direction.md`).

## M6: Jetsam features

- Signed match results, commendations earned and achievements written at match end.
- Optional Podsta friends import, with approval.
- Sharing a paint scheme as an avatar item.
- Accept: after a match, Ragnar's pod contains an updated signed save with the commendations he earned, and a new achievement; a second Jetsam game can read that achievement.

Status (2026-11-21): built except the paint-scheme avatar item, which waits on a vocabulary decision (`open-questions.md`). At match end the server computes each still-connected player's result from its own simulation (commendations per `game-design.md`, win/loss, kills, deaths), applies it to the save, signs it and writes it, and appends newly earned achievements (signed `jetsam:Achievement` records in `shared/achievements/steelmerc.ttl`) in the same checkpoint. Players who leave early get nothing; guests see their result but nothing is saved. The end screen shows the breakdown, new achievements and whether the save reached the pod. A stand-in second game (`packages/jetsam/scripts/second-game.ts`) finds the achievements through the Type Index and verifies them with only Steelmerc's public key. Friends: after the player approves in the hangar's Pilot tab, the server reads their friend graph from the pod at each login (memory only); the approval is kept in their pod's `steelmerc/settings.ttl`. Acceptance: `scripts/m6-acceptance.cjs` passes.

## After M6: first-session and return-play features

Sound, combat feedback, training and one-button Play, quick matches, daily challenges and pilot levels, parties and pings, touch controls. See `game-design.md`.

Status (2026-12-23): built.
