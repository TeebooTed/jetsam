# PopBlock milestones

From `game-plan.md` › Build plan. Work one step at a time; a step is done when its checks pass and `pnpm test` and `pnpm lint` are clean.

## Step 1: Feel prototype

Board, pieces, placing, clearing, scoring and combos in Classic mode, playable on a phone.

Status (2026-11-26): built.

- `packages/shared`: the rules as pure functions. 8 × 8 board; 20 original piece shapes (no rotation, so each orientation is its own piece); three pieces dealt per round from a seeded generator (mulberry32, its state kept in the game); placing; rows and columns clearing together; scoring and combos per the plan's table; board-clear bonus; game over when nothing left fits; `replay(seed, moves)` rebuilds a run exactly and stops at the first illegal move (the server's check in step 4). 14 unit tests.
- `packages/client`: Vite + PixiJS, portrait and touch first. Drag a piece from the tray: it lifts, grows to board size and rides above the finger; a ghost shows where it lands and lights the rows and columns it would clear; a miss flies back to the tray. Basic feel ahead of the juice pass: squash on placing, a pop-and-fade on clears, floating points, a combo badge, the score counting up, pieces that can't fit anywhere fade in the tray, game over greys the board row by row and slides up a results card. Installable as a web app (manifest). Best score kept in the browser for now (the pod save comes in step 5).
- Checked in an emulated phone (390 × 844, touch): a scripted game of 36–40 touch drags with clears, combos up to ×3.5 and game over, no errors. Not yet tried on a real phone.

## Step 2: Juice pass

Every animation, sound and haptic in the plan's feel table, plus reduced-motion versions.

Status (2026-11-26): built.

- Feel table, moment by moment:
  - Pick up: the piece lifts with a springy grow and a drop shadow; soft pop; light tap.
  - Place: squash, hop and settle; solid click; place buzz.
  - Clear: a light sweep runs out along each line from where the piece landed, and each block bursts into shards in its colour as the sweep reaches it. A rising chime, one note higher per line.
  - Combo: the counter flares and grows beside the board, and the board edge glows warmer (teal to gold to orange to red). The chimes climb a pentatonic scale with the streak.
  - Score jump: points pop up where the clear happened and fly into the score, which ticks like a coin and bumps.
  - Board clear: shockwave from the last piece, confetti in the block colours, a "BOARD CLEAR!" banner, fanfare, strong buzz and screen shake.
  - Leaderboard split: a time badge under the score as 1,000 / 5,000 / 10,000 / 25,000 is passed, green with a star if it's a personal best; a short ding.
  - Game over: blocks grey row by row; low closing tone; results card with placements, level, run time and split times.
- Extra fun, at the owner's request: the held piece tilts as it swings and trails sparks during a combo; waiting tray pieces bob; a dropped piece that doesn't fit wiggles "no" in the tray; new pieces pop into the tray one by one; cheer words for big clears and long combos ("NICE!", "GREAT!", "AMAZING!", "UNREAL!", "ON FIRE!"); the level label pops on level up; screen shake on 3+ lines.
- Reduced motion: shards, shakes, the shockwave, confetti, tilt and bobbing are swapped for simple fades.
- Settings (gear, top right): separate switches for sound, haptics and reduced motion. Reduced motion starts from the device's setting.
- All sounds are synthesized at run time with WebAudio (original, no files). Haptics use the Vibration API, which iPhones' Safari ignores.
- Effects never block input. Each is under 400 ms except the board-clear confetti and banner and the cheer words, which are celebrations that sit over the board.
- Fit bias in the deal (owner request): see open questions. It's in the shared rules, so replays stay exact. 3 new tests.
- Checked in an emulated phone (390 × 844, touch), with and without reduced motion: 65-move games with 22 clears, a 3-line combo clear and a board clear, no errors.

## Step 3: Themes

The 10 themes, milestone triggers and the ripple transition.

Status (2026-11-26): built.

