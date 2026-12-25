# Quick start

Pick how you want to run Jetsam. Both are free and come with Steelmerc, PopBlock and AlleyRunner.

| | [The hub](#run-the-hub) | [The desktop app](#use-the-desktop-app) |
| --- | --- | --- |
| Good for | A home server, or several people | One computer |
| Needs | Docker and git | Windows 10 or later, a Mac, or Linux |
| Online matches and leaderboards | Yes | No |
| Saves in your own Solid pod | Yes | No |
| Add games from GitHub | Yes | No |

## Run the hub

### 1. Start it

You need [Docker](https://docs.docker.com/get-started/get-docker/) with Compose, and git. A PC or home server works. So should a Raspberry Pi with a 64-bit system, though so far that version has only been tried under emulation on a PC.

```bash
git clone https://github.com/TeebooTed/jetsam
cd jetsam
docker compose up -d --build
```

The first start takes a few minutes, because it builds the hub on your machine. It starts two containers: the hub on port 8080 and a Solid pod server on port 3000.

### 2. Play

Open <http://localhost:8080>, press **Play now** and choose a game. You don't need an account.

As a guest, PopBlock and AlleyRunner keep your progress in that browser, and Steelmerc keeps nothing. To keep more, set up a pod.

### 3. Let the rest of your network in

At first only the computer running Jetsam can open it. To change that:

```bash
echo "JETSAM_BIND=0.0.0.0" >> .env
docker compose up -d
```

Then open `http://your-server:8080` from another computer. Everyone can play as a guest this way. Logging in with a pod from other computers also needs an https address for the hub and another for the pod server, through a reverse proxy such as Caddy, Traefik or Nginx. [Letting other machines in](self-hosting.md#letting-other-machines-in) has the settings.

### 4. Keep your saves in a pod

A [Solid](https://solidproject.org) pod is storage you control, and your progress goes there instead of staying in one browser. Guest progress doesn't move into a pod later, so do this before you play for keeps.

1. **Choose where it lives.** Use a provider such as solidcommunity.net, or the pod server that came with Jetsam. If you host it and want to keep it, [choose its permanent address first](your-own-pod.md#1-choose-its-address-first): changing it later breaks the pods already made.
2. **Make it.** Open **Your pod**, press the button for your choice, then **Sign up**. When the page asks, press **Authorize**.
3. **Log in inside each game.** Use the same button on Steelmerc's title screen, or behind the gear in PopBlock and AlleyRunner.

[Get a Solid pod](your-own-pod.md) has every step for both choices.

### 5. Add or remove games

Get your hub's password:

```bash
docker compose exec jetsam cat /data/password.txt
```

Open **Add games**, type the password, and paste the GitHub link of a [Jetsam-compatible game](compatible-games.md). You see what the game is and where it comes from before you add it. Removing a game never deletes anyone's saves.

## Use the desktop app

[Download the latest version](https://github.com/TeebooTed/jetsam/releases/latest), open it, and choose your games. It works offline, and PopBlock and AlleyRunner keep progress on that computer. Steelmerc's solo matches don't save progress yet.

The app isn't signed yet, so your computer may warn you the first time:

- **Windows:** press **More info**, then **Run anyway**.
- **Mac:** open **System Settings**, then **Privacy & Security**, and press **Open Anyway**.
- **Linux:** install the `.deb` on Debian, Ubuntu or Mint. Elsewhere, mark the `.AppImage` as executable and open it.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| "Port is already allocated" or "address already in use" | Add `JETSAM_PORT=8081` or `POD_PORT=3001` to `.env`, then run `docker compose up -d`. Change `POD_PORT` only before anyone makes a pod |
| Other computers can't open the hub | Check step 3, then your server's firewall for port 8080 |
| "Pods need a secure address" | You opened the hub over plain http from another computer. Set up https, or play as a guest |
| Anything else | Run `docker compose logs`, then [ask in Discussions](https://github.com/TeebooTed/jetsam/discussions) or [open an issue](https://github.com/TeebooTed/jetsam/issues/new) |

## Next

- [Run Jetsam at home](self-hosting.md): settings, https, updates and backups
- [Make a game](compatible-games.md), starting from [`examples/starter`](../examples/starter)

Jetsam is made by nDessk and licensed under [Apache 2.0](../LICENSE).
