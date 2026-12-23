# Jetsam Alley Runner game plan

Nov 27, 2026 · the owner's plan (as provided; formatting only).

An endless third-person runner for Jetsam, in the endless-runner genre, set in the back alleys of Jetsam's harbor district at night. The player runs forward through three lanes, fights or dodges giant sewer rats, thugs and muggers, and climbs wooden planks onto dumpsters and scaffolding to reach higher, safer routes. Working title: to decide. Runs in the browser and installs to iOS and Android home screens.

## Core run

The character runs forward on their own; the player only steers, jumps, slides and strikes. The camera sits behind and slightly above the runner.

| Action | Phone | Keyboard |
| --- | --- | --- |
| Change lane (3 lanes) | Swipe left or right | A / D or arrow keys |
| Jump | Swipe up | W, up arrow or space |
| Slide | Swipe down | S or down arrow |
| Strike | Tap anywhere | J or left click |

- Speed: starts at 10 m/s and rises smoothly to 20 m/s over the first 3 minutes, then holds.
- Health: 3 hearts. Hitting an obstacle or being reached by an enemy costs one heart and causes a short stumble. The run ends at zero hearts.
- Obstacles: barriers to jump (crates, low fences), to slide under (hanging signs, pipes) and solid blocks that force a lane change (parked cars, walls).
- Track: built from hand-designed 30 m sections stitched together in an order set by the run's seed, so every run is different but every section is fair.

## Enemies and combat

Every enemy can be fought or dodged. Fighting earns points and keeps the combo going; dodging by changing lanes or climbing is always a safe choice.

| Enemy | Strikes to defeat | Where it appears | Behavior | If it reaches you | Points |
| --- | --- | --- | --- | --- | --- |
| Giant sewer rat | 1 | Street only, from the start | Scurries, sometimes crosses lanes | Lose 1 heart | 10 |
| Thug | 2 | Street and dumpster tops, after 300 m | Walks toward you in its lane | Lose 1 heart and stumble | 30 |
| Mugger | 3 | Anywhere, including scaffolding, after 800 m | Steps into your lane at the last moment | Lose 1 heart and 20% of the bottle caps collected this run | 60 |

How strikes work (first-pass values to tune):

- A strike reaches 5 m ahead in the runner's lane and can be repeated every 0.15 s.
- Every strike but the last knocks a thug or mugger back 3 m, which gives the player time to land the rest even at top speed.
- The runner's strikes chain into a combo: punch, kick, then a spinning kick for the third.
- Defeating enemies without taking a hit builds a score multiplier, up to ×5. Taking any hit resets it.

## Elevation and ramps

Climbing is how the player escapes the busiest street traffic and reaches the best rewards, at the cost of narrower, riskier paths. Each plank is a ramp in one lane. Higher levels have fewer kinds of enemies and better rewards, and the route always comes back down to the street.

| Level | Height | Built from | Enemies | Rewards |
| --- | --- | --- | --- | --- |
| Street | 0 m | Pavement, puddles, alley floor | Rats, thugs and muggers | Normal |
| Low tops | 1.5 m | Dumpsters and rows of trash cans | Thugs and muggers | More bottle caps |
| High tops | 4 m | Construction scaffolding | Muggers only | Most caps, plus power-ups |

- Wooden planks leaned against a dumpster, trash cans or scaffolding work as ramps. Running into one in that lane carries the runner up automatically.
- Raised paths run 20 to 80 m, then end with another plank leading back down, or a plank up to the next level.
- On a raised path, the runner can change lanes only if the next lane has a platform at the same height; otherwise they drop to the level below.
- Gaps between raised platforms can be jumped. Missing a jump or running off an edge drops the runner a level, with no heart lost.
- Rats can't climb, so planks double as an escape from them.

## Rewards and power-ups

Bottle caps replace coins, and power-ups give short bursts of advantage.

| Pickup | Effect |
| --- | --- |
| Bottle cap | 1 cap |
| Gold cap | 10 caps; found mostly on scaffolding |
| Spring sneakers | 10 s of extra-high jumps that reach the next level without a plank |
| Skateboard | Absorbs the next hit, then breaks; lasts up to 30 s |
| Cap magnet | Pulls in nearby caps from all lanes for 10 s |
| Whistle | Sends every rat on screen scattering for 8 s |
| Heart | Restores 1 heart, up to 3 |

Caps carry over between runs and are spent on outfits for the runner, new strike styles (such as comic props like a foam bat or a rolled-up newspaper) and longer power-up durations. Strike styles change only the look and sound, never the strikes needed.

Outfits and strike styles can be purchased with rewards (and later they can be bought).

## Setting, tone and animations

The back alleys of Jetsam's harbor district at night: neon shop signs, steam from vents, puddles that reflect the lights, laundry lines overhead and the harbor glimpsed between buildings. Combat is cartoon slapstick, with no blood and nobody seriously hurt.

