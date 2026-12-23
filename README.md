# Jetsam

Games whose saves belong to the player. Play mech combat, a block puzzle and an endless runner, and keep your progress in your own [Solid](https://solidproject.org) pod: a personal data store that you control, at home or with a provider you choose.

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

## Keep your saves in a pod

Playing works without one, but what you earn as a guest stays in that browser, so set up a pod first if you want to keep it. With a pod, your progress is yours and isn't tied to one browser. Press the button for whichever suits you, in a game or under **Your pod**, then **Sign up**:

- **Host it yourself: Home pod.** A pod server is already running beside your games. Your saves are files on your own disk.
- **Use a provider: solidcommunity.net,** or [any other](https://solidproject.org/get_a_pod). Nothing to run or back up, and it's there wherever you are.

[Get a Solid pod](docs/your-own-pod.md) covers both. Logging in from other computers needs https on the hub: [Run Jetsam at home](docs/self-hosting.md) shows how.

## Games

- **Steelmerc:** mech combat, alone or in online matches.
- **PopBlock:** a block-placement puzzle with a daily and a weekly race.
- **AlleyRunner:** an endless runner with a daily track.

Add more from **Add games** by pasting a GitHub link to any [Jetsam-compatible](docs/compatible-games.md) game. Making one? Copy [`examples/starter`](examples/starter).

## More

- [Run Jetsam at home](docs/self-hosting.md): settings, https, updates, backups
- [Work on Jetsam](CONTRIBUTING.md)

## License

Jetsam, Steelmerc, PopBlock and AlleyRunner were originated by nDessk and are licensed under the [Apache License 2.0](LICENSE). Use them, change them and share them freely. If you pass on a copy or a changed version, keep [`NOTICE`](NOTICE) and the nDessk line at the top of each source file, and mark the files you changed. New source files need that line too; `npm run check` looks for it.

The exceptions are the [bundled fonts](fonts/README.md) and the texture decoder in `alleyrunner/packages/client/public/basis/`, which are other people's work under their own open licenses. So are the pod server's sign-up page in `server/pod/`, the npm packages the build uses, and games added from GitHub.
