# Jetsam home page, v2: design notes

Status: **local design draft. nDessk chose v2 (the floating spaceport) over v1 on Dec 7, 2026.** Nothing has been published, deployed or sent. home-v1 was left untouched.
Made Nov 27, 2026.

nDessk's direction for v2: "Jetsam is ocean-floating debris. It's meant to invoke an island-like mental image. I picture it as a free-floating spaceport."

## Files
- `index.html` + `css/styles.css`: a self-contained, responsive prototype. It has no CDNs, no external URLs and no JavaScript. The hero SVG is inlined so its labels use the bundled fonts and its parts can animate with CSS.
- `assets/hero-spaceport.svg`: the standalone hero art, the same artwork as the inline copy. Other assets carry over from v1: the wordmark, mark, three game illustrations, sealed cartridge, pod icons and noise texture. v1's `hero-portal.svg` was removed from v2 because nothing uses it; it's still in home-v1.
- `fonts/`: unchanged from v1 (see `fonts/README.md`).
- Mockups, all in `mockups/`:
  - `jetsam-home-v2-desktop.png` (1440 × 3792, full page)
  - `jetsam-home-v2-mobile.png` (390 × 6713, full page)
  - `jetsam-home-v2-contact-sheet.png`
  - `jetsam-home-v2-hero-v1-vs-v2.png`
  - `qa-report.json`
- Tools, all in `_tools/`:
  - `build_hero.py` regenerates the spaceport SVG and re-inlines it into index.html. It uses a fixed seed for the stars and debris.
  - `render.py` renders the mockups, contact sheet and QA report.
  - `compare.py` builds the v1-vs-v2 hero comparison.
- Rebuild order: `python3 _tools/build_hero.py && python3 _tools/render.py && python3 _tools/compare.py`

## What changed from v1, and why
| Area | v1 | v2 | Why |
|---|---|---|---|
| Hero visual | Arcade cabinet with a keyhole portal | **A free-floating spaceport island built from salvaged debris** | nDessk's "ocean-floating debris / island / free-floating spaceport" direction |
| Keyhole portal | The hero | **The beacon gate on top of the port's central tower**, still holding the glowing data pod | Keeps the portal and secret-key idea as one element of the port, as briefed |
| Hero layout | Copy 1.05fr / art 0.95fr | Copy 0.9fr / art 1.1fr. The art bleeds toward the right edge and a bay key sits under it | Gives the island room to read as a landmass |
| Mobile hero | Copy first, art below | **Art first** (the hook), cropped to the island's central ~72%, then copy | Keeps the port large and legible at 390 |
| Lede | "Jetsam games write your saves…" | "A free-floating port for player-owned games. Your saves, progress and profile dock in your own Solid pod. You hold the keys." | Port nod; the claims are unchanged |
| Game cards | FILE 01–03 | **Bay 01–03 · File 01–03** docking manifests, colour-keyed (amber, pink, cyan) to the hero pads, with a lit key bar on top | Ties each card to its pad on the island |
| Coming soon | Case files 04–06, sealed | **Uncharted bays 04–06**: Bay 04/05 "Uncharted" with the CLASSIFIED stamps kept, Bay 06 "Open berth" | The same sealed idea in port language |
| Pod section | Briefing | Unchanged (Briefing) | Already worked |
| Footer | "Games where you own the save." | "A free-floating port. Games where you own the save." | A light nod |
| Headline | "Play the game. Keep the save." | **Kept.** | No variant was clearly better |

## How the island and debris idea is expressed
- **The landmass silhouette.** The deck is an irregular plateau outline, not a circle or a ring station. Beneath it hangs a tapering, jagged underside like a floating island's rock root. The underside is built from salvage: hull-plate seams, four cargo containers jutting out at angles, two girder trusses, an upside-down salvaged dish, dangling cables with lamps, and a keel thruster glow at the tip.
- **The horizon line.** An amber light line runs along the deck's front rim, with small cyan running lights below it. This is the "horizon-like underside" edge, echoing v1's amber horizon.
- **The deck.** A grid-lined landing deck (the neon light-grid) is patched with mismatched plates and a few bent plates poking up at the edge. Cabled-together modules (cylinders and tanks), three old satellite dishes, antenna masts with blinking red lights and a salvage crane are scattered across it.
- **The drift field.** A tilted debris ring orbits the island and passes behind it and in front of it. Two small tethered islets (one with a container, one with a dish) are cabled to the main port. Stars and a soft blue halo surround it, and it floats above the page's perspective grid plane, with a cyan reflection pooling on the grid below.
- **The bays.**
  - Pad 01 (amber) is Steelmerc, Pad 02 (pink) is PopBlock and Pad 03 (cyan) is AlleyRunner.
  - Each pad is a glowing ring with a dashed inner ring, approach chevrons and a faint light column. The number tags are big enough to read on mobile.
  - **Bay 04** is a dark sealed pad with a red dashed outline and an X hatch, and links to Coming Soon.
  - An HTML bay key under the art repeats the colour key with links. This keeps it accessible and readable at small sizes.
- **Arrivals.**
  - Three neon light trails curve in from off-frame to their pads. The pink one rises from below the island and passes in front of it, which gives depth.
  - Each trail ends in an original split-wing dart craft. These are not light-cycles and not modelled on any film vehicle.
  - A white flow dash travels slowly along each trail.
- **Dossier layer.** Corner registration ticks, a redacted "DRIFT LOG // POSITION ████" line (hidden on mobile), File numbers, CLASSIFIED stamps and the Briefing are all kept from v1.

