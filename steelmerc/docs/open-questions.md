# Open questions

Until the owner decides, build to the default. Add new questions at the bottom with the default you chose.

| Question | Default to assume |
| --- | --- |
| Are all four mechs available from the start, or earned through matches? | **Decided by owner:** new players start with the Gull and earn the others with commendations, in ladder order. See `game-design.md` › Progression |
| Can players swap weapons, or only paint? | **Decided by owner:** players upgrade suits with armor and weapons, which add weight. Max tonnage per suit, and extra weight slows the suit. Players keep every suit they own. See `game-design.md` › Progression |
| Is there a single-player campaign? | No; matches only |
| Age rating for mech combat, and which age bracket the game requires | Require the "13+" bracket or higher; flag before any public release |
| Revenue model | None in v1; don't build store or purchase code. Commendations are earned in play only and never sold for money |
| Real domain for the namespace and issuer URLs | Keep `jetsam.world` and `steelmerc.jetsam.world` as placeholders |
| Gamepad support | Not before M5 |
| Final art direction for mech models | Placeholder primitives until M5 |
| Concept sheet (Gull/Corsair/Breakwater/Kraken art) lists different starting loadouts from `game-design.md` (e.g. Corsair: beam cannon + pulse laser + missile rack + autocannon vs. 2 pulse lasers + autocannon + missile rack), and lists heat sinks / jump jets as loadout items | Build to `game-design.md`; the sheet is used as the look reference only |
| How fast W/S move the throttle lever | 80% of the range per second (`THROTTLE_CHANGE_RATE`) |
| Torso pitch range and rate | ±25°, at the torso twist rate |
| Chain-fire with the trigger held | Fires the next ready weapon in the group, at most one every 0.25 s (`CHAIN_FIRE_INTERVAL`) |
| Beam cannon charge | Starts on trigger, completes even if the trigger is released; lost if the mech shuts down or the zone is destroyed; heat and cooldown apply when the shot leaves |
| Damage past a zone's structure, and damage to a destroyed zone | Lost; no transfer inward. Destroyed zones drop out of hit tests |
| Missile lock rules | Reticle within 5° of a mech in range builds lock; a finished lock holds within 12°. No line-of-sight check yet. Missiles aim 6 m above the target's feet |
| Aim sway size | Grows linearly from 0 at 70% heat to 1.5° at 100% (3° at 130%), slow sinusoid; tune `AIM_SWAY_MAX` |
| Heat thresholds within a tick | Checked on the heat reached this tick, before dissipation. Releasing override above 100% shuts down; if heat is still ≥100% when a shutdown ends, it shuts down again |
| Scattergun cone | 4° half-angle, uniform |
| Jump jet thrust | 12.9 m/s² (≈18 m peak from a full 3 s burn). Jets work with partial fuel; recharge only on the ground and not jetting. A mech with no legs can't jet |
| Where shots come from | Hitscan traces from the cockpit eye along the (swayed) reticle; projectiles leave the muzzle and converge on the reticle point. No self-damage |
| Wrecks | Block movement, not shots |
| Tab scoreboard in M1 | Shows the target range (mechs, status, armor %) since there's no match yet |
| Radar colors before teams exist | Every other mech is red; the current target is yellow |
| Detailed mech suits ahead of M5 (milestones say placeholder primitives until M5) | Owner asked for a suit graphics upgrade during M1. Done as suit pass 1 (see `art-direction.md`); environment art stays for later |
| Next suit upgrade target | Owner decided: suits must look **exactly** like the concept sheet. See `art-direction.md`. Needs the loadout question above settled first |
| Commendation rewards, upgrade prices, suit prices, max tonnage and weapon weights | First-pass numbers in `game-design.md` › Progression; tune with playtests |
| How weight slows a suit | Top speed and acceleration × base weight ÷ current weight; turning, twist and jump jets unchanged |
| Does armor plating also add internal structure? | No; structure stays at 50% of base armor |
| Can any weapon go in any hardpoint? | Yes. Weapon groups still follow weapon type |
| What happens to removed weapons? | They go to the player's armory and can be refit to any owned suit for free; no selling back |
| Can heat sinks be upgraded? | Not in v1 |
| Should owned suits also be issued as `jetsam:Entitlement` unlock receipts, so other Jetsam games can see them? | No for now: ownership lives only in the signed Steelmerc save. Revisit at M6 |
| The save example in `jetsam-platform.md` predates progression | Done in M3: the example now shows the progression payload (`schemaVersion` stays 1) |
| How players earn commendations before signed match results exist (M6) | M3 adds a dev-only commendation grant on the local test server, never enabled in production builds |
| Matchmaking fairness for Gull starters against upgraded heavy suits | CPU fill matches the human players' average weight; team battle balances teams by total tonnage |
| CPU suits | Base loadouts, any suit on the ladder, picked by matchmaking |
| M1 test drive suit | Stays the Corsair, as the M1 acceptance criteria say; Gull-first applies once the hangar exists (M3) |
| Should a walking mech shove a stationary one (e.g. the target dummies)? | Yes: mech collision pushes both mechs apart equally, whatever their state. Revisit with weight-based pushing in M2 |
| Mouse glitches when the pointer is locked | Single mouse events over 120 px are ignored as browser glitches (a fast real flick is about 20–40 px per event) |
| Frame-rate safety net | Render resolution steps down (to 0.75× at least) after 1.5 s of frames slower than about 52 fps, and back up after 8 s of smooth frames |
| Free-for-all deaths | Destroyed mechs respawn after 5 s at the spawn point farthest from living mechs, fully repaired, same suit |
| Kill credit | The last mech to deal damage gets the kill. A mech that burns itself out with override still credits whoever hit it last; with no attacker it counts a death and no kill |
| Free-for-all ties | Most kills, then fewest deaths; still tied → same rank order by id (no tiebreak round) |
| CPU suits in M2 | Picked at random from the four ladder suits, base loadouts. Weight-matched CPU fill comes with matchmaking in M4 |
| Recruit tuning | Decides once per second on what it saw then; aims at that stale point with up to 1.5° error; spots enemies in line of sight within 650 m; closes to 110 m; 6% chance per decision to flank for 6 s; retreats below 30% health for 8 s, regroups for 8 s; ignores heat, so it overheats and shuts down (numbers in `shared/src/constants/ai.ts`) |
| Who is an enemy in free-for-all | Everyone, CPUs included: CPUs fight each other too |
| Suit choice before the M3 hangar | A start menu offers all four suits for testing; Gull-first applies once the hangar and saves exist |
| Free-for-all pace | About 18 mechs destroyed per minute in a 12-mech headless match; light suits die fast. Tune with playtests |
| Far rendering | Suits beyond 90 m from the camera draw a merged, vertex-colored version (same joints and animation, no textures or per-zone damage tint) |
| Dev-only test switches | `?mode=ffa&suit=gull` skips the menu; `?duration=60` shortens a match in dev builds only |
| Signed save `@context` | Signing adds the W3C Data Integrity context, so a signed save's `@context` is `["https://jetsam.world/ns/v1.jsonld", "https://w3id.org/security/data-integrity/v2"]` rather than the single string in the original example |
| Jetsam JSON-LD context | `packages/jetsam/context/v1.jsonld` maps only terms the platform doc already uses. `payload` and `sealed` are `@json` literals so the whole game payload is covered by the signature |
| How does a game find *its own* `jetsam:GameState` in the Type Index when several games register one? (vocabulary question for the owner) | Steelmerc picks the GameState registration whose `solid:instance` ends in `/steelmerc/state.jsonld`. A `jetsam:game` property on the registration would be cleaner, but that changes the vocabulary, so it's left to the owner |
| Type Index used | The private Type Index, found via the profile's `pim:preferencesFile`; created on first run if missing (fresh Community Solid Server pods have none) |
| Least privilege on the pod | Solid-OIDC with WAC (what Community Solid Server uses) can't limit an app to certain folders: the game acts with the player's full access. Steelmerc only touches the folders listed in the platform doc. Real per-folder grants need Access Grants / ACP; revisit before launch |
| Age brackets written to `jetsam:ageAffirmed` | `"under-13"`, `"13+"` or `"18+"`. `"13+"` or older may play; `"under-13"` is blocked |
| New player's callsign | Derived from the pod name in the WebID (e.g. RAGNAR), editable in the paint bay |
| The 8 starter emblems | anchor, gull, trident, compass, wave, star, gear, lighthouse (original, drawn in code) |
| Callsign filter | Letters, digits, space, hyphen and period, up to 12. Strong stems are blocked anywhere (this blocks the town name "Scunthorpe"); short words only as whole words. Conservative list in `shared/src/save/callsign.ts` |
| Guest play | Players can play without logging in; nothing is saved |
| Dev commendation grant | `+500` per click, dev server only; the production server refuses `dev_grant` |
| Server sessions | In memory only, dropped on logout, after 2 h idle, or on restart. The only file the server writes is the save-counter SQLite (salted hashes → seq) |
| Pod outage while saving | The server keeps the signed save; the client stores it in local storage, shows "Not backed up yet" and retries with backoff (2 s doubling to 60 s). Tested by stopping the pod server mid-session |
| `steelmerc/settings.ttl` (controls, graphics, audio) | Not used yet; settings stay in the client until a later milestone |
| Match results and commendations from play | Not written until M6 (signed match results) |
| Match server port | Colyseus runs on its own port (3003) beside the API (3002), so its HTTP routes never mix with login and saves. Production puts both behind one reverse proxy |
| How a match knows who you are | The API issues a one-use ticket (60 s, memory only) from your session; the match server builds your seat from it. Clients can't choose their suit, upgrades or name in the match |
| Guests online | Guests play online in a starter Gull with default paint and a GUEST-xxxx name; nothing is saved |
| Lobby | 8 s from the first player, or until 12 humans; then CPUs fill the empty seats |
| Late joins and leaves | A late joiner takes a CPU's seat (same team, a living CPU if possible; spectates if none); a leaver's mech is handed to a CPU so the match stays full |
| Friendly fire in team battle | Off: teammates' shots hit but do no damage, and missiles can't lock teammates (`FRIENDLY_FIRE` in constants) |
| Team battle details | Teams balanced by total tonnage; no respawns; three capture points, 40 m radius, 12 s for one mech to take a neutral point (up to 3× faster with more mechs; a held point must be neutralized first; contested points don't move). Time-up tiebreak: more points held, then more mechs alive, else a draw |
| Team marker | Teammates show a blue chevron over the suit, opponents red, plus blue/red radar dots; paint never shows team (game-design.md › Paint) |
| What the client predicts | Only its own movement and jump jets. Weapons, heat, damage and collisions with other mechs come from the server |
| Inputs per tick | One input per player per server tick; with none queued, the server repeats the last held controls. X (zero throttle) is now a tap action, queued so a quick press is never lost between ticks |
| Snapshot encoding | Integer-quantized arrays (positions in decimeters, angles in milliradians), zones only when they change, events as small integer arrays; about 9.8 KB/s per client measured in a 12-mech fight (budget 20 KB/s) |
| Match results when a match ends | Not written yet: signed match results and commendations are M6 |
| HUD on narrow screens | Heat sits between the bottom panels (up to 420 px); jump fuel is in the self panel; under 1120 px the team status line uses a compact form; under 760 px heat moves to the top between radar and target. `scripts/hud-layout.cjs` checks 1600×900 down to 640×480 |
| Map obstacles beyond round rocks | A "block" type in the shared sim: an oriented box with an optional sloped top (ramp) and an optional raised bottom (overhang, e.g. a tunnel roof). Mechs can stand on any block; ramps and their landings use a looser 2.5 m step so a mech walks up them; shots treat ramps as true slopes |
| Wreck Yard and Basalt Ridge layouts | First-pass layouts in `shared/src/constants/maps.ts` (container stacks generated from a fixed seed). Spawns are picked automatically from clear spots; tests check spawns and capture points are clear |
| Capture points on high ground | Allowed on reachable tops (16 m or lower): Basalt Ridge's west mesa point is on the mesa |
| Survival rules | Players are team 0; waves arrive 5 s after start and 10 s after each wave is cleared. Wave n has 2 + (n − 1) enemies (capped by free seats), suits around 25 + 10·(n − 1) t, Recruits for waves 1–3, Veterans 4–6, Aces 7+. Everyone is repaired at each wave start and fallen players return; the game ends when every player is down during a wave. No clock |
| Online survival joins | A late joiner enters the players' team at the start line if a seat is free |
| CPU skill online | Online CPU fill flies at Veteran level. Offline free-for-all lets the player pick Recruit, Veteran or Ace |
| Veteran and Ace tuning | Numbers in `shared/src/constants/ai.ts`. Veteran: 0.5 s decisions, 0.9° aim error, cover when over 80% heat until under 45%, chain-fire, holds fire over 88%, prefers damaged targets. Ace: 0.25 s, 0.5° error, cools from 72% to 35%, also weighs enemies aiming at it, focuses its teammates' targets, twists the better-armored side toward the enemy while weapons cool, uses jump jets when blocked |
| CPU steering | CPUs probe ahead for any rock or block (not ramps) and turn toward the first clear heading; there's no full path-finding, so they can still get hung up in tight container alleys (stuck detection backs them out) |
| **M5 art items (owner decision needed)** | Held. M5 lists "original low-poly mech models and the lighting pass", but the owner asked for environment art later and for the next suit pass to match the concept sheet exactly, which needs authored models. Environment pass 1 (owner request, 2026-11-24) added textures, sky, shadows and set dressing to all three maps; see `art-direction.md` › Environment |
| Suit pass 2 side choices | Coded stand-ins follow the sheet, but weapon sides follow `game-design.md` mounts where they differ (Breakwater rotary on the left arm, Kraken missile box over the left shoulder, Gull rifle on the left arm). Mirror them when authored models arrive if the owner prefers the sheet |
| Gull model look | The converted Gull has smooth, organic panels while the other three suits are coded hard-edged plates, so the line-up mixes two styles until the other suits get models. It has no glowing visor (the source has no separate visor piece) |
| Team-battle capture test | "CPUs go for the points" now checks four seeds instead of one: whether a point is taken before one side is wiped out varies by match, and changing the Gull hit boxes flipped seed 31 |
| **Avatar items for paint schemes (owner decision needed)** | Blocked by CLAUDE.md rule 4: the vocabulary has `jetsam:Avatar` but no way to describe an item on it, so Steelmerc can't share a paint scheme as one without new `jetsam:` terms. Proposal: a class `jetsam:CosmeticItem` (signed by its issuer like achievements) with `jetsam:issuer`, `jetsam:subject`, `jetsam:code`, `schema:name`, `jetsam:itemKind` (here `"paint-scheme"`) and `jetsam:itemData` (`@json`: colors, pattern, emblem); an avatar lists its items with `jetsam:item`. Steelmerc would write one resource per shared scheme to `shared/avatars/` and attach it to the active avatar only if the player asks. Not built until the owner approves these terms or names others |
| Podsta friend graph format | Not defined in the docs. Assumed: `foaf:knows` links on the player's WebID profile (the usual Solid social graph). The game reads it only after the player approves, at each login, and keeps it in memory only. Names come from each friend's public profile (`foaf:name`, else `vcard:fn`) |
| Where the friends approval is kept | In the player's pod: `steelmerc/settings.ttl#it` with the game-specific term `https://steelmerc.jetsam.world/ns#importFriends` (not `jetsam:` vocabulary). The player can stop the import in the Pilot tab |
| Survival "win" for commendations | Clearing 5 waves (`SURVIVAL_WIN_WAVES`) counts as a win, since a Survival match always ends when the players fall |
| Achievement codes | `first-match`, `first-kill`, `first-win`, `held-the-line` (5 Survival waves) in `shared/src/constants/progression.ts`. Stable forever once shipped |
| Achievement storage format | Each achievement is signed as a JSON-LD document (eddsa-rdfc-2022) and stored as Turtle in `shared/achievements/steelmerc.ttl`, with its proof as a separate `sec:` resource; readers rebuild the JSON-LD from the Turtle to verify. Its id is its URL in the pod |
| Local pod server crashes | The Community Solid Server sometimes halts on an uncaught stream error after an internal lock expires (in the server and its RDF stream library, not our code; pinning `readable-stream` didn't help). `pnpm pod` now runs it under `scripts/pod.mjs`, which restarts it; data is on disk, so nothing is lost. Local development only |
| M4 latency check is marginal | "Unacknowledged inputs stay bounded" now samples through the drive. In this container the median is 8–10 with no growth (max 16–21 of a 60 cap), against a limit of 8. Expected steady state is about 9 (3 in flight at 150 ms plus up to 4 queued on the server plus tick timing), so the owner may want the limit at 10 |
| Wrecked ships on the maps (owner request, 2026-11-24) | Three of the four drawn ships are placed, one per map, as solid cover near the middle (see `art-direction.md` › Wrecked ships). The ring ship is unused. They change sightlines and routes through the middle of each map, so they are gameplay as well as art. Owner to confirm which ship goes where, and whether the ring ship should be added (a fourth map or a second wreck) |
| Weapons with no barrel on the authored Corsair, Breakwater and Kraken models | The models sculpt one arm gun and the missile boxes only. Torso autocannons and the scattergun fire from the chest plate, and left-arm weapons from the fist. The Corsair's missile box opens to the sides |
| Hit boxes on the authored models | Measured on the models, then made to meet edge to edge (torso stops where the head starts). The Breakwater's trailing back plate can't be hit. Survival results with an aiming test pilot matched the old boxes |
| Rebuilt features (2026-12-23) | Sound, combat feedback, training, quick matches, daily challenges, pilot levels, parties, pings and touch were built once before and lost with that copy. This is a fresh version, so details may differ |
| Daily progress in the save | An optional `daily` field in Steelmerc's own payload (not `jetsam:` vocabulary); `schemaVersion` stays 1 and older saves still load |
| Party matches and rewards | They pay the same as public ones. A full party of 6 against Veteran CPUs may be an easy way to earn; watch it once there are players |
| Device settings | Volumes, reduced motion and "training finished" sit in the browser's local storage, the party code in session storage. None of it is sent to our servers except the code when joining |
| Online map choice | Fixed: the client never sent the chosen map, so online matches always ran on Tide Flats while drawing the other map |
| Running inside the Jetsam hub (2026-12-23) | The hub serves the client under `/play/steelmerc/` and runs this server on 127.0.0.1 behind its own address, only while the game is added. Matches connect to `/match` on the page's own address, so other machines on a network can join |
| **Saves and signing keys across self-hosted ports (owner decision needed)** | Every self-hosted port makes its own signing key, so a hangar earned on one port fails verification on another, and choosing "fresh start" there replaces it. Options: keep hangars per port (separate save files), share trust between ports that choose each other, or have one official signer. Default for now: per port, stated on the Help page |
| Typed-in WebIDs on a home server | The production server fetches only https addresses with a normal host name and port, plus the pod servers the operator listed, so a visitor can't use it to reach other machines on the network by address |
