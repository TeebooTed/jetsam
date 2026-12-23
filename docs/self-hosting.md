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

- **Update:** `git pull && docker compose up -d --build`. Added games, keys and pods stay.
- **Back up:** the `jetsam-data` volume (added games, each game's signing key, the leaderboards) and the `pod-data` volume (everyone's pods). Without its signing key, a game rejects the saves it signed earlier.
- **Monitor:** `/healthz` for uptime checks and `/metrics` for Prometheus. `/status/` shows the same to people. All of it is counts, never names.

## Without Docker

Needs Node 22.13 or newer and pnpm (`corepack enable`).

```bash
npm ci
npm run build
npm start
```

What it keeps goes in `.jetsam-data`. You bring your own pod server.
