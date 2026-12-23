// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// The games on this port: the ones that ship with Jetsam (catalog/) and the ones added from GitHub.
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fetchGame, parseRepo } from "./github.mjs";
import { readManifest, safePath } from "./manifest.mjs";
import { readZip } from "./zip.mjs";

const BAYS = { steelmerc: "01", popblock: "02", alleyrunner: "03" };
const STAGE_MS = 30 * 60 * 1000;

export class Library {
  constructor({ catalogDir, dataDir, preinstall = [], fetchFn = fetch, log = console.log }) {
    Object.assign(this, { catalogDir, fetchFn, log });
    this.gamesDir = join(dataDir, "games");
    this.stageDir = join(dataDir, "staging");
    this.stateFile = join(dataDir, "library.json");
    this.staged = new Map();
    rmSync(this.stageDir, { recursive: true, force: true });
    mkdirSync(this.gamesDir, { recursive: true });
    mkdirSync(this.stageDir, { recursive: true });

    this.catalog = new Map();
    for (const id of existsSync(catalogDir) ? readdirSync(catalogDir) : []) {
      const dir = join(catalogDir, id);
      const raw = readFileSync(join(dir, "jetsam.json"), "utf8");
      const { manifest, errors } = readManifest(raw);
      if (!manifest || manifest.id !== id) throw new Error(`catalog/${id}: ${errors?.join(" ") ?? "id mismatch"}`);
      // Only games that ship with Jetsam may have a server part (server/services.mjs).
      this.catalog.set(id, { ...manifest, dir, service: JSON.parse(raw).service ?? null });
    }
    if (existsSync(this.stateFile)) this.state = JSON.parse(readFileSync(this.stateFile, "utf8"));
    else {
      this.state = { games: [] };
      for (const id of preinstall) {
        if (this.catalog.has(id)) this.state.games.push({ id, from: "catalog" });
        else log(`JETSAM_GAMES: no game called "${id}" ships with Jetsam`);
      }
      this.write();
    }
  }

  write() {
    // Rename so a power cut can't leave half a file.
    writeFileSync(`${this.stateFile}.new`, JSON.stringify(this.state, null, 2));
    renameSync(`${this.stateFile}.new`, this.stateFile);
  }

  /** Added games in the order they were added, with everything a page needs. */
  list() {
    return this.state.games.flatMap((entry, i) => {
      const game = this.describe(entry);
      return game ? [{ ...game, bay: BAYS[entry.id] ?? String(7 + this.bayIndex(i)).padStart(2, "0") }] : [];
    });
  }
  bayIndex(i) {
    return this.state.games.slice(0, i).filter((g) => !BAYS[g.id]).length;
  }
  describe(entry) {
    if (entry.from === "catalog") {
      const m = this.catalog.get(entry.id);
      return m && { ...m, from: "catalog", source: null };
    }
    return { ...entry.manifest, dir: join(this.gamesDir, entry.folder), service: null, from: "github", source: entry.source };
  }
  get(id) {
    return this.list().find((g) => g.id === id) ?? null;
  }
  available() {
    return [...this.catalog.values()].filter((m) => !this.state.games.some((g) => g.id === m.id));
  }

  addFromCatalog(id) {
    if (!this.catalog.has(id)) throw new Error("That game doesn't ship with Jetsam.");
    if (this.get(id)) return;
    this.state.games.push({ id, from: "catalog" });
    this.write();
  }

