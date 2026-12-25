// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Once a day, ask GitHub whether there is a newer Jetsam, or newer files for the games added from
// GitHub. It only tells the owner; nothing is ever installed from here.
import { readFileSync } from "node:fs";
import { isNewer, latestVersion, releasePage } from "../launcher/releases.mjs";
import { RELEASE_ASSET, parseRepo } from "./github.mjs";

const DAY = 24 * 3600_000;
/** The desktop app and the hub are released together, under one version. */
export const VERSION = JSON.parse(readFileSync(new URL("../launcher/package.json", import.meta.url), "utf8")).version;

async function api(path, fetchFn, accept) {
  const res = await fetchFn(`https://api.github.com/repos/${path}`, {
    headers: { accept, "user-agent": "Jetsam" },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  return res;
}

/** What GitHub has now for an added game: { commit } for source, { changedAt } for a release file. */
async function newest(source, fetchFn) {
  const { owner, repo } = parseRepo(source.url);
  if (source.via === "release") {
    const release = await (await api(`${owner}/${repo}/releases/latest`, fetchFn, "application/vnd.github+json")).json();
    const asset = release.assets?.find((a) => a.name === RELEASE_ASSET);
    return { changedAt: Date.parse(asset?.updated_at) || 0 };
  }
  const ref = (source.ref ?? "HEAD").split("/").map(encodeURIComponent).join("/");
  const commit = (await (await api(`${owner}/${repo}/commits/${ref}`, fetchFn, "application/vnd.github.sha")).text()).trim();
  if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error("GitHub's answer wasn't a commit");
  return { commit };
}

export class Updates {
  constructor({ library, on = true, version = VERSION, fetchFn = fetch, log = console.log }) {
    Object.assign(this, { library, on, version, fetchFn, log });
    this.latest = null;
    this.games = new Map(); // id → what newest() said
  }

  /** The newer Jetsam, or null. */
  jetsam() {
    return this.latest && isNewer(this.latest, this.version) ? { version: this.latest, url: releasePage(this.latest) } : null;
  }
  /** Has GitHub got something newer than the copy on this port? */
  game(entry) {
    const found = this.games.get(entry.id);
    if (!found || entry.from !== "github") return false;
    if (found.commit) return !!entry.source.commit && found.commit !== entry.source.commit;
    return found.changedAt > Date.parse(entry.addedAt);
  }

  async check() {
    if (!this.on) return;
    const told = this.jetsam()?.version;
    try {
      this.latest = await latestVersion(this.fetchFn);
    } catch (e) {
      this.log(`Couldn't check for a new Jetsam: ${e.message}`);
    }
    const now = this.jetsam();
    if (now && now.version !== told) this.log(`Jetsam ${now.version} is out; this is ${this.version}. ${now.url}`);
    const added = this.library.state.games.filter((g) => g.from === "github");
    for (const id of this.games.keys()) if (!added.some((g) => g.id === id)) this.games.delete(id);
    for (const entry of added) {
      try {
        this.games.set(entry.id, await newest(entry.source, this.fetchFn));
      } catch (e) {
        this.log(`Couldn't check ${entry.id} for an update: ${e.message}`);
      }
    }
  }
  start() {
    if (!this.on) return;
    void this.check();
    this.timer = setInterval(() => void this.check(), DAY);
    this.timer.unref();
  }
  stop() {
    clearInterval(this.timer);
  }
}
