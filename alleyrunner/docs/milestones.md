# Alley Runner milestones

From `game-plan.md` › Build plan. Work one step at a time; a step is done when its checks pass and `pnpm test` and `pnpm lint` are clean.

## Step 1: Run prototype

Lanes, jump, slide, speed ramp and a few track sections, playable on a phone.

Status (2026-11-27): built.

- `packages/shared`, the simulation, deterministic at a fixed 60 ticks a second with no browser-dependent math (lint blocks `Math.sin`, `Math.cos`, `Math.pow`, `**` and the like; `fixedmath.ts` has fixed versions):
  - Three lanes (one swipe or key moves one lane, 0.15 s); jump (1.45 m apex, buffered just before landing); slide (0.6 s; swiping down in the air drops fast and slides on landing).
  - Speed 10 m/s rising smoothly to 20 m/s over 3 minutes, then held.
  - 3 hearts: a hit costs one, a short stumble at reduced speed, then 1.5 s of safety; zero ends the run.
  - Obstacles sized to how they're passed: crates and low fences (jump), hanging shop signs and steam pipes (slide), parked cars and brick walls (change lane).
  - Track: 12 hand-designed 30 m sections in three tiers (from the start, from 300 m, from 800 m, matching when thugs and muggers arrive in the plan), stitched in seed order, never the same section twice in a row.
  - Inputs are recorded per tick; `replay(seed, inputs)` rebuilds a run exactly (the server's check in step 6).
- Fairness, tested for every section and every possible join between sections: a passable lane at every row; forced lane changes leave time to react at top speed (0.3 s plus 0.15 s per lane); jumps in one lane at least 15 m apart. An autopilot that sees only what a player sees runs 5 km on five seeds without running out of hearts. The tests caught and fixed four unfair sections.
- `packages/client`, Vite + Three.js:
  - The alley at night: brick buildings with lit windows, neon shop signs (original names), fire escapes, laundry lines, wall lamps lighting the street, steam from vents, wet puddles, neon glow on the ground, and the harbor (water, distant lights, a crane) through gaps between buildings. Built from recycled 30 m chunks.
  - Two runners from the owner's drawings ("Cap & cargos", "Chain & joggers"), low-poly with run, jump, slide, lean and stumble animations, lit by their own key and rim light; picked on the title screen.
  - Controls per the plan: swipes and taps on phones, A/D, arrows, W, Space, S and J on keyboards.
  - Hearts and distance on screen, a red edge flash and a buzz when hit, a results card with best distance (kept in the browser until step 7), `?low` for slower phones.
- Checked in an emulated phone (390 × 844, touch): title, runner pick, running, a swipe left changed lane, a swipe up jumped, a run to zero hearts ended on the results card, no errors. Frame rate can't be judged here (software rendering); a real phone is needed.

## Step 2: Combat

Strikes, knockback, the three enemies and hearts.

Status (2026-11-27): built.

- Simulation (`enemies.ts`, `run.ts`; numbers in `constants.ts`):
  - Strikes reach 5 m ahead in the runner's own lane, repeat every 0.15 s, and chain punch → kick → spinning kick when thrown within 0.5 s of each other. Every strike but the last knocks a thug or mugger back 3 m.
  - Giant sewer rat (1 strike, 10 points, from the start): scurries toward the runner at 3 m/s; 4 in 10 cross into the next lane as the runner nears. Low enough to jump over.
  - Thug (2 strikes, 30 points, from 300 m): walks toward the runner at 1.5 m/s in his lane. Too tall to jump.
  - Mugger (3 strikes, 60 points, from 800 m): waits, then steps into the runner's lane when the runner is 12 m away (if that lane is clear). Takes 20% of this run's caps if he reaches you (caps arrive in step 5).
  - Enemies are placed by the run's seed as each section is laid (0–2 per section; rats most often), only where the lane is clear around them, so fighting or dodging is always possible.
  - Reaching the runner (or any obstacle hit) costs a heart, a stumble and the multiplier.
  - Multiplier ×1 to ×5: one step per 2 enemies defeated without a hit. Score = meters + enemy points (+ caps), each counted at the multiplier when earned.
- Client: the rat from the owner's drawing (round, shaggy, bristling ridge, pink ears, yellow eyes, black nose, whiskers, sly grin, pink clawed feet, long ringed tail), the thug from the owner's drawing on the runner rig with skin tones varied per thug, the mugger in black balaclava, hoodie, gloves and white-soled sneakers with a loot sack. Runner punch, kick and spinning-kick poses; enemies flinch when struck; basic defeats (rat flips off into a drain, thug tumbles back, mugger spins and drops his sack). Score, multiplier badge and floating points on screen; the results card shows score, distance and who you beat; best score kept in the browser.
- Tests: 14 new (strikes, reach, lanes, knockback, the chain, beating a mugger at top speed, reaching, jumping rats, mugger's cut, mugger stepping in, crossing rats, when each enemy appears, the multiplier, the score). The autopilot is now a look-ahead player (it tries the player's inputs with the simulation itself) and runs 5 km on three seeds through obstacles and enemies.

## Step 3: Elevation

Planks, dumpster and trash-can tops, scaffolding, drops and jumps between platforms.

Status (2026-11-27): built.

- Simulation (`elevation.ts`, `track.ts`, `run.ts`; numbers in `constants.ts`):
  - Raised paths: dumpsters and rows of trash cans (low tops, 1.5 m, solid to the ground) and construction scaffolding (high tops, 4 m, a deck the street runs underneath).
  - Every raised path has a 4 m plank in front in its lane: running into it carries the runner up automatically (street → low top, low top → scaffolding, or street → scaffolding). At the end, a plank back down or an edge.
  - On top, a lane change onto a top at the same height stays up; onto a lower one drops the runner a level, with no heart lost. A lane change into the side of a dumpster (or a deck at body height) is refused: a bump, not a hit.
  - Gaps between scaffold decks can be jumped; missing one, or running off an edge, drops a level with no heart lost. A jump under a deck stops at the deck.
  - Enemies keep to their level: rats only on the street (they can't climb, so planks are an escape), thugs on the street or low tops, muggers anywhere. A thug stops at his platform's edge; a mugger steps only into a lane at his own height. Strikes and contact only count on the same level.
  - Five new sections (two from the start, two from 300 m, one from 800 m; three of them 60 m long), stitched in with the others by the seed.
- Fairness, tested: planks in front of every raised path; gaps only between scaffold decks, as a jump from a deck at the same height; no street obstacle in a raised path's lane where it would meet the runner on top; section lengths. The look-ahead autopilot runs 5 km on three seeds with the raised sections in the mix.
- Client: dumpsters (green, blue, rust, lids and rims), rows of trash cans with lids, scaffolding (plank deck, slats, poles, cross-braces, guard rail), wooden planks as ramps. The camera rises smoothly with the runner's level; enemies stand on theirs.
- Tests: 10 new (plank up, plank down, drop off an edge, dumpster to scaffold, running under scaffolding, jumping a gap and missing one, the side-of-a-dumpster bump, lane changes on top, head on a deck, raised sections in runs, enemy levels).

## Step 4: Juice pass

Every animation and sound in the tone table, plus reduced-motion versions.

Status (2026-11-27): built.

- The tone table, moment by moment:
  - Strike lands: a comic star burst at the point of contact, a 50 ms freeze-frame, a "bonk" that rises in pitch along the combo (a whoosh when a strike hits nothing).
  - Rat defeated: flips, lands dizzy (stars circling its head) and scurries off into a drain at the alley's edge; a squeak.
  - Thug defeated: tumbles backward to the alley's side and lands upside down in a trash can, legs sticking out; a clatter of cans.
  - Mugger defeated: spins away, drops his loot sack, which bursts into a shower of bottle caps; a coin-like shower.
  - Running up a plank: the plank bends slightly under the runner and the camera rises smoothly; a wooden creak.
  - Taking a hit: the runner stumbles, the screen edge flashes red, a heart cracks, the camera shakes; a thud.
  - Multiplier rises: the badge pulses and changes colour (×2 green, ×3 cyan, ×4 pink, ×5 orange); a short riff.
  - Run ends: the runner trips forward into a pile of garbage bags and the results card slides up; a low "wah-wah" trombone.
  - Also: sounds for jumps, landings, slides and bumps, and haptics (strikes, hits, bumps, the run's end).
- Defeated enemies fly ahead and to the alley's side, so the player sees them as they run past instead of running through them.
- Reduced motion: no freeze-frames or camera shakes; the red flash becomes a soft fade; the heart fades instead of cracking; the star burst fades in place; the results card fades in.
- Settings (gear under the score): sound, haptics and reduced motion, each its own switch; reduced motion starts from the device's setting. Kept in the browser until the pod settings (step 7).
- All sounds are synthesized in code (original, no files).

## Step 5: Rewards

Caps, power-ups, outfits and strike styles.

Status (2026-11-27): built.

- Simulation (`pickups.ts`, `run.ts`; numbers in `constants.ts`), placed by the run's seed:
  - Bottle caps (1) in lines along clear street lanes, along every dumpster and can top, and along the scaffolding, where every fifth is a gold cap (10). Caps count toward the score at the multiplier.
  - Power-ups: 10% of sections on the street, 50% when there's scaffolding (placed up there). Spring sneakers (10 s of jumps that reach the next level without a plank), skateboard (absorbs the next hit, then breaks; up to 30 s), cap magnet (10 s: pulls caps from every lane within 4 m), whistle (8 s: every rat within 70 m scatters, no points, no harm), heart (+1, up to 3).
  - A mugger who reaches you takes 20% of this run's caps (a skateboard saves them too).
  - Duration upgrades come in with the run (a loadout), so replays stay exact.
- The save (`save.ts` in shared, kept in the browser until step 7): caps carried over between runs, best distance and score, owned and equipped outfits and strike styles, power-up upgrades, totals. `applyRun`, `buy` and `equip` are pure and tested.
- The shop (title and results cards): outfits (Standard, Harbor blues 150, Dockworker 200, Neon night 300, Gold rush 400: colours for the top, pants and shoes, either runner), strike styles (Fists, Rolled-up newspaper 250, Foam bat 300, Rubber chicken 400: a prop in hand and its own strike sound; same strikes), power-up upgrades (+25% duration per level, 3 levels at 200 / 400 / 800), and the runner choice.
- Client: spinning caps, bigger glowing gold caps, a model per power-up with a halo; collected pickups fly to the runner; a skateboard under the runner's feet while it lasts; caps this run and power-up timers on screen; sounds for caps, gold, power-ups, the whistle, hearts and the board breaking; caps earned and the balance on the results card.
- Tests: 12 new (caps, gold, magnet, heart, skateboard, spring sneakers onto a dumpster, whistle, upgrades, where rewards are placed, no street enemy inside a dumpster row, the save, the shop). Fixed on the way: a normal jump with a lane change could land on a dumpster (only spring sneakers should); a crossing rat could end up inside a dumpster row.

## Step 6: Daily Alley

Seeded runs, server replay and the plausibility check (the PopBlock way).

Status (2026-11-29): built.

- `packages/server` (Node, port 5186, behind the client's address at `/ws`, `/api`, `/auth`): a run starts over a WebSocket and the server deals the seed: the day's for the Daily Alley (from `SEED_SECRET` and the date, the same track and enemies for everyone), a fresh one for Endless. The device streams each input as it happens; the server stamps it with its own clock. When the runner is out of hearts the device sends only the tick it ended on, and the server replays the run (`checkRun` in shared). The server's numbers are the ones that count; runs live in server memory only.
- The checks (`verify.ts`, numbers in `constants.ts`): inputs in order and in range; the run's clock against the server's (not ahead of real time; not more than 2 s + 5% behind, which would be slow motion); and swipes faster than a person can make (more than 8 lane, jump or slide inputs under 3 ticks apart). The look-ahead test autopilot is caught as a bot; the same autopilot at a human pace passes.
- Daily Alley runs ignore power-up upgrades, so everyone on the day's track has the same power-ups.
- A guest's Endless run stays on the device (it works offline, through the service worker). The Daily Alley always goes through the server; a guest's run is checked but not kept.
- The client keeps to real time: it catches up after a hitch of up to a quarter second, and the strike freeze-frame stops only the picture (the ticks catch up right after).
- Tests: 8 in shared (`verify.test.ts`), 4 in the server (`runs.test.ts`).

## Step 7: Jetsam features

Login, saves, entitlements, achievements and the opt-in leaderboard.

Status (2026-11-29): built.

- `packages/jetsam` (from PopBlock, renamed): Data Integrity signing (eddsa-rdfc-2022, Ed25519), the signed save with its sequence number, the Type Index locations under `alleyrunner/`, the settings file (falling back to `jetsam:reducedMotion`), achievements, portable outfit and strike-style receipts in the shared entitlements file, signed Daily Alley results, and publishing to the public folder.
- Login with Solid on the game server (session cookie `ar_sid`, memory only), the age gate on first login, and the save loaded and checked: a save that fails its check is refused with the reason shown, and a fresh start keeps the old file aside in the pod (`state-rejected-<time>.jsonld`). The only thing on the server's disk is the save counter (salted hash of the WebID and its last sequence number).
- Logged in, both modes go through the server: each checked run goes into the signed save (caps, bests, runs, totals, days played). A run that failed only the clock check (lag, or the app sent to the background) still counts for the player's own save but gets no signed result. Impossible inputs or bot-speed swipes earn nothing.
- The shop and the runner choice go through the server, which checks the caps in the signed save and appends a portable receipt for each outfit and strike style bought.
- Achievements: first mugger defeated, a 5 km run, the ×5 multiplier (shared achievements file).
- Daily Alley results: the day's best is signed and kept in the pod. The player publishes it (Publish on the results card, or "My results" on the Boards), unless they're under 13. `packages/leaderboard` (port 5187, at `/lb`) reads each published result from the player's pod, checks the signature with the game's public key, ranks Farthest and Top score per day (everyone, or friends from the player's pod), re-checks every 6 hours and drops anything unpublished.
- Settings (sound, haptics, reduced motion, friends on the boards) live in the pod's settings file for logged-in players.
- Tests: 8 in jetsam (5 against a local pod), 5 in the leaderboard, and `scripts/e2e.cjs` (20 checks against `pnpm pod`, `pnpm pod:seed` and `pnpm dev`):
  - a guest's Daily Alley run;
  - a tampered save refused and kept aside;
  - login and the age gate;
  - Daily and Endless runs saved;
  - publish, verify and unpublish;
  - the shop through the server;
  - settings and friends;
  - under-13s unable to publish.

## Graphics pass: characters, then the environment

Status (2026-11-29): built (the owner asked for better characters first, then the environment).

- The cartoon look (`toon.ts`): cel shading in three steps and an outline that stays about 2 px
  wide on screen; every shape on a body part is merged, so a person is about 28 draw calls.
- Characters rebuilt after the drawings: rounded limbs and bodies, big heads with real eyes,
  brows and mouths, chunky sneakers, baggy cloth with folds and cuffs, the backwards cap with its
  peak and snap strap, the ribbed tank top with straps, the heavy gold chain, the textured fade,
  the hoodie with its pocket, drawstrings and hood, and the balaclava's eye band. The rat has
  shaggy fur spikes, big pink ears, yellow slit eyes, buck teeth, clawed feet and a ringed tail.
  A standing pose for the title screen. The rig and moves are unchanged.
- The alley rebuilt: brick and plaster buildings with framed windows (lit warm or cool, curtains,
  blinds), ledges, cornices, drainpipes, AC units, flower boxes, shopfronts under striped awnings,
  back doors with lamps, shutters, zig-zag fire escapes, water towers; sidewalks with bags, bins
  and boxes; festoon lights, cables and laundry overhead; wall lamps with light cones; neon signs
  with halos; manholes, vents and puddles (a sheen, never a hole); a night sky with a moon and
  stars; the harbor with a quay, a crane and distant lights.
- Obstacles and platforms in the same style: crates, a hazard-striped fence, a lit hanging sign,
  a rusty pipe with a valve wheel, a chunky cartoon car, a brick wall with street art, dumpsters,
  ribbed trash cans, scaffolding with an orange toe board, plank ramps.
- Cost on phones: about 240–260 draw calls a frame (was 350–420). Caps are drawn all at once
  (instanced). Gold caps no longer carry a light each (lights coming and going made every material
  recompile mid-run). `?low` also drops the scenery outlines.
- The client now catches up on up to a second of missed time, so a slow device is choppy rather
  than slow (a slow-motion run isn't ranked).
- Checked with the lineup page, in-game screenshots, the tests and the end-to-end check (20/20).

## Graphics for phones: compressed atlas, merged chunks, baked light, fewer outlines

Status (2026-11-29): built (the owner asked for steps 2–4 of the plan for running well on phones).

- One texture atlas for all the scenery (`atlas.ts`): asphalt, brick, plaster, shutters, awning
  stripes, sidewalk slabs, glows, the light-cone gradient and all 14 neon signs in one 1024 × 1024
  image, each repeating tile with a border of its own edges. `node scripts/build-atlas.cjs` (with
  `pnpm dev` running) paints it and saves it as `public/atlas.ktx2`: Basis UASTC with mipmaps and
  Zstandard, 443 KB to download instead of 4 MB, and stored compressed on the GPU (ASTC, BC7 or
  ETC2, whichever the phone has). The game paints the atlas itself if the file is missing, and
  swaps to the compressed one when it loads.
- Each 30 m chunk is pre-merged into two meshes (`scenery.ts`): one solid (walls, windows, signs,
  the street, sidewalks, clutter) and one additive (halos, light cones, puddle sheen). The alley
  went from about 110 draw calls to about 25.
- Lighting without live lights for the scenery: a night ambient and moonlight in cel steps, and
  each chunk's own lamps (wall lamps, door lamps, shop windows) fixed in the shader as pools of
  light, plus a pool that follows the runner. The four moving lamp lights and the runner's rim
  light are gone; people and obstacles are lit by the sky, the moon and the runner's key light.
- Outlines only on the people, the rats, obstacles, platforms and caps; none on the scenery.
- Rats draw head, body and tail as one mesh (6 draw calls, was 10).
- Result: about 145–155 draw calls a frame (was 240–260, and 350–420 before the first pass),
  about 220k triangles (was 270–330k), 11–13 textures (was 22–32), three lights (was eight).
  Most of what's left is the people (about 28 calls each).
- Checked with screenshots, the tests and the end-to-end check (20/20). Not yet measured on a
  real phone.

## Motion: people and rats that move with weight

Status (2026-12-24): built (the owner asked for more realistic movement, as Steelmerc's mechs got).
Only the look and sound changed: the simulation, its constants, seeds, replays and leaderboards are
exactly as they were.

- `packages/client/src/motion.ts` works out every pose from plain numbers (no Three.js), with tests
  in `packages/client/test/motion.test.ts`. `runner.ts` puts the pose on the model.
- Steps follow the distance covered, so a foot on the ground stays where it was put. Running steps
  have a flight between them (real gravity); walking keeps a foot down. On planks the feet follow
  the slope.
- Landings, lane changes, stumbles and knocks push on damped springs. A landing bends the knees,
  deeper after a longer fall, and dips the camera (not with reduced motion). The runner leans and
  turns into a lane change; before, they leaned away from it.
- The runner is drawn easing between lanes, about 40 ms behind the simulation at most. Hits are
  still judged by the simulation's position.
- The skateboard is ridden, not run on. Footsteps are heard, and landings and slides raise dust.
- Struck thugs and muggers stagger back instead of appearing 3 m further on. A beaten thug is thrown
  backward around his own middle into the trash can. Rats' feet keep to the ground, and rats and
  muggers turn to face a lane they're crossing to.
- Not measured: a real phone.

## People with human bodies

Status (2027-01-01): built (the owner asked for characters that are more humanlike and less angular).
Only the look changed: the simulation, seeds, replays and leaderboards are exactly as they were.

- Each person is one continuous surface bent by a skeleton, instead of a separate shape per joint:
  shoulders run into arms, trousers hang in one piece, hands have fingers, and faces have a jaw,
  cheeks, a nose, ears and drawn eyes. Poses still come from `motion.ts`, on the same joints.
- `figure-sculpt.ts` (with `sculpt.ts`) makes the shapes; `pnpm figures` saves them as
  `packages/client/src/figures.bin` (759 KB), because sculpting takes seconds. The game loads that
  file (about 12 ms to unpack) and adds only colours and a pose (`figure.ts`, `runner.ts`).
- Per person, outlines included: 27–42k triangles (was 22–31k) in 3–13 draw calls (was 26–28).
- Checked with the lineup page, in-game screenshots and the tests. The end-to-end login check was not
  run. Not yet measured on a real phone.
