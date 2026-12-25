# Jetsam launcher

The Jetsam app for Windows, Mac and Linux. Players double-click one installer, choose their games
on the first screen, and play from a library. It works with no internet and no account.

| System | File |
| --- | --- |
| Windows 10 or later | `Jetsam-Windows-Setup.exe` (installs for the current user, no admin needed) |
| Mac, Apple or Intel chip | `Jetsam-Mac.dmg` (open it, drag Jetsam to Applications) |
| Debian, Ubuntu, Mint | `Jetsam-Linux.deb` |
| Other Linux | `Jetsam-Linux.AppImage` (mark it as executable first) |

## How it works

- All the games ship inside the installer (`games/`), so "adding" one just switches it on.
- Each game runs in its own window with its own storage. It can't reach the launcher, the computer,
  another game, or the internet.
- The list of added games is one file, `library.json`, in the app's data folder. It is never sent anywhere.
- Uninstalling keeps saved progress. Removing a game asks whether to delete its progress.

Not included: online matches, leaderboards, and Solid login or pod saves. Those need the game
servers to be running somewhere. When they are, `serve()` in `main.mjs` is the place that answers
`/api`, `/auth`, `/lb` and `/ws`, and that keeps games off the network.

## Work on it

```bash
npm ci
npm start        # run the app
npm test         # drive it like a player (Linux without a screen: xvfb-run -a npm test)
npm run dist     # build this system's installers into release/
```

Update a game to its repository's current commit, then raise `version` in `package.json`:

```bash
npm run add-game -- popblock ../popblock
```

A new game needs a line in `games/catalog.json` and `assets/art-<id>.svg` first.

GitHub builds all three systems on every push that touches this folder (`.github/workflows/launcher.yml`),
installs each result and runs the test on the installed copy. Download the installers from the run's page.

## Before giving it to the public

The installers aren't signed, so systems warn about them:

- **Windows:** "Windows protected your PC" → More info → Run anyway. Fixed by a code-signing certificate.
- **Mac:** blocked at first. System Settings → Privacy & Security → Open Anyway. Fixed by an Apple
  Developer account (signing and notarizing).

## Updates

Once a day, unless the player switches it off, the app asks GitHub for the newest release's version
number. That is the only thing it uses the internet for. When there is one, a notice appears:

- **Windows and the AppImage** update in one click. The download is checked against the SHA-512 in the
  release's `latest.yml` or `latest-linux.yml`, so every release needs those files.
- **Mac and .deb** open the release page. A Mac only lets signed apps replace themselves, and a .deb
  needs the computer's password.

Until the app is signed, anyone who can publish a release here can update everyone's copy. Keep
two-factor sign-in on for the GitHub account.

`npm run test-update` updates a real copy to a newer build; the workflow shows how.
