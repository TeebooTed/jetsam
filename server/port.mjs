// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// The Jetsam hub: serves the site, runs added games in a sandbox, and lets the owner add and
// remove them. `npm start`, or docker compose up. Settings are in docs/self-hosting.md.
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createServer, request as httpRequest } from "node:http";
import { connect as tcpConnect } from "node:net";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createGzip } from "node:zlib";
import { Library } from "./library.mjs";
import { bayKey, between, card, esc, fill, gamesSection, page, playButton, stage } from "./render.mjs";
import { SERVICE_IDS, Service, matchStats } from "./services.mjs";
import { Updates } from "./updates.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));

/** Everything in the repository that is part of the site. Nothing else is ever served. */
const SITE_DIRS = ["about", "assets", "coming-soon", "contact", "css", "developers", "fonts", "help", "js", "open-source", "pod", "privacy", "sdk", "solid", "status", "submit", "terms"];
const SITE_FILES = ["apple-touch-icon.png", "favicon-32.png", "og.png", "robots.txt", "sitemap.xml"];
const TYPES = {
  ".html": "text/html; charset=utf-8", ".htm": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8", ".xml": "application/xml; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".avif": "image/avif", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".wasm": "application/wasm",
  ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".wav": "audio/wav", ".m4a": "audio/mp4", ".mp4": "video/mp4", ".webm": "video/webm",
  ".glb": "model/gltf-binary", ".gltf": "model/gltf+json",
};
const COMPRESS = /^(text|application\/(json|javascript|xml|wasm)|image\/svg|model|font\/ttf)/;

const LOCKED = "default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'";
const CSP = {
  hub: `${LOCKED}; img-src 'self' data:`,
  // These two pages talk straight from the browser to the player's pod, wherever that is.
  pod: `${LOCKED}; img-src 'self' data:; connect-src 'self' https: http:; frame-src 'self'`,
  // Games that ship with Jetsam. They run on this address, so nothing from elsewhere may load.
  shipped: `${LOCKED}; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self' blob:; img-src 'self' data: blob:; connect-src 'self' ws: wss: data: blob:`,
  // The same, for a game whose texture decoder (from three.js) builds functions from text.
  shippedEval: `${LOCKED}; script-src 'self' 'unsafe-eval'; worker-src 'self' blob:; img-src 'self' data: blob:; connect-src 'self' ws: wss: data: blob:`,
  // Added games. "sandbox" gives them an origin of their own, so no cookies, storage, pod session
  // or other games, even if the file is opened directly; the rest keeps them off the network.
  game: "sandbox allow-scripts allow-pointer-lock; default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:; object-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'; frame-ancestors 'self'",
};