| Moment | Animation | Sound |
| --- | --- | --- |
| Strike lands | Comic star burst at the point of contact; brief 50 ms freeze-frame for impact | "Bonk" with rising pitch along the combo |
| Rat defeated | Rat flips and scurries off into a drain, dizzy | Squeak |
| Thug defeated | Tumbles backward into a trash can, legs sticking out | Clatter of cans |
| Mugger defeated | Spins in place, drops his loot sack, which bursts into caps | Coin-like shower |
| Running up a plank | Plank bends slightly under the runner; camera rises smoothly | Wooden creak |
| Taking a hit | Runner stumbles; screen edge flashes red; a heart cracks | Thud |
| Combo multiplier rises | Multiplier badge pulses and changes color | Short riff |
| Run ends | Runner trips into a pile of garbage bags; results card slides up | Low trombone |

All effects respect the player's reducedMotion setting from their pod: freeze-frames, flashes and camera shakes are replaced with simple fades.

## Scoring and leaderboards

Score rewards distance, fighting and collecting together, so players who take on enemies outscore players who only dodge.

- Score = meters run + enemy points + caps collected, all multiplied by the current combat multiplier (×1 to ×5).
- Endless mode: a new random track every run. Personal best only.
- Daily Alley: the same seed, and so the same track and enemies, for everyone that day. Ranked on best distance and best score.
- Leaderboards use opt-in publishing (spec proposal P2, adopted), the same way as PopBlock.
- Ranked runs are checked the same way as PopBlock: the device sends inputs, the server timestamps them and replays the run from its seed, and only matching runs are signed. A plausibility check also flags inputs faster than a human can swipe.

## How it plugs into Jetsam

| Data | Where it lives | Signed? |
| --- | --- | --- |
| Bottle cap balance, upgrades, owned outfits and strike styles | The game's save in the player's pod | Yes |
| Best distance and best score | The game's save | Yes |
| Daily Alley results | The game's save, and the player's public folder if they choose to publish | Yes |
| Outfits and strike styles | Shared entitlements file, as portable cosmetics | Yes |
| Achievements (first mugger defeated, 5 km run, ×5 multiplier) | Shared achievements file | Yes |
| Controls, sound, camera settings | The game's settings file | No |
| A run in progress | Game server memory only | No |

Outfits are portable, so other Jetsam games may show them; PopBlock themes and Steelmerc paint could, in turn, unlock matching outfits here.

## Tech approach

- Client: TypeScript and Three.js (the same 3D stack as Steelmerc), low-poly stylized art, installable as a progressive web app.
- Shared simulation: movement, collisions, enemies and scoring run on a fixed timestep in one shared module, used by both client and server so the server can replay any run.
- Determinism: browsers can differ slightly in built-in math functions such as sine and cosine. The shared simulation MUST avoid them, or use its own fixed implementations, so a replay on the server matches the run on any phone exactly.
- Track: a library of 30 m hand-made sections, chosen and ordered by the seed.
- Server: Node. Deals seeds, timestamps inputs, replays ranked runs, signs results and writes to the pod. Uses the shared Jetsam library.
- Performance target: 60 frames per second on a mid-range phone.

## Keeping it original and fair

- Don't use Subway Surfers' name, characters, art, sounds or its chasing inspector and dog. Endless-runner mechanics such as three lanes, jumping and sliding are common to the genre.
- Design the thugs and muggers as clearly fictional cartoon goons, told apart by costume and silhouette (for example, a crew in rat-ear masks and striped shirts). They must never be coded by race, ethnicity, religion, accent or any real neighborhood.
- The setting is Jetsam's own fictional harbor district.

## Build plan

Running has to feel good before anything is added on top.

1. **Run prototype:** lanes, jump, slide, speed ramp and a few track sections on a phone.
2. **Combat:** strikes, knockback, the three enemies and hearts.
3. **Elevation:** planks, dumpster and trash-can tops, scaffolding, drops and jumps between platforms.
4. **Juice pass:** every animation and sound in the tone table, plus reduced-motion versions.
5. **Rewards:** caps, power-ups, outfits and strike styles.
6. **Daily Alley:** seeded runs, server replay and the plausibility check.
7. **Jetsam features:** login, saves, entitlements, achievements and the opt-in leaderboard.

## The runners and enemies (owner's reference drawings)

See `docs/art/references.md` for all of the owner's drawings and how each is used.

### The first runner

`docs/art/runner-reference.webp`: a teenage runner with short black hair, a black cap worn backwards, a white ribbed tank top, wide navy cargo pants with side pockets and a silver wallet chain, and chunky white sneakers. Relaxed, friendly expression. The 3D runner follows this look (low-poly, stylized).
