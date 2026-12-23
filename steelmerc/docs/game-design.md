# Steelmerc game design

All numbers here are first-pass balance targets. Put them in `packages/shared/src/constants/` so they can be tuned without code changes elsewhere.

## Core loop

Hangar (pick an owned suit, upgrade it, or buy the next suit up) → Paint bay (colors, pattern, callsign) → Matchmaking (CPU mechs fill empty seats) → Battle (live state on the server only) → Debrief (server signs the result and awards commendations) → written to the player's pod → loaded at next login.

New players own one suit, the Gull. See [Progression](#progression).

## Units

- Distance in meters, time in seconds, speed in km/h in the design but m/s in code (divide by 3.6).
- Simulation runs on a fixed timestep of 1/60 s on the client and 1/20 s on the server (see `architecture.md`). All rules must be expressed per second and scaled by `dt`.

## Mechs

| Id | Name | Class | Weight | Top speed | Armor total | Heat sinks | Jump jets | Role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `gull` | Gull | Light | 25 t | 120 km/h | 80 | 10 | Yes | Scout and flanker |
| `corsair` | Corsair | Medium | 45 t | 90 km/h | 160 | 12 | Yes | All-rounder |
| `breakwater` | Breakwater | Heavy | 70 t | 65 km/h | 260 | 14 | No | Brawler and fire support |
| `kraken` | Kraken | Assault | 95 t | 50 km/h | 360 | 16 | No | Front-line anchor |

Movement:

- Throttle from -30% (reverse) to 100% of top speed. Acceleration reaches top speed in 3 s for light, 4 s medium, 5 s heavy, 6 s assault.
- Legs turn at 90°/s (light), 70°/s (medium), 50°/s (heavy), 40°/s (assault).
- Torso twists independently of the legs, up to ±75°, at twice the leg turn rate.
- Jump jets (Gull, Corsair): 3 s of fuel, upward thrust strong enough to clear a 15 m ledge from a standstill, full recharge in 6 s on the ground.

### Base loadouts

Each suit comes with this loadout when acquired. Players can change it with upgrades (see [Progression](#progression)); CPU mechs use base loadouts unless matchmaking says otherwise.

| Mech | Weapons (mount) |
| --- | --- |
| Gull | Pulse laser (left arm), pulse laser (right arm), missile rack (right torso) |
| Corsair | Pulse laser (left arm), pulse laser (right arm), autocannon (right torso), missile rack (left torso) |
| Breakwater | Beam cannon (right arm), autocannon (left arm), autocannon (left torso), missile rack (right torso), missile rack (left torso), scattergun (center torso) |
| Kraken | Beam cannon (left arm), beam cannon (right arm), autocannon (left torso), autocannon (right torso), missile rack (left torso), missile rack (right torso), scattergun (center torso) |

## Progression

Owner decision: every new player starts with a **Gull**. Matches earn **commendations**, which players spend either on upgrading a suit they own (armor and weapons, which add weight) or on buying the next suit up the ladder: Gull → Corsair → Breakwater → Kraken. All numbers here are first-pass targets for `packages/shared/src/constants/`.

Commendations are earned only by playing. They are never sold for real money (see `open-questions.md`, revenue model).

### Earning commendations

Awarded by the server at match end, as part of the signed match result. Clients never report them.

| Event | Commendations |
| --- | --- |
| Finish a match (still connected at the end) | 10 |
| Each kill | 4 |
| Survive to the end | 5 |
| Win (top of a free-for-all, winning team, or a survived Survival wave set) | 10 |

Leaving a match early earns nothing. A typical match earns about 20 to 30.

### Daily challenges and pilot level

Three challenges a day, the same for everyone, worked out from the UTC date (`constants/daily.ts`). Online matches count; finishing one pays 15 to 35 commendations, once. Progress is kept in the signed save as `daily: { day, progress }`. Pilot level and rank come from the service record (20 per match, 30 per win, 5 per kill), so nothing extra is saved. Neither affects combat.

### The suit ladder

| Suit | Price | Requires owning | Base weight | Max tonnage | Hardpoints |
| --- | --- | --- | --- | --- | --- |
| Gull | Free (starter) | — | 25 t | 32 t | 3 |
| Corsair | 400 | Gull | 45 t | 55 t | 4 |
| Breakwater | 900 | Corsair | 70 t | 82 t | 6 |
| Kraken | 1600 | Breakwater | 95 t | 100 t | 7 |

- Suits are bought in order. A bought suit arrives with its base loadout, no added armor, and the default paint scheme.
- Players keep every suit they own, each with its own upgrades and paint. They pick any owned suit in the hangar before a match.

### Upgrades and weight

A suit's weight is its base weight plus everything added to it. It can never exceed the suit's max tonnage; going past that needs the next suit.

**Armor plating**, bought in 1-ton steps:

- Costs 15 commendations per ton.
- Each ton adds 16 armor, spread over the zones by the usual armor shares.
- Internal structure stays at 50% of the suit's *base* armor; plating adds armor only.

**Weapons**: each hardpoint holds one weapon or is empty.

| Weapon | Weight | Price |
| --- | --- | --- |
| Pulse laser | 1 t | 20 |
| Missile rack (with ammo) | 3 t | 40 |
| Scattergun (with ammo) | 3 t | 40 |
| Autocannon (with ammo) | 4 t | 50 |
| Beam cannon | 5 t | 80 |

- Base loadouts count toward the base weight, so swapping a weapon changes weight by the difference (pulse laser → autocannon adds 3 t).
- Any weapon fits any hardpoint. Weapon groups still follow weapon type.
- Bought weapons, and weapons removed from a hardpoint, go to the player's **armory**. Fitting a weapon from the armory to any owned suit is free. Weapons are never sold back.

**Effect of weight**: top speed and acceleration scale by base weight ÷ current weight. Example: a Gull plated and refit up to 32 t has 120 × 25 ⁄ 32 ≈ 94 km/h top speed. Leg turn rate, torso twist and jump jets are unchanged.

Heat sinks are not upgradable in v1.

### Save data

Commendations, owned suits, their loadouts and plating, and the armory all live in the signed Steelmerc save (`steelmerc/state.jsonld` payload), so they are tamper-evident like everything else that affects fairness. Purchases and refits are applied and signed by the server, which checks prices, the ladder order, hardpoints and max tonnage. Proposed payload additions (Steelmerc-specific payload, not `jetsam:` vocabulary):

```json
"payload": {
  "commendations": 135,
  "hangar": {
    "activeMech": "gull",
    "mechs": {
      "gull": {
        "armorPlating": 2,
        "loadout": ["pulse_laser", "autocannon", "missile_rack"],
        "activeScheme": 0,
        "schemes": []
      }
    }
  },
  "armory": { "pulse_laser": 1 }
}
```

`loadout[i]` is the weapon in hardpoint `i` (`null` = empty), in the hardpoint order of the base loadout table. A suit is owned when it has an entry under `hangar.mechs`.

### Matchmaking with mixed weights

New players in Gulls will meet upgraded heavier suits. Until the owner decides otherwise: CPU fill suits are picked to match the average weight of the human players, and team battle balances teams by total tonnage.

## Weapons

| Id | Name | Type | Damage | Heat per shot | Cooldown | Range | Ammo per mount | Delivery |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `pulse_laser` | Pulse laser | Energy | 5 | 6 | 1.0 s | 400 m | None | Hitscan |
| `beam_cannon` | Beam cannon | Energy | 14 | 15 | 3.0 s (after a 1.0 s charge) | 700 m | None | Hitscan after charge |
| `autocannon` | Autocannon | Ballistic | 4 | 1.5 | 0.5 s | 450 m | 120 shells | Projectile, 600 m/s |
| `missile_rack` | Missile rack | Missile | 6 × 2 | 5 | 4.0 s | 800 m | 72 missiles | Homing projectile, 180 m/s; needs a 1.5 s lock |
| `scattergun` | Scattergun | Ballistic | 8 × 1.5 | 2 | 1.5 s | 150 m | 40 shots | 8 pellets in a cone |

- Missiles without a lock fly straight. With a lock, they turn at up to 60°/s toward the target, so a fast mech can outrun them by turning.
- Weapons on a destroyed zone stop working.

## Heat

- Heat capacity = 50 + 2 × heat sinks. Dissipation = 0.25 × heat sinks per second.
- Standing in water (Tide Flats) multiplies dissipation by 1.5.
- Above 70% of capacity: top speed −25%, and aim sway grows with heat.
- At 100%: the mech shuts down for 5 s (can't move or fire, heat still dissipates).
- **Override:** if the player holds the override key when reaching 100%, there's no shutdown, but center-torso structure takes 2 damage per second while heat is above 100%. Heat is capped at 130%.

## Damage

Each mech has eight zones. A zone's armor is a share of the mech's armor total. Its internal structure is 50% of its armor.

| Zone | Share of armor |
| --- | --- |
| Head | 6% |
| Center torso | 22% |
| Left torso, right torso | 14% each |
| Left arm, right arm | 10% each |
| Left leg, right leg | 12% each |

- Damage hits armor first, then structure.
- A zone with 0 structure is destroyed. Its weapons stop working.
- Losing a side torso also destroys the arm on that side.
- Losing a leg cuts top speed by 50%. Losing both: the mech can only turn its torso.
- Losing the head or center torso destroys the mech.
- Hit location comes from the hit point on the mech's collision shapes, one per zone.

## Controls (keyboard and mouse)

| Input | Action |
| --- | --- |
| W / S | Throttle up / down |
| A / D | Turn legs |
| Mouse | Torso twist and aim |
| Left click, right click, middle click | Fire weapon groups 1, 2, 3 |
| 1, 2, 3 | Toggle chain-fire for groups 1, 2, 3 |
| Space | Jump jets |
| O (hold) | Heat override |
| X | Zero throttle |
| Tab | Scoreboard |
| F | Ping the spot or enemy you're aiming at (teammates or party) |
| V | Toggle first-person / third-person camera |

Weapon groups default to: group 1 = all energy weapons, group 2 = all ballistic weapons, group 3 = all missiles. Chain-fire fires one weapon per click in turn instead of all together.

## Controls (touch)

Phones and tablets, held sideways. Left stick: up and down set the throttle, sideways steers, letting go stops. Drag anywhere on the right to aim. Buttons fire groups 1, 2 and 3 (they show ammo and light up when ready), jump, heat override, ping, view and score. A thumb holding a fire button can slide to aim. `?touch=1` turns it on anywhere for testing.

## Cockpit HUD

Radar (300 m radius, shows team colors), heat gauge with the 70% and 100% marks, own damage diagram by zone, target readout (name, distance, damage diagram), throttle bar, weapon list with cooldown and ammo, and jump jet fuel.

### Combat feedback

A marker on the reticle for a hit (white), a broken part (gold) and a kill (red), with a line naming it; an arc toward whoever hit you, a red edge and camera shake (off with reduced motion).

### Sound

Everything is synthesized in the browser (`client/src/audio/audio.ts`), with no audio files: weapons, impacts, footsteps by weight, reactor hum, jets, heat, lock and shutdown tones, and a score that builds with the fighting. World sounds are panned and fade with distance. Volume settings stay in the browser.

## Paint

- Three color slots: primary, secondary, accent (any hex color), plus preset palettes.
- Patterns: `solid`, `split`, `stripes`, `camo`.
- Callsign: up to 12 characters, painted on the torso. Filter for offensive words.
- Emblem: one from a starter set of 8 original emblems.
- Up to 5 saved schemes per mech.
- In battle, team membership shows as an outline and a radar marker, never by paint.

## Modes

| Mode | Teams | Win condition |
| --- | --- | --- |
| Free-for-all | Everyone for themselves | Most kills when the 10-minute timer ends |
| Team battle | Two teams of up to 6 | Destroy the other team, or hold more of the 3 objectives when the 12-minute timer ends |
| Survival | All players on one team | Survive waves of CPU mechs; each wave is larger and harder |

Matches have up to 12 mechs. Real players take seats first; CPU mechs fill the rest.

### Quick match, training and parties

- **Play** starts a 3-minute offline free-for-all against 5 CPUs.
- **Training** runs on the target range: walk, turn, aim, fire, lock missiles, jump, destroy a suit. Each step ends when you do it, and only covers what the suit has.
- **Parties:** friends who share a 5-character code, a mode and a map land in one online match. In team battle the party shares a side against CPUs, with no public players. Codes exist only in server memory for the match. Pings reach your own side only.

## Maps (each 1 km × 1 km)

| Id | Name | Terrain | What it rewards |
| --- | --- | --- | --- |
| `tide_flats` | Tide Flats | Open sand with shallow water that boosts heat dissipation | Long-range fire and heat management |
| `wreck_yard` | Wreck Yard | Stranded ships and cargo stacks | Close-range ambushes and flanking |
| `basalt_ridge` | Basalt Ridge | Cliffs, tunnels and high ground | Jump jets and controlling sightlines |

## CPU opponents

CPU mechs follow exactly the same rules as players: same heat, damage, aim sway and controls. They're weaker through decisions, never through cheating.

| Difficulty | Behavior |
| --- | --- |
| Recruit | Walks straight at targets, reacts slowly (1.0 s), often overheats |
| Veteran | Uses cover, chain-fires to manage heat, focuses damaged targets, reacts in 0.5 s |
| Ace | Flanks, twists to spread incoming damage, retreats to cool down, coordinates with CPU teammates, reacts in 0.25 s |

Each CPU runs a state machine: `patrol → engage → flank → retreat → regroup`. Target choice weighs distance, the target's damage and the threat it poses. CPU mechs get callsigns and paint, and the scoreboard always labels them as CPU.

## Look

Low-poly, flat-shaded 3D that recalls 1989-era polygon games, with a modern lighting pass. Original mech silhouettes only. Target 60 fps on a mid-range laptop in a current browser.
