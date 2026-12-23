# PopBlock Game Plan

Nov 25, 2026 · nDessk

PopBlock is a fast, flashy block-placement puzzle for Jetsam, in the genre of Block Blast: drag pieces onto a grid, clear full rows and columns, chain combos. Its twist is a leaderboard that ranks how fast players reach point totals, and blocks that switch to a random new look whenever a player hits a milestone. Runs in the browser and installs to iOS and Android home screens.

## Core rules

The rules stay simple and familiar so the speed race and the visuals carry the game.

- **Board:** 8 × 8 grid.
- **Pieces:** each round deals three pieces from a set of about 20 shapes (single blocks, lines of 2 to 5, squares, L, T, S and corner shapes). Pieces can't be rotated.
- **Placing:** drag a piece onto empty cells. When all three are placed, three new ones are dealt.
- **Clearing:** any full row or column clears instantly. Rows and columns that fill at the same time clear together.
- **Game over:** when none of the remaining pieces fits anywhere.
- **Randomness:** pieces come from a seeded random generator, so a run can be replayed exactly from its seed and moves. This is what makes the leaderboard checkable.

Scoring (first-pass values to tune):

| Action | Points |
| --- | --- |
| Placing a piece | 1 per cell |
| Clearing 1 line | 100 |
| Clearing 2 lines at once | 300 |
| Clearing 3 lines at once | 600 |
| Clearing 4 or more lines at once | 1,000, plus 500 per extra line |
| Combo | Line-clear points × (1 + 0.5 per consecutive clearing placement), capped at ×5 |
| Clearing the whole board | 2,000 bonus, multiplied by the combo |

A combo grows each time a placement clears at least one line, and resets after three placements in a row with no clear.

## Modes and the leaderboard

The leaderboard ranks how fast a player reaches each point total, so it rewards quick, confident play rather than just surviving longest. To keep times fair, ranked runs use a shared seed: everyone gets the same pieces in the same order.

| Mode | Pieces | Ranked? | What it's for |
| --- | --- | --- | --- |
| Classic | Random every run | Best score only, personal | Relaxed, endless play |
| Daily Dash | Same seed for everyone, new each day | Yes | The main leaderboard |
| Weekly Gauntlet | Same seed all week, unlimited attempts | Yes | Practice and route-planning for top players |

Leaderboard boards for Daily Dash and Weekly Gauntlet:

| Board | Ranks by |
| --- | --- |
| Time to 1,000 | Fastest time to reach 1,000 points |
| Time to 5,000 | Fastest time to reach 5,000 points |
| Time to 10,000 | Fastest time to reach 10,000 points |
| Time to 25,000 | Fastest time to reach 25,000 points |
| Final score | Highest score before game over |

- The clock starts at the first piece placed and is measured by the game server, not the player's device.
- One run records a time for every total it passes, so a single good run can place on several boards.
- Ties go to whoever set the time first.
- Players can filter to friends only, using the opt-in Podsta friends list.
- Showing up on a public leaderboard is opt-in: the player chooses to publish their times (see How it plugs into Jetsam). Players under 13 can't publish to the public leaderboard; they still see their own times and splits.

## Milestone theme changes

When a player hits a milestone, every block on the board and in the tray switches to a randomly chosen new look, with a short transition that makes the moment feel like a reward.

Triggers:

| Milestone | When it fires |
| --- | --- |
| Combo streak | Combo reaches 3, then again at 6 and 10 |
| Score total | Every 2,500 points |
| Big clear | 3 or more lines cleared with one piece |
| Board clear | The whole board is emptied |
| Comeback | A clear when the board was more than 75% full |

Rules for picking the next look:

- Picked at random from the player's unlocked themes, never the same as the current one.
- At most one change every 15 seconds, so changes don't stack on top of each other.
- In ranked modes, the theme roll uses a separate random generator from the pieces, so looks never affect fairness.
- The theme resets to the player's chosen starting look at the start of each run.

Starting theme pool (each changes color, texture and pattern together):

| Theme | Look |
| --- | --- |
| Sea Glass | Frosted, translucent blocks in soft greens and blues |
| Coral Reef | Warm pinks and oranges with a bumpy coral texture |
| Neon Arcade | Dark glossy blocks with glowing edges |
| Driftwood | Wood grain with sun-bleached tones |
| Candy Shop | Striped, shiny candy colors |
| Lava Flow | Dark rock with glowing orange cracks |
| Pixel Retro | 8-bit pixel blocks with a scanline pattern |
| Starfield | Deep blue with slowly drifting stars inside each block |
| Origami | Folded-paper facets in pastel colors |
| Tidepool | Seafoam and sand, Jetsam's own colors |

The first five are unlocked from the start. The rest unlock through achievements (for example, Lava Flow for a 10× combo), and every unlocked theme becomes a signed entitlement in the player's pod. Themes are earned only for now; selling some later is possible, but never in a way that affects ranked play.

## Animations, sound and feel

Every animation should explain what just happened in the game: where a piece went, what cleared and why the score jumped. Effects never block input, so fast players are never slowed down.

| Moment | Animation | Sound and haptics |
| --- | --- | --- |
| Picking up a piece | Piece lifts and grows slightly, with a drop shadow; a ghost preview shows where it will land | Soft pop; light tap on phones |
| Placing a piece | Quick squash-and-settle as it snaps into the grid | Solid click |
| Clearing a line | A light sweep runs along the line, then blocks burst into small shards in the theme's colors | Rising chime, pitch higher for each line |
| Combo | Combo counter flares beside the board and grows with each step; the board edge glows warmer | Chimes climb a musical scale |
| Score jump | Points float up from where the clear happened and fly into the score | Coin-like tick |
| Board clear | Shockwave from the last placed piece, confetti in theme colors, "Board clear" banner | Fanfare; strong buzz |
| Theme change | A ripple sweeps across the board, flipping each block to the new look one by one | Shimmer sound |
| Leaderboard split | Small time badge pops beside the score as each point total is passed, green if faster than the player's best | Short ding |
| Game over | Remaining blocks fade to grey, row by row; results card slides up with times and placements | Low closing tone |

