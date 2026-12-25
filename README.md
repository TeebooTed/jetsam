<h1 align="center"><img src="docs/media/banner.webp" width="100%" alt="Jetsam. Play the game. Keep the save. Games you host at home, with your saves in your own Solid pod."></h1>

<p align="center">
  <a href="https://github.com/TeebooTed/jetsam/actions/workflows/ci.yml"><img src="https://github.com/TeebooTed/jetsam/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache_2.0-3FA9FF" alt="License: Apache 2.0"></a>
  <a href="docs/self-hosting.md"><img src="https://img.shields.io/badge/self--hosted-Docker-FFB347" alt="Self-hosted with Docker"></a>
  <a href="docs/your-own-pod.md"><img src="https://img.shields.io/badge/saves-Solid_pod-FF5FA2" alt="Saves in a Solid pod"></a>
</p>

<p align="center">
  <b><a href="#play-in-two-minutes">Play in two minutes</a></b> ·
  <a href="#keep-your-saves-in-a-pod">Your saves</a> ·
  <a href="docs/self-hosting.md">Run it at home</a> ·
  <a href="docs/compatible-games.md">Make a game</a> ·
  <a href="https://github.com/TeebooTed/jetsam/discussions">Discussions</a>
</p>

Three open-source games you host yourself. Your progress is kept in your own [Solid](https://solidproject.org) pod: a personal data store that you control, at home or with a provider you choose.

## The games

### Steelmerc

Mech combat, alone, online or in a party with friends. Manage your heat, pick your shots, and aim for the parts that matter. New pilots get a two-minute training course.

<img src="docs/media/steelmerc.webp" width="100%" alt="A blue and white mech walks, breaks into a run and leaps on its jump jets past other mechs and a crashed ship">

<img src="docs/media/mechs.webp" width="100%" alt="The four mechs: Gull, light, 25 tons; Corsair, medium, 45 tons; Breakwater, heavy, 70 tons; Kraken, assault, 95 tons">

<details>
<summary><b>See the view from the cockpit</b></summary>
<br>
<img src="docs/media/steelmerc-cockpit.webp" width="100%" alt="The cockpit view: radar, target, heat and weapon displays around a fight with two other mechs">
</details>

<table>
<tr>
<td width="50%" valign="top">
<h3>PopBlock</h3>
Drop blocks, clear lines and chain combos, with a daily and a weekly race and ten looks for the blocks.
</td>
<td width="50%" valign="top">
<h3>AlleyRunner</h3>
Run, jump, slide and strike through the back alleys at night, with a new daily track for everyone.
</td>
</tr>
<tr>
<td align="center"><img src="docs/media/popblock.webp" width="100%" alt="PopBlock: rows of blocks burst as the combo climbs to five times"></td>
<td align="center"><img src="docs/media/alleyrunner.webp" width="100%" alt="AlleyRunner: a runner sprints over trash cans, slides under a pipe, jumps crates and knocks out a giant rat and a thug in a neon-lit alley"></td>
</tr>
</table>

## Play in two minutes

You need [Docker](https://docs.docker.com/get-started/get-docker/) and git.

```bash
git clone https://github.com/TeebooTed/jetsam
cd jetsam
docker compose up -d --build
```

Open <http://localhost:8080>, press **Play now** and pick a game. No account needed.

**On a server?** So other computers can open it, run this first, then go to `http://your-server:8080`:

```bash
echo "JETSAM_BIND=0.0.0.0" >> .env
```

**Port already in use?** Add `JETSAM_PORT=8081` or `POD_PORT=3001` to `.env` the same way, and run the last command again.

**No Docker?** [Download the desktop app](https://github.com/TeebooTed/jetsam/releases/latest) for Windows, Mac or Linux. It plays offline and keeps progress on that computer.

**Want each step explained?** The [quick start guide](docs/quick-start.md) goes from here to pods, adding games and fixing common problems.

## Keep your saves in a pod

<img src="docs/media/saves.webp" width="100%" alt="Steelmerc, PopBlock and AlleyRunner save to your pod, which lives at home on your own disk or with a provider such as solidcommunity.net">

Playing works without one, but what you earn as a guest stays in that browser, so set up a pod first if you want to keep it. With a pod, your progress is yours and isn't tied to one browser. Press the button for whichever suits you, in a game or under **Your pod**, then **Sign up**:

- **Host it yourself: Home pod.** A pod server is already running beside your games. Your saves are files on your own disk.
- **Use a provider: solidcommunity.net,** or [any other](https://solidproject.org/get_a_pod). Nothing to run or back up, and it's there wherever you are.

[Get a Solid pod](docs/your-own-pod.md) covers both. Logging in from other computers needs https on the hub: [Run Jetsam at home](docs/self-hosting.md) shows how.

## One place for your games

<table>
<tr>
<td width="50%"><img src="docs/media/hub.webp" alt="The Jetsam hub in a browser, with Steelmerc, PopBlock and AlleyRunner ready to play"></td>
<td width="50%"><img src="docs/media/desktop-app.webp" alt="The Jetsam desktop app showing the same three games with Play buttons"></td>
</tr>
<tr>
<td align="center"><b>The hub</b>, on your own server</td>
<td align="center"><b>The desktop app</b>, for playing offline</td>
</tr>
</table>

Add more from **Add games** by pasting a GitHub link to any [Jetsam-compatible](docs/compatible-games.md) game. Making one? Copy [`examples/starter`](examples/starter).

## Join in

- **Ask, share or suggest something:** [Discussions](https://github.com/TeebooTed/jetsam/discussions)
- **Something broken?** [Open an issue](https://github.com/TeebooTed/jetsam/issues/new)
- **Want to help build it?** [Work on Jetsam](CONTRIBUTING.md)
- **Running it at home:** [settings, https, updates and backups](docs/self-hosting.md)

## License

Jetsam, Steelmerc, PopBlock and AlleyRunner were originated by nDessk and are licensed under the [Apache License 2.0](LICENSE). Use them, change them and share them freely. If you pass on a copy or a changed version, keep [`NOTICE`](NOTICE) and the nDessk line at the top of each source file, and mark the files you changed. New source files need that line too; `npm run check` looks for it.

The exceptions are the [bundled fonts](fonts/README.md) and the texture decoder in `alleyrunner/packages/client/public/basis/`, which are other people's work under their own open licenses. So are the pod server's sign-up page in `server/pod/`, the npm packages the build uses, and games added from GitHub.
