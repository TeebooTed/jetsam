// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// The hub's side of saving. Games never touch this: they hand their progress to the hub
// (src/sdk/jetsam.js), and the hub writes it to this browser at once and to the player's pod
// shortly after.

export const SAVE_VERSION = 1;
export const MAX_SAVE_BYTES = 256 * 1024;
const GUEST = "guest";
const key = (game, owner) => `jetsam:save:${game}:${owner ?? GUEST}`;

/** Parse and check a save document. Returns null for anything that isn't this game's save. */
export function parseSave(text, game) {
  try {
    const doc = typeof text === "string" ? JSON.parse(text) : text;
    if (!isRecord(doc) || doc.game !== game || !isRecord(doc.data)) return null;
    if (!Number.isInteger(doc.version) || doc.version < 1 || doc.version > SAVE_VERSION) return null;
    if (Number.isNaN(Date.parse(doc.savedAt))) return null;
    return doc;
  } catch {
    return null;
  }
}
export function makeSave(game, data, now = new Date()) {
  return { game, version: SAVE_VERSION, savedAt: now.toISOString(), data };
}
const isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);

/**
 * Two copies of a save drift apart when a player uses two devices or the pod was offline.
 * The game's manifest says how to bring them together:
 *   "best"    numbers keep the higher value, lists are combined, anything else comes from the newer copy
 *   "latest"  the newer copy wins outright (for progress that can go down, like money)
 */
export function mergeDocs(rule, a, b) {
  if (!a || !b) return a ?? b ?? null;
  const [old, recent] = Date.parse(b.savedAt) >= Date.parse(a.savedAt) ? [a, b] : [b, a];
  if (rule === "latest") return recent;
  return { ...recent, data: best(old.data, recent.data) };
}
function best(old, recent) {
  if (recent === undefined) return old;
  if (typeof old === "number" && typeof recent === "number") return Math.max(old, recent);
  if (Array.isArray(old) && Array.isArray(recent)) {
    const seen = new Set(recent.map(stable));
    return [...recent, ...old.filter((v) => !seen.has(stable(v)))];
  }
  if (isRecord(old) && isRecord(recent)) {
    const keys = new Set([...Object.keys(old), ...Object.keys(recent)]);
    return Object.fromEntries([...keys].map((k) => [k, best(old[k], recent[k])]));
  }
  return recent;
}

/** Browser copies, one per pod owner plus one for guests. `storage` is injectable for tests. */
export class LocalSaves {
  constructor(storage = globalThis.localStorage) {
    this.storage = storage;
  }
  read(game, owner) {
    try {
      return parseSave(this.storage.getItem(key(game, owner)), game);
    } catch {
      return null; // storage blocked: play on without a stored copy
    }
  }
  /** Returns false when the browser refused to store it. */
  write(game, owner, doc) {
    try {
      this.storage.setItem(key(game, owner), JSON.stringify(doc));
      return true;
    } catch {
      return false;
    }
  }
  remove(game, owner) {
    try {
      this.storage.removeItem(key(game, owner));
    } catch {
      /* nothing stored */
    }
  }
}

/** One game's save. `state` is "local" | "syncing" | "synced" | "offline" | "unsaved". */
export class GameSave {
  constructor({ game, rule = "best", local = new LocalSaves(), delay = 1500 }) {
    Object.assign(this, { game, rule, local, delay });
    this.owner = null;
    this.pod = null;
    this.timer = null;
    this.running = null;
    this.again = false;
    this.failures = 0;
    this.error = null;
    this.state = "local";
    this.onChange = () => {};
    this.doc = local.read(game, null);
  }
  get data() {
    return this.doc?.data ?? null;
  }

  update(data) {
    const doc = makeSave(this.game, data);
    this.doc = this.rule === "latest" ? doc : mergeDocs(this.rule, this.doc, doc);
    const stored = this.local.write(this.game, this.owner, this.doc);
    if (this.pod) this.schedule(this.delay);
    else this.set(stored ? "local" : "unsaved");
  }

  /** Bring in another copy, such as a downloaded file. */
  absorb(doc) {
    this.doc = mergeDocs(this.rule, this.doc, doc);
    this.local.write(this.game, this.owner, this.doc);
    return this.sync();
  }

  /** Attach a connected pod: `{ webId, readSave(game), writeSave(game, doc, etag) }`. */
  async attach(pod) {
    // Progress made before connecting moves into the pod; it then stops being the guest's.
    const guest = this.local.read(this.game, null);
    this.doc = mergeDocs(this.rule, this.local.read(this.game, pod.webId), guest);
    this.pod = pod;
    this.owner = pod.webId;
    if (guest && this.local.write(this.game, this.owner, this.doc)) this.local.remove(this.game, null);
    await this.sync();
  }

  set(state) {
    this.state = state;
    this.onChange(this);
  }
  schedule(ms) {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.sync(), ms);
    this.timer.unref?.();
  }

  /** Read the pod's copy, merge, write back. Runs one at a time; never throws. */
  sync() {
    if (!this.pod) return Promise.resolve();
    clearTimeout(this.timer);
    if (this.running) {
      this.again = true;
      return this.running;
    }
    this.running = this.syncLoop().finally(() => (this.running = null));
    return this.running;
  }

  async syncLoop() {
    this.set("syncing");
    try {
      let attempts = 0;
      do {
        if (++attempts > 6) throw new Error("the pod's copy kept changing");
        this.again = false;
        const remote = await this.pod.readSave(this.game);
        const theirs = remote ? parseSave(remote.body, this.game) : null;
        // Never overwrite something we can't read: it may come from a newer Jetsam.
        if (remote && !theirs) throw new Error("the save in your pod isn't one this version can read");
        this.doc = mergeDocs(this.rule, this.doc, theirs);
        if (!this.doc) continue; // nothing saved anywhere yet
        this.local.write(this.game, this.owner, this.doc);
        if (theirs && stable(theirs.data) === stable(this.doc.data)) continue;
        // A refused write means another device got there first: read, merge and try again.
        if (!(await this.pod.writeSave(this.game, this.doc, remote?.etag ?? null))) this.again = true;
      } while (this.again);
      this.failures = 0;
      this.error = null;
      this.set("synced");
    } catch (e) {
      this.error = e;
      this.failures++;
      this.set("offline");
      this.schedule(Math.min(60_000, 2000 * 2 ** this.failures));
    }
  }
}

/** JSON with sorted keys, to compare values whatever order they were written in. */
function stable(v) {
  if (Array.isArray(v)) return `[${v.map(stable).join(",")}]`;
  if (isRecord(v))
    return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join(",")}}`;
  return JSON.stringify(v) ?? "null";
}