- Effects last under 400 ms each, and the next piece can always be picked up while they play.
- If the player's pod says `reducedMotion` is on, the game swaps bursts, shakes and ripples for simple fades and turns off screen shake.
- Sound and haptics each have their own on/off switch in settings.

## How a leaderboard time is verified

1. **The game server deals the seed.** When a Daily Dash or Weekly Gauntlet run starts, the server sends the seed that decides the piece order. Everyone playing that day's run gets the same one.
2. **The player's device sends each move.** As the player places pieces, the device sends just the move (which piece, which cell) to the server. It never sends a score or a time.
3. **The server timestamps each move on its own clock.** The clock starts at the first piece placed. The device's clock isn't trusted, so a sped-up or edited clock has no effect.
4. **The server replays the run.** It rebuilds the whole run from the seed and the moves, using the same game rules as the client. It checks that every placement was legal and works out the score and the time each point total was reached.
5. **If the replay doesn't match, the run isn't ranked.** Nothing is signed or saved as a ranked result.
6. **If it matches, the server signs the result and writes it to the player's pod.** The result holds the seed, the final score and the split times. Only the server has the signing key, so a hand-edited result fails verification.
7. **If the player opts in, the result goes to their public folder, and the leaderboard ranks it.** The leaderboard service checks the signature before ranking it. If the player later unpublishes, the leaderboard drops the time within 24 hours.

What this doesn't stop: a bot that plays legal moves very fast. The replay check catches fake scores and faked clocks, but a bot's moves are real and correctly timed. The usual defense is a plausibility check, such as flagging runs where moves come faster than a human could drag pieces. Weekly Gauntlet also lets players study the seed in advance, which is part of its design, but it does make that board easier to optimize.

The device only sends moves. The server times them and replays the whole run from its seed, so a faked score or a sped-up clock never gets signed. Times reach the leaderboard only if the player chooses to publish them.

## How it plugs into Jetsam

The public leaderboard uses opt-in publishing (proposal P2 in the Jetsam spec), adopted for version 0.2, including its approved leaderboard services. Everything else works under version 0.1.

| Data | Where it lives | Signed? |
| --- | --- | --- |
| Best scores and personal best times | The game's save in the player's pod | Yes |
| Ranked run results (seed, final score, split times) | The game's save, and the player's public folder if they choose to publish | Yes |
| Unlocked themes | Shared entitlements file, as portable cosmetics | Yes |
| Achievements (first board clear, 10× combo, sub-60-second 5,000) | Shared achievements file | Yes |
| Chosen starting theme, sound and haptics settings | The game's settings file | No |
| A run in progress | Game server memory only | No |

- Unlocked themes are marked portable, so other Jetsam games may show them as cosmetics (for example, a Lava Flow paint option in Steelmerc).
- The leaderboard service keeps only the times players publish, and drops any that are unpublished within 24 hours, as P2 requires.
- Classic mode can be played without publishing anything.

## Tech approach

A 2D game in the browser, installable to phone home screens, with a light server that checks runs.

- **Client:** TypeScript with PixiJS for fast 2D rendering and particle effects. Installable as a progressive web app on iOS and Android, so it feels like an app without going through app stores at first.
- **Shared rules:** the board, pieces, scoring and random generator live in one shared module used by both client and server, so the server can replay any run exactly.
- **Server:** Node. It deals seeds, timestamps every move it receives, replays ranked runs to confirm scores, signs results and writes them to the pod.
- **Input:** touch drag first, then mouse. Pieces are picked up slightly above the finger so the player can see where they're placing.
- **Performance target:** a steady 60 frames per second on a mid-range phone, even during a board-clear burst.
- **Jetsam layer:** the same shared library planned for Steelmerc.

## Keeping it original

Block-placement puzzles are a common genre, but Block Blast's name, art, sounds and interface belong to its makers.

- Don't use the name Block Blast, or anything confusingly close, in the title, store listing or marketing.
- Design original block art, themes, sounds, fonts and menus; don't copy its interface layout or effects frame by frame.
- Original piece shapes and scoring values are fine, even where they overlap with the genre.
- Have a lawyer review the name and store listing before launch. I'm not a lawyer, and this isn't legal advice.

## Build plan and open questions

Get the feel right first, then add the race against the clock.

1. **Feel prototype:** board, pieces, placing, clearing, scoring and combos in Classic mode, playable on a phone.
2. **Juice pass:** every animation, sound and haptic in the feel table, plus reduced-motion versions.
3. **Themes:** the 10 themes, milestone triggers and the ripple transition.
4. **Seeded runs and replay checking:** Daily Dash and Weekly Gauntlet seeds, server timestamps and replay verification.
5. **Jetsam pod features:** login, saves, theme entitlements and achievements.
6. **Public leaderboard:** the publish option and the leaderboard service.

Decisions:

| Topic | Decision |
| --- | --- |
| Name | PopBlock |
| Leaderboard publishing | Opt-in, using spec proposal P2 |
| Leaderboard tracks | Fastest times to 1,000, 5,000, 10,000 and 25,000 points, plus best final score |
| Themes | Earned only for now; possibly for sale later |
| Undo or hold piece | None, in any mode |
| Age | All ages. Depends on spec proposal P6 (players under 13) and a legal review before launch |
