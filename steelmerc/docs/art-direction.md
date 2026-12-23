# Art direction: mech suits

Reference: the owner's concept sheet (Gull, Corsair, Breakwater, Kraken on a dark backdrop). Save it as
`docs/art/mech-concepts.png` (not in the repo yet: it was shared in chat).

## Owner instruction for the next suit upgrade

**The next time the suits are upgraded, they must look exactly like the concept sheet**, not just
"in its style". Matching it closely will likely need authored models (e.g. glTF from a modeling
tool) rather than the current procedural primitives in `packages/client/src/render/suits/`.
Before that pass, resolve the loadout mismatch in `open-questions.md`: the sheet's weapons differ
from `game-design.md`, and an exact match would show the sheet's weapons.

What the sheet shows, per suit:

| Suit | Silhouette and pose | Paint and markings | Visible weapons and details |
| --- | --- | --- | --- |
| Gull | Very slim, crouched, forward-leaning stance; long thin limbs; reverse-swept back fins | Dark gunmetal frame, white/light-grey plates, yellow trim | Long rifle-like gun on its right arm; domed helmet with blue visor slit; clawed feet |
| Corsair | Upright, athletic; broad shoulders; arms hang close to the body | Light grey-white and blue plates, orange stripe accents, "07" on the right shoulder | Long heavy gun on its right arm, fist on the left; box missile pod on the left shoulder; domed blue helmet with blue visor, antenna; blue joint lights |
| Breakwater | Heavy, wide stance; very large rounded shoulders; small helmet set low | Olive-green and grey armor, orange hazard trim and wear, "03" on the chest/left shoulder | Rotary multi-barrel cannon on its right arm, fist on the left; twin shoulder-mounted boxes; green domed helmet with blue visor |
| Kraken | Hulking, hunched; massive layered shoulders; head sunk between them | Dark gunmetal with red stripes and red-painted plates, "01" on the left shoulder | Huge cannon on its right arm, fist on the left; tall missile box with red warheads over the right shoulder; blue glows on the weapon and joints |

All four: heavy edge wear, scratched paint, rivets and panel lines, beveled octagonal armor plates,
exposed pistons and round joint discs, emissive blue visor and joint lights. Silhouettes must stay
original (CLAUDE.md rule 5).

## Current state (suit pass 2, coded stand-ins)

The suits are still procedural (`packages/client/src/render/suits/`), rebuilt to follow the sheet
as closely as primitives allow until authored glTF models arrive (see below):

- **All four:** round glowing discs at knees and ankles, sheet colors, numbers where the sheet
  puts them, muzzle markers (`muzzle_N`) at each barrel tip.
- **Gull:** crouched, forward-leaning rest pose; clawed feet; two tall back fins; dark striped dome
  with blue visor; long rifle on the left arm, hand with a compact laser on the right.
- **Corsair:** blue dome with visor and antenna; big boxy rifle on the right arm, fist on the
  left; "07" on the right pauldron; missile pod on the left shoulder.
- **Breakwater:** huge rounded shoulders; small dome sunk between them; twin racks standing on
  the shoulders; rotary cannon arm; "03" on the chest.
- **Kraken:** low head with a red stripe inside a high collar; layered red-trimmed shoulders;
  huge banded cannon on the right arm, fist with an emitter on the left; tall red-tipped missile
  box over the left shoulder; "01" on the left chest.

