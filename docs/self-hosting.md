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
| `JETSAM_CA` | None | Your own certificate authority's certificate, if you use one: see [A certificate you made yourself](#a-certificate-you-made-yourself) |
| `JETSAM_PASSWORD` | Made on first start | Password for adding and removing games |
| `JETSAM_GAMES` | All three | Games to add on the very first start, such as `popblock`. Leave it empty for none |
| `JETSAM_UPDATE_CHECK` | On | `off` stops the daily question to GitHub about new versions |
| `JETSAM_IMAGE` | None | Use a ready-made image instead of building: see [Updating by itself](#updating-by-itself) |
| `JETSAM_NAME` | `Jetsam` | Your port's name, shown on the status page |

## Letting other machines in

For a quick start on a home network, put `JETSAM_BIND=0.0.0.0` in `.env`, run `docker compose up -d` and open `http://your-server:8080`.

Browsers allow pod sign-in only over https or on localhost. Over plain http on your network, games still work and save in each browser, and guests can play Steelmerc matches and the daily runs, but nobody can connect a pod.

For everything to work, give the hub and the pod server an https name each, through whatever reverse proxy you already use, and put both names in `.env`:

```
JETSAM_ORIGIN=https://games.example.com
POD_ORIGIN=https://pods.example.com
```

Both names have to work from inside the containers too, because the hub and the pod server look each other up at those addresses. Names in your router's or Pi-hole's DNS do. Names only in this machine's `/etc/hosts` don't.

If the proxy runs in a container of its own, or on another machine, it can't reach ports opened on `127.0.0.1`. Set `JETSAM_BIND` to this machine's address on your network, and point the proxy there instead of at `localhost`.

### Caddy

```
games.example.com {
  reverse_proxy localhost:8080
}
pods.example.com {
  reverse_proxy localhost:3000
}
```

### Traefik

Two ordinary routers and services, with nothing extra. In a file provider:

```yaml
http:
  routers:
    games: { rule: "Host(`games.example.com`)", service: games, tls: {} }
    pods: { rule: "Host(`pods.example.com`)", service: pods, tls: {} }
  services:
    games: { loadBalancer: { servers: [{ url: "http://localhost:8080" }] } }
    pods: { loadBalancer: { servers: [{ url: "http://localhost:3000" }] } }
```

Add your own `certResolver` or certificates as usual.

### Nginx

Nginx needs the headers below. Without `Host` and `X-Forwarded-Proto`, nobody can sign in to a pod. Without the `Upgrade` lines, Steelmerc matches and checked runs don't connect.

```nginx
map $http_upgrade $connection_upgrade { default upgrade; "" close; }

server {
  listen 443 ssl;
  server_name games.example.com;
  # ssl_certificate and ssl_certificate_key
  location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection $connection_upgrade;
  }
}
```

Add a second `server` for `pods.example.com` with the same lines and port 3000. In Nginx Proxy Manager, turn on **Websockets Support** for the hub's proxy host.

### A certificate you made yourself

If your certificates come from your own authority (Caddy's `tls internal`, step-ca, mkcert), every device that plays has to trust it, and so do the two containers. Put the authority's certificate beside `compose.yaml` and name it in `.env`:

```
JETSAM_CA=./my-ca.crt
```

It must be readable by everyone (`chmod 644 my-ca.crt`), because the hub doesn't run as root. Caddy saves its own as `/data/caddy/pki/authorities/local/root.crt`, readable only by root, so copy it out first. Let's Encrypt certificates need none of this.

### If something doesn't work

| What you see | What to check |
| --- | --- |
| "No Solid login found at…" | The proxy doesn't pass `Host` and `X-Forwarded-Proto` to the pod server |
| "Reading your pod failed (401)" | The pod server doesn't trust your own certificate: set `JETSAM_CA` |
| Logging in inside a game fails, but **Your pod** works | The hub can't reach the pod server's https address, or doesn't trust it. See `docker compose logs jetsam` |
| Matches don't start, runs aren't checked | The proxy doesn't pass WebSockets |
| `Ignoring extra certs` in the log | The certificate file isn't readable: `chmod 644` |

Anyone who can open the pod server can make an account on it. Think about that before putting it on the internet.

### What has been tested

On 2026-12-25, with Caddy 2, Traefik 3 and Nginx, a private certificate authority and Chromium: making a pod, saving a sandboxed game to it, checked runs in PopBlock and AlleyRunner, and a two-player online match in Steelmerc. Nginx Proxy Manager itself, public certificates, Safari and Firefox haven't been tried.

## On a Raspberry Pi

The steps are the same. You need a 64-bit system: `uname -m` should say `aarch64`. There is no 32-bit version.

- **Memory:** the hub with all three games and the pod server use about 450 MB together when quiet, measured on a PC. A board with 2 GB or more should be comfortable.
- **Skip the build:** a small board takes a while to build all three games. The [ready-made image](#updating-by-itself) saves that.
- **Storage:** pods and saves are written to disk as people play, so an SSD will outlast an SD card. Back up either way.

The arm64 version has been built and played under emulation on a PC, with the same checks as above. It hasn't run on a real Raspberry Pi yet, so if you try it, [tell us how it went](https://github.com/TeebooTed/jetsam/issues).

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
