# Authored suit models

Drop `gull.glb`, `corsair.glb`, `breakwater.glb` or `kraken.glb` here and list the ids in
`manifest.json` (e.g. `["corsair"]`). The game then uses the model instead of the coded suit.
Models must follow `docs/art-direction.md` › Delivering suit models; one that doesn't is skipped
with the reasons in the browser console, and the coded suit is used.

`node scripts/export-suit-glb.cjs corsair corsair-example.glb` (with `pnpm dev` running) exports a
coded suit in this format, as a reference for artists.

`gull.glb` is built by `scripts/convert-suit-model.mjs` from the owner's source model; re-run it rather than editing the file.

`corsair.glb`, `breakwater.glb` and `kraken.glb` are built by `scripts/suit-split/split.py` (see `docs/art-direction.md`).