## Motion (CSS only; all off under prefers-reduced-motion)
The port bobs gently (9 s) and the islets bob in counter-phase (11 s). The debris ring halves drift sideways (14 s). The trail flow dashes move slowly (3.2 to 4.4 s), the pads pulse softly, and the mast lights and eyebrow dot blink. Card hover lift is unchanged from v1.

## Palette and type
Unchanged from v1, with two tokens added to CSS: **pink #FF5FA2** (the Bay 02 key) and **red #FF6B4A** (sealed and classified, already used for the v1 stamps). Bay keys are amber #FFB347 for 01, pink #FF5FA2 for 02, cyan #7DF9FF for 03, and dashed red for 04.

Type is unchanged: Chakra Petch for display, Inter for body, IBM Plex Mono for labels and Special Elite for stamps, all bundled locally.

**Contrast** (WCAG ratios; all pass AA):
- text on void 17.2:1
- muted on void 9.1:1
- muted on panel 8.2:1
- muted on the hero background 9.0:1
- pink key on panel 6.4:1
- red label on slot 6.9:1
- amber on void 11.3:1
- button text on amber 11.0:1

## IP guardrails
- All art is original SVG, generated by `_tools/build_hero.py` or carried over from v1.
- There are no film stills, logos, lookalike characters or vehicles, no light-cycles, and no OASIS or other film names.
- The banned-names grep for tron, oasis, ready player, marvel, cloak, dagger, disney and spielberg across index.html, the CSS and every SVG found **0 hits**.

## Placeholder content
Everything listed as placeholder in v1 still is:
- The three game illustrations, until real screenshots arrive.
- The wordmark and mark, which are proposals.
- All links (`href="#"`).
- The "Saves to your pod" tag on each card.
- The FILE and genre labels.
- The coming-soon slots.

New in v2:
- **The bay numbering and colour keys** (Bay 01 amber Steelmerc, 02 pink PopBlock, 03 cyan AlleyRunner, 04 sealed) are a design device, not catalogue data.
- **The spaceport is concept art.** The modules, dishes, crane and ships don't represent real features.
- **The "DRIFT LOG // POSITION ████" line** is decorative.
- **The footer line** "Jetsam · design prototype v2" is only in the prototype. The built pages say "Jetsam · made by nDessk".

## Open questions (carried over from v1 exactly as written)
Note: the brief asked to keep "the J1–J5 open-question placeholders exactly as they are in v1". v1 has no items labelled J1–J5. Its NOTES list six numbered open questions, so they are reproduced below verbatim and unrenumbered. If J1–J5 live somewhere else, please point me to them.

### v1 open questions (verbatim)
1. Is there an existing Jetsam logo or brand direction? If so, I'll swap it in unaltered.
2. Are Steelmerc, PopBlock and AlleyRunner open source themselves? The page currently says only "**More** open-source games on the way" and makes no licence claim about the launch titles.
3. Do all three launch games save to the player's pod at launch? Which Solid identity providers should the "Connect your pod" flow offer?
4. Should the hero CTA "Play now" lead to a game picker or straight into a featured game?
5. Should the sixth slot ("Your game here? Talk to us") stay? It invites outside developers. If not, I can make it a third sealed file.
6. Would he like the four Steelmerc suits (Gull, Breakwater, Kraken, Corsair) shown visually? That needs their real designs or screenshots.

### New for v2
- Should the bay colours (amber, pink, cyan) become the permanent per-game colour keys across the site? If real game art has its own dominant colours, the keys should follow it.
- Should the sealed Bay 04 on the island always point to the next announced game, or stay generic?

## QA (Nov 27, 2026)
- **Overflow:** the getBoundingClientRect check found **0 elements** outside the viewport at 1440 and 390.
  - On mobile, the hero SVG is deliberately wider than the screen (140%), cropped inside `.hero__art` (overflow hidden). The check confirms that container stays within the viewport.
  - Inner SVG shapes are excluded from the check; the SVG box itself is checked.
- **Horizontal scroll:** the mobile document scrollWidth is 390 at 390, so there's none. The desktop is 1440 at 1440.
- **External references:** 0. All 7 bundled font faces loaded.
- **Visual iterations after reviewing the PNGs:**
  1. The eyebrow broke into a two-column fragment, and the headline wrapped to four lines in the narrower copy column. I fixed the eyebrow markup and set the headline size to clamp(38px, 4.1vw, 58px).
  2. The trails and ships were too faint to read. I made the trails thicker and brighter with glow and scaled the ships up 1.9×.
  3. The island read a little like a lone station. I added tethered islets, bent deck plates and a stronger drift field.
  4. The port was too small on desktop. I widened the art column and bled it right.
  5. Mobile cropping clipped the Bay 03 tag and the drift-log text. I reduced the crop and hid the log text on mobile.
  6. The Bay 02 pink key and the red sealed labels weren't showing because two CSS colour tokens were missing. I added them.

## Decisions (nDessk, Dec 7, 2026)
- **J6: yes.** The bay colours become each game's permanent colour: Steelmerc amber #FFB347, PopBlock pink #FF5FA2, AlleyRunner cyan #7DF9FF. Use them across cards, badges and future game assets.
- **J7: yes.** Sealed Bay 04 will point to the next game nDessk announces. Until then it keeps linking to Coming Soon; when a game is announced, Bay 04 lights up with that game's colour and links to it.