  /** Download and check a repository without adding it. The person sees the result first. */
  async inspect(link) {
    const repo = parseRepo(link);
    if (!repo) throw new Error("That isn't a GitHub repository link. It should look like https://github.com/owner/game");
    const { zip, via } = await fetchGame(repo, this.fetchFn);
    const { manifest, files, commit } = unpack(zip, via);
    const existing = this.state.games.find((g) => g.id === manifest.id);
    if (this.catalog.has(manifest.id)) throw new Error(`"${manifest.id}" is the id of a game that ships with Jetsam, so this one can't use it.`);
    if (existing && existing.source.url.toLowerCase() !== repo.url.toLowerCase())
      throw new Error(`Another game here already uses the id "${manifest.id}" (${existing.source.url}). Remove it first.`);

    for (const [key, s] of this.staged) if (Date.now() - s.at > STAGE_MS) this.discard(key);
    const key = randomBytes(12).toString("hex");
    const dir = join(this.stageDir, key);
    for (const [path, data] of files) {
      mkdirSync(dirname(join(dir, path)), { recursive: true });
      writeFileSync(join(dir, path), data);
    }
    const source = { url: repo.url, ref: repo.ref, via, commit };
    this.staged.set(key, { at: Date.now(), manifest, source });
    return {
      key, manifest, source,
      files: files.size,
      bytes: [...files.values()].reduce((n, d) => n + d.length, 0),
      replaces: existing ? existing.manifest.version : null,
    };
  }
  discard(key) {
    if (!this.staged.delete(key)) return;
    rmSync(join(this.stageDir, key), { recursive: true, force: true });
  }
  /** Add exactly what inspect() showed. */
  confirm(key) {
    const s = this.staged.get(key);
    if (!s) throw new Error("That download has expired. Paste the link again.");
    const { id } = s.manifest;
    const old = this.state.games.findIndex((g) => g.id === id);
    if (old >= 0 && this.state.games[old].source?.url.toLowerCase() !== s.source.url.toLowerCase())
      throw new Error(`Another game here already uses the id "${id}".`);
    const folder = `${id}-${key.slice(0, 8)}`;
    renameSync(join(this.stageDir, key), join(this.gamesDir, folder));
    this.staged.delete(key);
    const entry = { id, from: "github", folder, manifest: s.manifest, source: s.source, addedAt: new Date().toISOString() };
    const previous = this.state.games[old];
    if (previous) this.state.games[old] = entry;
    else this.state.games.push(entry);
    this.write();
    if (previous) rmSync(join(this.gamesDir, previous.folder), { recursive: true, force: true });
    return id;
  }

  /** Players' saves are in their pods and browsers, so removing a game never touches them. */
  remove(id) {
    const entry = this.state.games.find((g) => g.id === id);
    if (!entry) return;
    this.state.games = this.state.games.filter((g) => g !== entry);
    this.write();
    if (entry.folder) rmSync(join(this.gamesDir, entry.folder), { recursive: true, force: true });
  }
}

/** Find jetsam.json in a download and pick out the game's files. */
export function unpack(zip, via) {
  const { files, comment } = readZip(zip);
  // GitHub wraps source downloads in one folder named after the repository.
  const wrap = via === "source" ? `${files[0]?.name.split("/")[0]}/` : "";
  const byPath = new Map(files.filter((f) => f.name.startsWith(wrap)).map((f) => [f.name.slice(wrap.length), f]));
  const file = byPath.get("jetsam.json");
  if (!file) throw new Error("This repository isn't Jetsam-compatible: it has no jetsam.json at the top.");
  const { manifest, errors } = readManifest(file.read().toString("utf8"));
  if (errors) throw new Error(`This game's jetsam.json needs fixing. ${errors.join(" ")}`);
  const prefix = manifest.root ? `${manifest.root}/` : "";
  const out = new Map();
  for (const [name, f] of byPath) {
    if (!name.startsWith(prefix)) continue;
    // Dotfiles and odd paths aren't part of a game.
    const path = safePath(name.slice(prefix.length));
    if (path) out.set(path, f.read());
  }
  const where = manifest.root ? ` in ${manifest.root}/` : "";
  if (!out.has(manifest.entry))
    throw new Error(
      `This repository doesn't contain its ready-to-play page (${manifest.entry}${where}). Games with a build step need to attach their built files to a release.`,
    );
  if (manifest.art && !out.has(manifest.art)) throw new Error(`The picture ${manifest.art}${where} is missing.`);
  return { manifest, files: out, commit: via === "source" && /^[0-9a-f]{40}$/.test(comment) ? comment : null };
}
