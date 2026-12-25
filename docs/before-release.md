# Before a public release

- **Installers.** The README links to the latest release. To make one, raise `version` in `launcher/package.json`, then on GitHub open Actions, choose Launcher and press **Run workflow**. It builds and tests the installers and puts them in a draft release. Publishing the draft makes the link work, tells everyone on an older version, and publishes the hub's image. Read the draft's notes first: "What's new" opens them.
- **Signing.** Windows and Mac warn about the installers until they're signed. See [`launcher/README.md`](../launcher/README.md).
- **Domain.** `jetsam.world` isn't registered. It's in the shared data vocabulary, so pick it for good before players have saves.
- **Terms and contact pages** are empty.
- **Signed saves belong to the port that signed them.** Each port makes its own signing keys, so a Steelmerc hangar, a PopBlock best or an AlleyRunner outfit earned on one port is rejected by another.
- **The image, once.** GitHub keeps a new image private. After the first release that has one, open the package's settings and change its visibility to public. `THIRD-PARTY-LICENSES.txt` inside it has the npm packages' licenses.
- Open design questions are in [`design/NOTES.md`](../design/NOTES.md), and each game's are in its `docs/open-questions.md`.
