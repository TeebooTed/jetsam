# Work on Jetsam

Needs Node 22.13 or newer and pnpm (`corepack enable`).

```bash
npm ci
npm run build    # pages, scripts, SDK, and the games that ship with Jetsam
npm start        # http://localhost:8080
npm test
npm run check    # home page copy, links and tokens
```

Run `npm run build:pages` after changing page text, and commit the HTML it writes.

| Path | What it is |
| --- | --- |
| `server/` | The hub: serving, adding and removing games, GitHub downloads, running the games' servers |
| `src/sdk/` | `jetsam.js` is what games import. The rest is the hub's side: saves, merging, pods |
| `src/pages/` | Scripts and text for the hub's pages |
| `src/catalog/` | Manifests of games that ship with Jetsam |
| `steelmerc/`, `popblock/`, `alleyrunner/` | The games' source. Each is its own pnpm workspace with its own docs |
| `launcher/` | The desktop app for Windows, Mac and Linux, with its installers. See [its README](launcher/README.md) |
| `src/prototype/index.html` | The approved home page design. `scripts/build.mjs` turns it into `index.html` |
| `data/games.json` | The home page's bays. Bay 04 stays sealed until the next game is announced |
| `data/site.json` | Site name and origin for meta tags. The hub swaps in its own address |
| `design/NOTES.md` | Design notes and decisions |
| `js/`, `sdk/`, `catalog/` | Built, not committed |

On a running hub, the home page's games section and bay key show the games added to that port instead of the prototype's three cards.

What still has to happen before a public release is in [`docs/before-release.md`](docs/before-release.md).
