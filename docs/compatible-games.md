# Jetsam-compatible games

**Status: accepted by nDessk on Dec 23, 2026.** The hub implements it as written, so a change here means a change in `server/` and `src/sdk/`.

A game is Jetsam-compatible when a port's owner can paste its GitHub link and players can start playing, without trusting the author with anything but the game itself.

## What a game must have

1. **A public GitHub repository** with a `jetsam.json` at its top level.
2. **Ready-to-play web files.** A port never runs build steps, install scripts or server code. A game that needs a build attaches the result to its latest release as `jetsam-game.zip`, with `jetsam.json` at the top of the ZIP.
3. **Every file it uses.** Games have no network access, so nothing can come from a CDN.
4. **Saves through the SDK**, if it saves at all (`/sdk/jetsam.js`).

[`examples/starter`](../examples/starter) is a complete, small one to copy.

## jetsam.json

| Field | Required | Meaning |
| --- | --- | --- |
| `jetsam` | Yes | Version of this definition: `1` |
| `id` | Yes | 2 to 32 lowercase letters, digits or hyphens. It names the save folder, so never change it |
| `name` | Yes | Up to 40 characters |
| `version` | Yes | Such as `"1.0.0"` |
| `summary` | Yes | Up to 200 characters |
| `entry` | | The page to open. Default `index.html` |
| `root` | | Folder in the repository that holds the ready-to-play files. Default: the top |
| `art` | | SVG, PNG, JPEG or WebP, shown at 600 × 340 |
| `color`, `genre`, `features`, `license` | | Shown on the game's card or when adding it |
| `save.merge` | | How two copies of a save come together. `"best"` (default): higher numbers, combined lists, otherwise the newer value. `"latest"`: the newer copy wins |
| `save.stats` | | Up to four `{ "key", "label" }` pairs from the save to show on the pod page |

`entry` and `art` are relative to `root`.

## What a game can and can't reach

| | |
| --- | --- |
| Draw, play sound, use keyboard, mouse, touch, gamepad, fullscreen and pointer lock | Yes |
| Read and write its own save, up to 256 KB | Yes, through the hub |
| The player's pod sign-in, WebID or name | No |
| Other games' saves | No |
| The port's controls, cookies or browser storage | No |
| Load files or send requests to the internet or the home network | No, with the exception below |
| Run anything on the port's server | No |
| Open windows or leave its frame | No |

This holds because each game runs in a sandboxed frame with an origin of its own, and the port sends a content security policy with every game file that repeats the sandbox. The hub page around the frame owns the save and the pod connection.

**Known exception:** browsers have no dependable way to switch off WebRTC, which could let a hostile game send out what it knows. That is its own save and what the player does in it. It can also use up the computer's processor while it's open. This is why adding a game shows its source and asks first.

## Adding, updating and removing

- The port downloads only from GitHub's own hosts, checks sizes, paths and the manifest, and shows the owner the result before adding anything.
- A game stays at the version that was added. Once a day the port asks GitHub whether there is something newer and tells the owner. "Check for update" downloads again and asks again.
- A game can't take the id of one that ships with Jetsam, or of another game already on the port.
- Removing a game deletes its files from the port, never anyone's save.

## Where saves go

`games/<id>/save.json` in the player's pod, as plain JSON:

```json
{ "game": "tide-pool", "version": 1, "savedAt": "2026-12-23T00:00:00.000Z", "data": { "best": 12 } }
```

These saves are **not signed**, so a player can edit their own. They are therefore not `jetsam:GameState` records, which must be signed, and the hub doesn't register them in the pod's Type Index. If the pod already lists a Jetsam game there, the hub uses the same games folder.

## Questions this leaves open

1. **Server-backed games.** Ranked runs, shared leaderboards and online play need trusted server code. Only games that ship with Jetsam can have that today, as Steelmerc, PopBlock and AlleyRunner do.
2. **Signed progress for added games**, such as achievements other games can trust.
3. **Private repositories and other hosts** such as GitLab or a home Gitea.