Weapons still follow `game-design.md` (the loadout question in `open-questions.md` is open), so
where the sheet and the doc differ, the doc wins: e.g. the Breakwater's rotary is on its left arm
(the doc's autocannon arm) and the beam cannon on its right. Hit boxes, eye and muzzles in
`shared/src/constants/mechs.ts` were re-measured on these models (`/suits.html?only=<id>` shows
one suit).

## Delivering suit models (glTF)

Received 2026-11-20 and not used: four GLBs (`GULL_Light.glb`, `CORSAIR_Medium.glb`, `BREAKWATER_Heavy.glb`, `KRAKEN_Assault.glb`). Each is a single 200-triangle mesh of seven boxes and one cylinder in one flat vertex color, with no materials, textures, separate parts or names. They match the concept sheet only in rough proportion and color, and carry less detail than the current coded suits (about 20,000 triangles each).

Also received 2026-11-20 and not used: `SteelMerc.glb`, an AI-generated (Tripo) model of five suits
standing in a row, fused into one 107,000-triangle mesh with one baked texture set. It can't be
animated (no separate legs, torso or arms), has no hit-box zones, no paint slots and no weapon tip
points, and its surfaces are soft and melted with smeared texture. Usable only as reference.

**In use: the Gull model** (`packages/client/public/suits/gull.glb`), converted from the owner's
`SteelMerc-Gull.glb` (AI-generated, split into 15 parts, untextured, 464,000 triangles) with
`scripts/convert-suit-model.mjs` and `scripts/suit-models/gull.json`. The converter turns it to
face −z and scales it to meters, simplifies it to ~30,000 triangles, straightens its mid-stride legs
into a matching crouch, swings the right arm forward, splits the shins at the ankles, builds the
joint nodes, adds eye/muzzle/decal markers, and colors it: dark frame in recessed areas (from a
voxel occlusion pass), white plates, yellow shoulder pads, dark helmet and feet. The Gull's hit
boxes, eye and muzzles in `shared/src/constants/mechs.ts` were re-measured on the model; the coded
Gull remains as a fallback but no longer matches those boxes exactly. A new part-split model for
another suit can go through the same converter with its own config.

**In use: the Corsair, Breakwater and Kraken models** (2026-12-23), split from the owner's
`SteelMerc-{Corsair,Breakwater,Kraken}.glb` (AI-generated, ~30,000 triangles each, untextured, one
fused surface) by `scripts/suit-split/split.py`; the sources aren't in this repository (put them in `scripts/suit-split/source/`
as `corsair.glb` and so on), and where each part, joint, tone and marker is in `scripts/suit-split/suits.py`. The splitter labels
every triangle with a part using a minimum cut that prefers the creases between armor plates (the
old height-and-width `cut` in `scripts/suit-models/*.json` left slivers and gaps and is no longer
used for these three). It then closes the cuts, puts dark joint pieces inside, turns the mid-stride
legs into matching stances, points the gun arm forward, colors parts by paint tone with dark
recesses and baked crease shading, adds a visor strip, and writes a far version (`_lod1`).
Rebuild with `python3 scripts/suit-split/split.py corsair` (needs `pip install numpy scipy trimesh
fast_simplification rtree`); it prints the eye, muzzles and boxes for `shared/src/constants/mechs.ts`.
Two extra moving nodes are optional: `kneecap_L/R` (children of the hips, follow half the knee) and
`pauldron_L/R` (children of the arms, follow part of the aim). The coded suits remain as fallbacks.

What a model needs so it can replace a coded suit:

- **Format:** one `.glb` per suit, glTF 2.0, meters, +Y up, facing −Z, feet on y = 0. Height roughly matching the class (Gull ~7 m, Corsair ~9.5 m, Breakwater ~10.5 m, Kraken ~12 m), or say the scale.
- **Separate, named parts that move:** `legs` (hips and below, turn with the legs), `torso` (turns with torso twist), `hip_L`, `hip_R`, `knee_L`, `knee_R`, `ankle_L`, `ankle_R` (walk cycle), `arm_L`, `arm_R` (pitch with aim and disappear when destroyed). A rigged skeleton with these bone names also works.
- **Damage zones:** each mesh tagged with its zone (`head`, `center_torso`, `left_torso`, `right_torso`, `left_arm`, `right_arm`, `left_leg`, `right_leg`) by name prefix or `extras.zone`, so hits flash and destroyed zones go dark.
- **Paintable materials:** at least three materials named `primary`, `secondary` and `accent` (the paint bay recolors them), plus `metal`, `dark` and an emissive `glow` for visor and joint lights. PBR textures (base color as a grayscale wear mask, normal, roughness/metal) are welcome.
- **Markers:** empty nodes for each weapon muzzle (`muzzle_0`…, in the base loadout order of `game-design.md`), the cockpit eye (`eye`), and decal spots (`decal_number`, `decal_callsign`, `decal_emblem`).
- **Budget:** up to about 30,000 triangles per suit (12 can be on screen), plus an optional low-detail version (`_lod1`) of about 3,000.
- **Originality:** silhouettes must stay original (CLAUDE.md rule 5).

# Art direction: environment

## Environment pass 1 (2026-11-24)