/** "Home pod=https://pod.home.lan, Other=https://…" → [{ name, issuer }] */
export function parseProviders(text = "") {
  return text.split(",").map((s) => s.trim()).filter(Boolean).map((item) => {
    const at = item.search(/=\s*https?:\/\//);
    const url = new URL(at < 0 ? item : item.slice(at + 1).trim());
    return { name: at < 0 ? url.host : item.slice(0, at).trim(), issuer: url.href };
  });
}

const UPDATE_COMMAND = {
  image: "docker compose pull && docker compose up -d",
  source: "git pull && docker compose up -d --build",
  npm: "git pull && npm ci && npm run build  # then start it again",
};

export function settings(env = process.env) {
  const port = Number(env.JETSAM_PORT ?? 8080);
  return {
    port,
    host: env.JETSAM_HOST ?? "0.0.0.0",
    origin: new URL(env.JETSAM_ORIGIN ?? `http://localhost:${port}`).origin,
    name: env.JETSAM_NAME ?? "Jetsam",
    dataDir: resolve(env.JETSAM_DATA ?? join(root, ".jetsam-data")),
    catalogDir: resolve(env.JETSAM_CATALOG ?? join(root, "catalog")),
    password: env.JETSAM_PASSWORD || null,
    preinstall: (env.JETSAM_GAMES ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    providers: parseProviders(env.JETSAM_PROVIDERS),
    updateCheck: !/^(off|no|false|0)$/i.test(env.JETSAM_UPDATE_CHECK ?? ""),
    /** How this copy was made, for the right update command. The Dockerfile sets it. */
    madeBy: Object.hasOwn(UPDATE_COMMAND, env.JETSAM_MADE_BY ?? "") ? env.JETSAM_MADE_BY : "npm",
    /** First of the ports the games' own servers use on 127.0.0.1: two each. */
    internalPort: Number(env.JETSAM_INTERNAL_PORT ?? 3102),
  };
}

/** The owner's password: from the settings, or made on first start and kept in the data folder. */
function ownerPassword(cfg, log) {
  if (cfg.password) return cfg.password;
  const file = join(cfg.dataDir, "password.txt");
  if (!existsSync(file)) writeFileSync(file, `${randomBytes(9).toString("base64url")}\n`, { mode: 0o600 });
  const password = readFileSync(file, "utf8").trim();
  log(`Password for adding and removing games: ${password}`);
  return password;
}

export async function startPort(cfg, { fetchFn, log = console.log } = {}) {
  mkdirSync(cfg.dataDir, { recursive: true });
  const startedAt = Date.now();
  const library = new Library({ ...cfg, fetchFn, log });
  const updates = new Updates({ library, on: cfg.updateCheck, fetchFn, log });
  const services = Object.fromEntries(
    SERVICE_IDS.map((id, i) => [id, new Service({
      id, log, dataDir: cfg.dataDir, origin: cfg.origin, providers: cfg.providers,
      scriptDir: join(cfg.catalogDir, id, ".server"),
      ports: [cfg.internalPort + 2 * i, cfg.internalPort + 2 * i + 1],
    })]),
  );
  const { steelmerc } = services;
  const syncServices = () => {
    for (const [id, s] of Object.entries(services)) {
      if (library.get(id)?.service) s.start().catch((e) => log(`${id}'s server didn't start: ${e.message}`));
      else s.stop();
    }
  };
  const digest = (s) => createHash("sha256").update(String(s)).digest();
  const secret = digest(ownerPassword(cfg, log));
  const sessions = new Map();
  let failures = [];

  const home = readFileSync(join(root, "index.html"), "utf8").replaceAll(JSON.parse(readFileSync(join(root, "data/site.json"), "utf8")).origin, cfg.origin);
  const chrome = { header: between(home, '<header class="nav">', "</header>"), footer: between(home, '<footer class="foot">', "</footer>") };
  const notFound = readFileSync(join(root, "404.html"), "utf8");
  const soon = JSON.parse(readFileSync(join(root, "data/games.json"), "utf8")).games.filter((g) => g.status === "soon");

  // --- Replies
  function send(res, status, body, headers = {}) {
    res.writeHead(status, {
      "content-type": "text/html; charset=utf-8",
      "content-security-policy": CSP.hub,
      "x-content-type-options": "nosniff",
      "referrer-policy": "same-origin",
      "cache-control": "no-store",
      ...headers,
    });
    res.end(res.req.method === "HEAD" ? undefined : body);
  }
  const json = (res, status, body, headers) =>
    send(res, status, JSON.stringify(body), { "content-type": TYPES[".json"], ...headers });

  /** Send a file from inside `dir`, or 404. */
  function file(req, res, dir, rel, headers = {}) {
    const full = resolve(dir, rel);
    if (!full.startsWith(resolve(dir) + sep)) return missing(res);
    let info;
    try {
      info = statSync(full);
    } catch {
      return missing(res);
    }
    if (!info.isFile()) return missing(res);
    const type = TYPES[extname(full).toLowerCase()] ?? "application/octet-stream";
    const etag = `W/"${info.size.toString(36)}-${Math.floor(info.mtimeMs).toString(36)}"`;
    const all = {
      "content-type": type, etag, vary: "accept-encoding", "cache-control": "no-cache",
      "x-content-type-options": "nosniff", "referrer-policy": "same-origin", ...headers,
    };
    if (req.headers["if-none-match"] === etag) {
      res.writeHead(304, all);
      return res.end();
    }
    // Media players ask for parts of a file; Safari refuses audio without this.
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? "");
    if (range) {
      const from = Number(range[1]);
      const to = Math.min(range[2] ? Number(range[2]) : info.size - 1, info.size - 1);
      if (from > to) {
        res.writeHead(416, { "content-range": `bytes */${info.size}` });
        return res.end();
      }
      res.writeHead(206, { ...all, "content-range": `bytes ${from}-${to}/${info.size}`, "content-length": to - from + 1 });
      if (req.method === "HEAD") return res.end();
      return void createReadStream(full, { start: from, end: to }).pipe(res);
    }
    const gzip = COMPRESS.test(type) && info.size > 1024 && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "");
    res.writeHead(200, gzip ? { ...all, "content-encoding": "gzip" } : { ...all, "accept-ranges": "bytes", "content-length": info.size });
    if (req.method === "HEAD") return res.end();
    const stream = createReadStream(full).on("error", () => res.destroy());
    if (gzip) stream.pipe(createGzip({ level: 5 })).pipe(res);
    else stream.pipe(res);
  }
  const missing = (res) => send(res, 404, notFound);

  // --- The games' own servers sit behind this one, so there is a single address to publish.
  function proxy(req, res, port, path) {
    const up = httpRequest({ host: "127.0.0.1", port, path, method: req.method, headers: req.headers }, (r) => {
      res.writeHead(r.statusCode, r.headers);
      r.pipe(res);
    });
    up.on("error", () => (res.headersSent ? res.destroy() : json(res, 503, { error: "starting" })));
    req.pipe(up);
  }

  // --- The owner's controls
  const signedIn = (req) => {
    const id = /(?:^|;\s*)jetsam_owner=([\w-]+)/.exec(req.headers.cookie ?? "")?.[1];
    return !!id && (sessions.get(id) ?? 0) > Date.now();
  };
  const about = ({ dir, service, ...g }) => ({ ...g, online: service ? services[g.id].running : undefined });
  const dockState = (req) => ({
    owner: signedIn(req),
    // Only the owner can act on these, so only the owner is told.
    ...(signedIn(req) && updates.jetsam() && { update: { ...updates.jetsam(), current: updates.version, command: UPDATE_COMMAND[cfg.madeBy] } }),
    games: library.list().map((g) => ({
      ...about(g),
      ...(signedIn(req) && updates.game(library.state.games.find((e) => e.id === g.id)) && { update: true }),
    })),
    available: library.available().map(about),
    soon: soon.map((g) => ({ name: g.name })),
  });
  async function readJson(req) {
    let body = "";
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 10_000) throw new Error("That request is too large.");
    }
    const v = JSON.parse(body || "{}");
    return v && typeof v === "object" ? v : {};
  }
  async function hub(req, res, action) {
    if (req.method === "GET" && action === "state") return json(res, 200, dockState(req));
    // Other sites, and sandboxed games, can't send JSON here without a permission we never give.
    if (req.method !== "POST" || !/^application\/json\b/.test(req.headers["content-type"] ?? "") || req.headers.origin === "null")
      return json(res, 405, { error: "Not allowed." });
    let body;
    try {
      body = await readJson(req);
    } catch {
      return json(res, 400, { error: "That request couldn't be read." });
    }
    const secure = cfg.origin.startsWith("https://") ? "; Secure" : "";
    if (action === "login") {
      failures = failures.filter((t) => Date.now() - t < 60_000);
      if (failures.length >= 10) return json(res, 429, { error: "Too many tries. Wait a minute." });
      if (!timingSafeEqual(digest(body.password), secret)) {
        failures.push(Date.now());
        return json(res, 403, { error: "That isn't the password." });
      }
      const id = randomBytes(24).toString("base64url");
      sessions.set(id, Date.now() + 12 * 3600_000);
      req.headers.cookie = `jetsam_owner=${id}`;
      return json(res, 200, dockState(req), { "set-cookie": `jetsam_owner=${id}; Path=/hub/; HttpOnly; SameSite=Strict; Max-Age=43200${secure}` });
    }
    if (!signedIn(req)) return json(res, 401, { error: "Enter the port's password first." });
    try {
      if (action === "add") library.addFromCatalog(body.id);
      else if (action === "remove") library.remove(body.id);
      else if (action === "inspect") return json(res, 200, await library.inspect(body.link));
      else if (action === "confirm") library.confirm(body.key);
      else if (action === "discard") library.discard(body.key);
      else return json(res, 404, { error: "Unknown action." });
    } catch (e) {
      return json(res, 400, { error: e.message });
    }
    syncServices();
    return json(res, 200, dockState(req));
  }

  // --- For people who run this: status, metrics, health
  async function portInfo() {
    return {
      name: cfg.name,
      uptimeSeconds: Math.round((Date.now() - startedAt) / 1000),
      games: library.list().map((g) => ({ id: g.id, name: g.name, version: g.version, save: g.save, signed: !!g.service })),
      steelmerc: await matchStats(steelmerc),
      providers: cfg.providers,
    };
  }
  async function metrics() {
    const p = await portInfo();
    const label = (s) => String(s).replace(/["\\\n]/g, "");
    return [
      "# HELP jetsam_uptime_seconds Time since the hub started.", "# TYPE jetsam_uptime_seconds gauge",
      `jetsam_uptime_seconds ${p.uptimeSeconds}`,
      ...(cfg.updateCheck
        ? ["# HELP jetsam_updates_available Newer versions found, of Jetsam and of games added from GitHub.", "# TYPE jetsam_updates_available gauge",
          `jetsam_updates_available{of="jetsam"} ${updates.jetsam() ? 1 : 0}`,
          `jetsam_updates_available{of="games"} ${library.state.games.filter((e) => updates.game(e)).length}`]
        : []),
      "# HELP jetsam_game_info Games added to this port.", "# TYPE jetsam_game_info gauge",
      ...p.games.map((g) => `jetsam_game_info{game="${label(g.id)}",version="${label(g.version)}"} 1`),
      "# HELP jetsam_game_server_up Whether a game's own server is running.", "# TYPE jetsam_game_server_up gauge",
      ...SERVICE_IDS.filter((id) => library.get(id)).map((id) => `jetsam_game_server_up{game="${id}"} ${services[id].running ? 1 : 0}`),
      "# HELP jetsam_steelmerc_up Whether Steelmerc's server answers.", "# TYPE jetsam_steelmerc_up gauge",
      `jetsam_steelmerc_up ${p.steelmerc.online ? 1 : 0}`,
      "# HELP jetsam_steelmerc_matches Steelmerc matches open now.", "# TYPE jetsam_steelmerc_matches gauge",
      `jetsam_steelmerc_matches ${p.steelmerc.matches.length}`,
      "# HELP jetsam_steelmerc_pilots Players in Steelmerc matches now.", "# TYPE jetsam_steelmerc_pilots gauge",
      `jetsam_steelmerc_pilots ${p.steelmerc.pilots}`, "",
    ].join("\n");
  }

  /** Where a request for an added game's own server goes, or null if it isn't one. */
  function gameRoute(url) {
    const [, id, path] = /^\/play\/([a-z0-9-]+)(\/.*)$/.exec(url.pathname) ?? [];
    const service = Object.hasOwn(services, id ?? "") && library.get(id)?.service ? services[id] : null;
    const to = service?.route(path);
    return to ? { ...to, running: service.running } : null;
  }

  async function handle(req, res) {
    let path, url;
    try {
      url = new URL(req.url, "http://port");
      path = decodeURIComponent(url.pathname);
    } catch {
      return send(res, 400, "Bad request");
    }
    const [, top, second, ...rest] = path.split("/");
    if (path.includes("\0") || path.split("/").some((s) => s.startsWith("."))) return missing(res);

    if (top === "hub") return hub(req, res, second);
    if (["auth", "api", "match"].includes(top)) {
      if (!steelmerc.running || path === "/api/stats") return json(res, 404, { error: "not_running" });
      const [api, match] = steelmerc.ports;
      return top === "match" ? proxy(req, res, match, req.url.slice("/match".length) || "/") : proxy(req, res, api, req.url);
    }
    const to = gameRoute(url);
    if (to) return to.running ? proxy(req, res, to.port, to.path + url.search) : json(res, 503, { error: "starting" });
    if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, "Method not allowed");
    if (path === "/healthz") return send(res, 200, "ok\n", { "content-type": TYPES[".txt"] });
    if (path === "/metrics") return send(res, 200, await metrics(), { "content-type": "text/plain; version=0.0.4; charset=utf-8" });
    if (path === "/port.json") return json(res, 200, await portInfo());

    if (path === "/") {
      const games = library.list();
      return send(res, 200, fill(fill(home, "GAMES", gamesSection(games)), "BAYKEY", bayKey(games)));
    }
    if (path === "/dock/") {
      const main = readFileSync(join(root, "src/pages/dock.html"), "utf8");
      return send(res, 200, page({ title: "Add games — Jetsam", main, chrome, scripts: ["/js/dock.js"] }));
    }
    if (top === "games" && second && !rest.join("")) {
      const g = library.get(second) ?? library.available().find((x) => x.id === second);
      if (!g) {
        const s = soon.find((x) => x.id === second);
        return s ? send(res, 200, page({ title: `${s.name} — Jetsam`, chrome, main: detail(s.name, "", `<p class="sec-head__sub">${esc(s.name)} is still being built, so it can't be added yet.</p>`) })) : missing(res);
      }
      const action = g.bay ? playButton(g) : `<a class="btn btn--primary btn--sm" href="/dock/">Add ${esc(g.name)}</a>`;
      return send(res, 200, page({ title: `${g.name} — Jetsam`, chrome, main: detail(g.name, card(g, action)) }));
    }

    if (top === "play" && second) {
      const g = library.get(second);
      if (!g) return missing(res);
      if (rest.length === 0) return send(res, 302, "", { location: `/play/${second}/` });
      if (g.service) {
        const rel = rest.join("/") || g.entry;
        // Vite puts a content hash in every name under assets/, so those files never change.
        const cache = rel.startsWith("assets/") ? { "cache-control": "public, max-age=31536000, immutable" } : {};
        return file(req, res, g.dir, rel, { "content-security-policy": services[g.id]?.spec.needsEval ? CSP.shippedEval : CSP.shipped, ...cache });
      }
      if (rest.join("/")) return missing(res);
      return send(res, 200, stage(g), { "content-security-policy": CSP.pod });
    }
    if (top === "packages" && second) {
      const g = library.get(second) ?? library.available().find((x) => x.id === second);
      const rel = rest.join("/");
      // Of games that aren't added, and of the ones that ship with Jetsam, this only shows the picture.
      if (!g || ((g.service || !g.bay) && rel !== g.art)) return missing(res);
      if (req.headers["sec-fetch-dest"] === "document" && /\.html?$/i.test(rel))
        return send(res, 302, "", { location: `/play/${second}/` });
      return file(req, res, g.dir, rel, { "content-security-policy": CSP.game, "access-control-allow-origin": "*" });
    }

    if (SITE_FILES.includes(path.slice(1))) return file(req, res, root, path.slice(1));
    if (SITE_DIRS.includes(top)) {
      if (!extname(path) && !path.endsWith("/")) return send(res, 302, "", { location: `${path}/` });
      const rel = path.slice(1) + (path.endsWith("/") ? "index.html" : "");
      // Sandboxed games may borrow the SDK, fonts and styles.
      const open = ["sdk", "fonts", "css"].includes(top) ? { "access-control-allow-origin": "*" } : {};
      return file(req, res, root, rel, { "content-security-policy": top === "pod" ? CSP.pod : CSP.hub, ...open });
    }
    return missing(res);
  }
  const detail = (name, cardHtml, extra = "") => `<section class="games page"><div class="wrap">
      <header class="sec-head"><h2>${esc(name)}</h2>${extra}</header>
      <div class="cards">${cardHtml}</div>
      <p class="back"><a class="link mono" href="/">Back to the port</a></p>
    </div></section>`;

  const server = createServer((req, res) => {
    handle(req, res).catch((e) => {
      log(`${req.method} ${req.url?.split("?")[0]} failed: ${e.message}`);
      if (!res.headersSent) send(res, 500, "Something went wrong on this port.");
      else res.destroy();
    });
  });
  // Matches and checked runs: hand the WebSocket straight to the game's server.
  function socketRoute(req) {
    if (req.url.startsWith("/match/")) return { running: steelmerc.running, port: steelmerc.ports[1], path: req.url.slice("/match".length) };
    try {
      return gameRoute(new URL(req.url, "http://port"));
    } catch {
      return null;
    }
  }
  server.on("upgrade", (req, socket, head) => {
    const to = socketRoute(req);
    if (!to?.running) return socket.destroy();
    const up = tcpConnect(to.port, "127.0.0.1", () => {
      const lines = [`${req.method} ${to.path} HTTP/1.1`];
      for (let i = 0; i < req.rawHeaders.length; i += 2) lines.push(`${req.rawHeaders[i]}: ${req.rawHeaders[i + 1]}`);
      up.write(`${lines.join("\r\n")}\r\n\r\n`);
      if (head.length) up.write(head);
      up.pipe(socket).pipe(up);
    });
    up.setNoDelay(true);
    socket.setNoDelay(true);
    up.on("error", () => socket.destroy());
    socket.on("error", () => up.destroy());
    socket.on("close", () => up.destroy());
    up.on("close", () => socket.destroy());
  });
  await new Promise((ready, fail) => server.once("error", fail).listen(cfg.port, cfg.host, ready));
  syncServices();
  updates.start();
  log(`${cfg.name} is open at ${cfg.origin}`);
  return {
    server, library, updates,
    async close() {
      updates.stop();
      for (const s of Object.values(services)) s.stop();
      server.closeAllConnections();
      await new Promise((done) => server.close(done));
    },
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const port = await startPort(settings());
  for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, () => void port.close().then(() => process.exit(0)));
}
