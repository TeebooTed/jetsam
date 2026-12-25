# Run Jetsam at home

You need Docker with Compose. The image builds for amd64 and arm64.

```bash
git clone https://github.com/TeebooTed/jetsam
cd jetsam
docker compose up -d --build
```

Open <http://localhost:8080>. The three games that ship with Jetsam are ready to play. To add or remove games you need the password:

```bash
docker compose exec jetsam cat /data/password.txt
```

This starts two containers: the hub on port 8080, and a [Community Solid Server](https://github.com/CommunitySolidServer/CommunitySolidServer) on port 3000 where you and everyone in your home can have a pod. [Get a Solid pod](your-own-pod.md) has the steps, and covers using a provider instead.

## Settings

Put these in a `.env` file beside `compose.yaml`.

| Setting | Default | Meaning |
| --- | --- | --- |
| `JETSAM_ORIGIN` | `http://localhost:8080` | The address players use. Pod logins return here |
| `POD_ORIGIN` | `http://localhost:3000` | The pod server's address. Pod addresses contain it, so choose it before anyone makes a pod |
| `JETSAM_PORT` | `8080` | The hub's port |
| `POD_PORT` | `3000` | The pod server's port. Choose it before anyone makes a pod |
| `JETSAM_PROVIDERS` | Home pod and solidcommunity.net | Login buttons to offer, as `Name=https://address`, separated by commas. Setting it replaces both |
| `JETSAM_BIND` | `127.0.0.1` | Which of this machine's addresses to open the ports on. `0.0.0.0` lets the whole network in |
| `JETSAM_PASSWORD` | Made on first start | Password for adding and removing games |
| `JETSAM_GAMES` | All three | Games to add on the very first start, such as `popblock`. Leave it empty for none |
| `JETSAM_UPDATE_CHECK` | On | `off` stops the daily question to GitHub about new versions |
| `JETSAM_IMAGE` | None | Use a ready-made image instead of building: see [Updating by itself](#updating-by-itself) |
| `JETSAM_NAME` | `Jetsam` | Your port's name, shown on the status page |

## Letting other machines in

For a quick start on a home network, put `JETSAM_BIND=0.0.0.0` in `.env`, run `docker compose up -d` and open `http://your-server:8080`.

Browsers allow pod sign-in only over https or on localhost. Over plain http on your network, games still work and save in each browser, and guests can play Steelmerc matches and the daily runs, but nobody can connect a pod.

For everything to work, give the hub and the pod server an https name each, through whatever reverse proxy you already use. With Caddy:

```
games.example.com {
  reverse_proxy localhost:8080
}
pods.example.com {
  reverse_proxy localhost:3000
}
```

```
JETSAM_ORIGIN=https://games.example.com
POD_ORIGIN=https://pods.example.com
```

- The hub must be able to reach the pod server at that same https address and trust its certificate. For a private certificate authority, mount its certificate and set `NODE_EXTRA_CA_CERTS`.
- The proxy must pass WebSockets through for Steelmerc matches and for checked runs in PopBlock and AlleyRunner. Caddy and Traefik do this by default.
- Anyone who can open the pod server can make an account on it. Think about that before putting it on the internet.

The https setup hasn't been tested end to end yet; the localhost setup has.

## Looking after it

- **Update:** `git pull && docker compose up -d --build`. Added games, keys and pods stay. **Add games** shows its owner when a new Jetsam is out, or a game added from GitHub has changed. Added games change only when you approve it.
- **Back up:** the `jetsam-data` volume (added games, each game's signing key, the leaderboards) and the `pod-data` volume (everyone's pods). Without its signing key, a game rejects the saves it signed earlier.
- **Monitor:** `/healthz` for uptime checks and `/metrics` for Prometheus. `/status/` shows the same to people. All of it is counts, never names. `jetsam_updates_available` turns 1 when a new Jetsam is out.

## Updating by itself

Each release also comes as a ready-made image for amd64 and arm64, with the same version number as the desktop app. Put this in `.env`:

```
JETSAM_IMAGE=ghcr.io/teebooted/jetsam:latest
```

Then `docker compose pull && docker compose up -d` updates the hub without building anything. To have that happen on a schedule, point whatever you already use for your other containers at it. Jetsam doesn't update itself, because that would need control of Docker on your machine.

- `:latest` follows every release. A number, such as `:0.1.4`, stays put.
- Back up the two volumes above first, or on a schedule of their own.
- Run `git pull` now and then as well: `compose.yaml` and the pod server's version come from there.

## Without Docker

Needs Node 22.13 or newer and pnpm (`corepack enable`).

```bash
npm ci
npm run build
npm start
```

What it keeps goes in `.jetsam-data`. You bring your own pod server.