The owner asked for better environment graphics with texture and variety. Everything is
render-only in `packages/client/src/render/` (`scene.ts` and `env/`); the maps in
`shared/src/constants/maps.ts` and every collider are unchanged. No image files are shipped:
textures are drawn on canvases at load from tileable noise (`env/textures.ts`).

- **Sky:** a gradient dome with a sun glow and drifting clouds, per-map colors and cloud cover,
  and a distant skyline past the map edge in two layers (low dunes on Tide Flats, a port
  skyline on Wreck Yard, jagged peaks on Basalt Ridge). Fog matches the horizon.
- **Ground:** a textured surface per map (rippled sand with shell bits; gravel with rust,
  oil and cracks; volcanic ash with loose stones), sampled at three scales so it doesn't
  visibly repeat, with large tint patches and darker wet ground around water.
- **Water:** moving ripple normals, deeper color in the middle, a broken foam line at the shore.
- **Rocks:** irregular weathered columns that still fill their cylinder colliders, textured
  with strata and cracks; on Tide Flats a dark wet band and weed at the base.
- **Structures:** each block style has its own skin at real-world scale: rusted, riveted hull
  plating; superstructures with windows; corrugated containers with rust runs, each stacked
  box its own color; painted, chipped crane steel; basalt columns with ash on top; concrete
  ramps and walls. All are darker with grime near the ground.
- **Set dressing** (`env/scatter.ts`): instanced, below knee height, no colliders, kept out of
  water, rocks and blocks. Tide Flats: pebbles, boulders by the rocks, driftwood, shore weed,
  damp patches. Wreck Yard: barrels (standing and fallen), tire stacks, scrap plates, pipes,
  rubble, oil and rust stains. Basalt Ridge: rubble at the cliff feet, loose stones, dry scrub,
  ash and scorch patches.
- **Lighting:** per-map sun color and direction with real-time shadows from every suit, rock,
  structure and the larger props, in a 260 m box that follows the camera. The adaptive quality
  step turns shadows off if a machine is still slow at the lowest resolution; `?noshadows`
  turns them off for testing.

Cost, measured headless: about 140 to 600 draw calls and 250k to 350k triangles depending on
the map (Wreck Yard is highest: one draw per container box), plus the shadow pass. The 60 fps
check on a real laptop is still open (milestones.md › M1).

## Wrecked ships (2026-11-24)

The owner asked for a wrecked ship near the middle of each map and supplied a sheet of four ship
drawings (dark panelled gunmetal hulls with glowing engines and light strips: a long stepped
wedge, a saucer with a glass dome, a swept-wing arrowhead with an orange engine, and a ring
ship). Save the sheet as `docs/art/ship-concepts.png` (shared in chat, not in the repo yet).
Three are used, one per map; the ring ship is unused for now.

| Map | Ship | How it lies |
| --- | --- | --- |
| Tide Flats | Wedge battleship, 280 m | Beached west of the middle, broken in two; the nose section drops and swings at the break, its ram runs into the pool. Stern engines: two dim, one dead. |
| Wreck Yard | Saucer, 144 m | Crash-landed north-west of the middle, between the container yard, the western hull and the crane row, tilted with one edge plowed into the ground, a furrow behind it, a torn gash in the deck and a cracked dome. Broken cyan light bands. |
| Basalt Ridge | Arrowhead, ~120 m | Nose-first into the ridge's north face, west of the tunnel, tail up; its left wing torn off and lying beside it; rubble heaped around the nose. Orange engine still glowing. |

All three smoke from their damage, flicker, scatter hull shards and leave scorch marks. The
models are procedural (`packages/client/src/render/env/wrecks.ts`), built in the wreck's frame
so they line up with the colliders.

Sizes were doubled at the owner's request (2026-11-24): `WRECK_SCALE = 2` in
`shared/src/constants/maps.ts` scales the colliders and the client scales the models to match.
The bigger saucer and arrowhead were moved so they still clear the player spawn, the Dry dock
point and the target-range dummies.

**They are solid cover.** Each wreck adds a few box colliders to the map (`style: "wreck"` blocks
built from `WRECK_PARTS` in `shared/src/constants/maps.ts`): shots and mechs stop at them and
mechs can jump onto them, like the other blocks. Spawns, range targets and capture points stay
at least 25 m clear (tested in `maps.test.ts`), and on Basalt Ridge any random rock under the
wreck is cleared.