- The ten looks (`packages/client/src/looks.ts`), each changing colour, texture and pattern together, all drawn in code (original art, no image files): Sea Glass (frosted, translucent, soft glare), Coral Reef (bumpy domes), Neon Arcade (dark gloss, glowing edges), Driftwood (grain and knots, sun-bleached), Candy Shop (stripes and shine), Lava Flow (dark rock, glowing cracks), Pixel Retro (8-bit pixels, scanlines), Starfield (deep blue with stars that slowly drift and twinkle inside each block), Origami (folded paper facets in pastels), Tidepool (seafoam and sand). Shards and confetti use the current look's colours. Preview page: `/looks.html` in dev.
- Milestones (`milestonesHit` in shared): the combo reaching 3, 6 and 10; every 2,500 points; 3 or more lines with one piece; a board clear; a clear when the board was more than 75% full. At most one change every 15 seconds.
- The next look is picked at random from the unlocked ones, never the current one (`rollTheme`), from its own seeded generator (`themeSeed`), separate from the pieces, so looks never affect what's dealt.
- Transition: a ring of light ripples out from where the piece landed and each block flips edge-on to the new look as it passes, then the tray's pieces flip; the look's name shows under the board; shimmer sound and a light tap. Reduced motion: a quick fade.
- Starting look: picked in settings (the gear), shown with a preview of each look; locked looks show greyed with a lock. Each run starts in it. The first five are unlocked; `?alllooks` in the address unlocks all ten for previewing until achievements exist (step 5).
- Look unlocks (owner approved 2026-11-27; `packages/shared/src/unlocks.ts`, numbers in `constants.ts`):
  - Starfield, "Into the void": clear the whole board.
  - Origami, "Perfect fold": clear 4 or more lines with one piece.
  - Pixel Retro, "High score rush": reach 5,000 points in under 60 seconds.
  - Lava Flow, "Hot streak": clear lines with 10 placements in a row (the plan's "10× combo"; the multiplier itself tops out at ×5).
  - Tidepool, "Regular at the shore": play the Daily Dash on 7 different days. The check (`dailyUnlocked`) is built and tested; it starts counting once the Daily Dash exists (step 4).
  - Each is checked from the run itself, so the server can confirm it when replaying (step 4). Unlocks are kept in the browser until step 5 signs them into the pod. An unlock joins the random pool at once and is announced with a card sliding down from the top (the look's blocks, its name and what earned it), a bright arpeggio and a buzz; the results card lists it. In settings, tapping a locked look shows how to earn it. 6 new tests.
- Rendering moved from drawn shapes to sprites of cached textures (one per look colour), which is also cheaper on phones.
- 8 new tests (milestones, the roll, generator separation). Checked in an emulated phone: every look on a filled board, the ripple mid-flip, reduced motion, the settings picker, and a 41-move auto-played game where looks changed at moves 9 and 33 (30 seconds apart) with no errors.

## Step 4: Seeded runs and replay checking

Daily Dash and Weekly Gauntlet seeds, server timestamps and replay verification (docs/game-plan.md › How a leaderboard time is verified, steps 1–5; steps 6–7, signing and publishing, are steps 5 and 6 here).

Status (2026-11-27): built.

- `packages/server` (Node + WebSocket at `/ws`, port 5181; `pnpm dev` now starts it with the client, and the client's dev server passes `/ws` and `/api` through, so a phone on the Wi-Fi reaches both at one address):
  - Seeds: one per UTC day (Daily Dash) and per ISO week (Weekly Gauntlet), from a secret key (`SEED_SECRET` in `.env`), so nobody can work out a future seed; everyone gets the same one. A fixed development key is used when it isn't set (refused in production).
  - Each move is stamped on the server's clock as it arrives and checked at once; the device sends only moves. An illegal move ends the run unranked. Game over (or the player stopping) triggers the full replay.
  - Runs live in memory only, dropped when checked, when the connection closes, or after 15 idle minutes. No identity, no files, no database; logs are counts only.
- `verifyRun` in shared (pure, tested): rebuilds the run from seed and moves, and works out the score, the split times (from the first piece placed, server clock), the unlocks earned and whether it can be ranked.
- Bot check (`plausible`, numbers in `constants.ts`): a run isn't ranked if more than 3 moves came under 150 ms after the previous one, or the typical gap between moves is under 250 ms. First-pass values to tune on real play.
- Client: a mode button (top left) with Classic, Daily Dash and Weekly Gauntlet. Ranked runs fetch the seed first; the results card shows "Checking with the game server…", then "✓ Checked by the game server" with the server's score and split times, or "Not ranked: …" with the reason. Ranked personal bests are kept per mode from the server's times. If the server can't be reached, it says so and stays in Classic. The run clock now starts at the first piece placed in every mode, like the server's. Tidepool now counts checked Daily Dash days.
- Owner decisions built in: the board-clear bonus is multiplied by the combo; the combo stays ×1, ×1.5, ×2 … ×5.
- Tests: shared 38 (6 for verifying runs and the bot check, 1 for the bonus), server 6 (seeds, server timing, illegal moves, bots, dropping runs). Checked end to end: two emulated phones got the same Daily Dash pieces; a 25-move game came back "Checked by the game server" with its split time; against the live server, a bot sending legal moves every 30 ms and a forged move were both refused ranking, and a human-paced run was ranked.

## Step 5: Jetsam pod features

Login, saves, theme entitlements and achievements.

Status (2026-11-27): built.

- `packages/jetsam`: the Jetsam layer, ported from Steelmerc's (same Data Integrity signing, `eddsa-rdfc-2022`, Ed25519; pod discovery through the Type Index; conditional writes), under PopBlock's own issuer `https://popblock.jetsam.world/#game` and folder `games/popblock/`. Adds look entitlements (`shared/entitlements/popblock.ttl`, marked portable) and signed ranked results. PopBlock-only terms use a `popblock:` namespace with its own JSON-LD context (`context/popblock-v1.jsonld`), never new `jetsam:` terms.
- The save (`popblock/state.jsonld`, a signed `jetsam:GameState`): best score and personal best split times per mode, Daily Dash days, the last 30 checked runs. Only the game server changes it, and only from runs it checked itself (`applyRun` in shared, tested). Load checks: signature, issuer, subject, `seq` against the save counter; a save that fails is never loaded and the player can start fresh.
- Login flow (jetsam-platform.md): "Log in" in the gear menu → Solid-OIDC on the game server (Inrupt) → pod setup → age question (saved as `jetsam:ageAffirmed` in the player's own `player.ttl`) → save, looks and settings loaded. Every age bracket can play; under 13 can't publish (step 6).
- Logged in, every run goes through the server, Classic too (a random server-dealt seed), so best scores and unlocks are signed only from checked runs. One checkpoint per run: the save, then achievements (`shared/achievements/popblock.ttl`, codes `first-board-clear`, `perfect-fold`, `speed-5000`, `hot-streak`, `daily-7`) and look receipts (`look-starfield` …) for new unlocks. Looks come from verified receipts in the pod.
- Settings (sound, haptics, reduced motion, starting look) live in `popblock/settings.ttl`; reduced motion falls back to the player's `jetsam:reducedMotion`.
- Pod unreachable: "Not backed up yet" banner with retries (backoff). ETag conflict: the higher `seq` wins and the player is told. Access revoked: told to log in again.
- Guests play everything as before, with bests and unlocks kept in the browser; nothing reaches a pod. Guest data isn't copied into a pod at login (it was never checked by the server).
- Local development: `pnpm pod` (Community Solid Server on :3011), `pnpm pod:seed` (test players Ragnar and Sigrid), `pnpm keys:dev` (dev signing key, salt and seed secret in `.env`).
- Tests: jetsam 8 (3 signing, 5 against the local pod: Type Index setup, age and settings, the signed save with a conditional write and a refused stale write, entitlements, publishing readable by anyone), shared +5 (the save), server +1 (period best).

## Step 6: Public leaderboard

The publish option and the leaderboard service.

Status (2026-11-27): built.

- Publishing (verification step 7, opt-in): after a checked Daily Dash or Weekly Gauntlet run, the server keeps a signed result for that day or week in the player's pod (`popblock/results/`): their best on every board (best score, fastest time to each total) across the period's checked runs. "Publish to leaderboard" (on the results card, or per result under Leaderboards › My results) copies it to the pod's `public/popblock/` folder, readable by anyone, and tells the leaderboard. "Unpublish" deletes the public copy.
- `packages/leaderboard` (port 5182, reached at `/lb` through the game's address): ranks only published results, after reading each from the player's own pod (it must sit in the subject's pod, in `public/popblock/`) and checking the game server's signature with the public key only. Five boards per mode (time to 1,000, 5,000, 10,000, 25,000; final score), ties to whoever set it first, friends only (the player's Podsta friends, imported once they turn it on). Re-checks every entry every 6 hours: unpublished (gone or no longer readable) entries are dropped well within 24 hours; an unpublish is also confirmed and dropped at once. Keeps only published entries, on disk.
- Players under 13: no publish button, and the server refuses (HTTP 403).
- Game: a trophy button opens Leaderboards (Daily Dash, Weekly Gauntlet, My results).
- Tests: leaderboard 5 (ranking, ties, friends, a result outside the player's pod refused, tampered results refused, withdraw, the re-check).

## Finishing

- Offline play: a service worker caches the game as it loads; after one online visit it opens and plays Classic with no connection (guest). Checked with the production build: loads offline, no errors. The install file uses relative paths.
- End to end (`node scripts/e2e.cjs`, needs `pnpm pod`, `pnpm pod:seed` and `pnpm dev`): 11/11 in an emulated phone against the local pod. Ragnar logs in with Solid (his test save, signed with a throwaway key, is refused and he starts fresh); a Daily Dash is checked, signed into his pod with the day counted; publishing ranks it on the leaderboard and makes the public copy readable; unpublishing drops it; a Classic game's best is saved; no page errors. Sigrid answers "under 13": she plays, has no publish option, and publishing is refused.
