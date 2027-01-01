# Art references (owner's drawings)

The owner's drawings, 2026-11-27: `runner-reference.webp` and `mugger-reference.jpg`. The third,
`thug-reference.jpg`, isn't in this repository because it shows real sneaker brands' logos; the
owner has it. All models are built in code, low-poly and stylized.

## The look (graphics pass, 2026-11-29)

Everything is drawn like the drawings: cel shading in three light steps and a bold dark outline
(`packages/client/src/toon.ts`). People have big cartoon heads with whites to their eyes, irises
with a highlight, thick brows and a mouth that shows their mood (the runner's grin, the thug's
cool half-lidded look, the mugger's angry glare through the balaclava). The alley, the obstacles
and the platforms use the same style, so everything you can hit has an outline.

To look at the models: with `pnpm dev` running, open `http://localhost:5185/lineup.html`
(`?view=front|three|side|back`, `?pose=stand|run|walk|jump|slide|strike`, `?zoom=1` for heads,
`?outfit=…&style=…` for shop items, `?props=1` for obstacles and platforms), or take screenshots
with `node scripts/lineup.cjs outDir name "view=front&zoom=1"`.
Add `who=0` to `who=4` to see one person up close (runner, other runner, two thugs, mugger).

## Runner "Cap & cargos" (`runner-reference.webp`)

A teenage runner: short spiky black hair, a black cap worn backwards with the strap showing, a
white ribbed tank top, wide navy cargo pants with side pockets and a silver wallet chain, chunky
white low sneakers. Relaxed, friendly smile.

## Thug (`thug-reference.jpg`), also the runner "Chain & joggers"

Shirtless with an athletic build, a short textured fade and goatee, a gold link chain, a small
neck mark, dark grey joggers with a drawstring, cuffed at the ankle, and high-top sneakers in
white, black and red. The drawing's sneakers carry a real brand's logos; the model keeps the
colourway with no marks (CLAUDE.md rule 5).

The owner's decision (2026-11-27): this drawing is the **thug**. Built in step 2 as drawn (athletic
build, fade and goatee, gold chain, dark joggers, high-tops, face showing), with each thug's skin
tone picked at random from a wide range, light to dark: people of every skin colour can be
criminals, and the outfit, not the skin, marks the gang (the plan's rule in Keeping it original
and fair). The same look is also kept as a second playable runner.

## Mugger (`mugger-reference.jpg`)

A masked figure in all black: a knitted balaclava showing only scowling eyes and a mouth, a black
hoodie with drawstrings and a front pocket, black gloves, black cargo pants with a side pocket,
black sneakers with white soles. Points accusingly mid-stride. Costume only; fits the plan's rule
as drawn. Built in step 2.

## Giant sewer rat

A big, round sewer rat with dark grey-brown shaggy fur that bristles into a spiky ridge along the
back, large pink ears, yellow eyes under a heavy brow, a shiny black nose, long whiskers and a
sly grin. Pink clawed feet and a long, ringed pink tail. Sits hunched and watchful. (Described
here; the image didn't come through as a file. Drop it in as `rat-reference.jpg` to keep it.)
