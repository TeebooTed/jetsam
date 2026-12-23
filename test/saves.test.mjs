// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import assert from "node:assert/strict";
import { test } from "node:test";
import { GameSave, LocalSaves, makeSave, mergeDocs, parseSave } from "../src/sdk/saves.js";

class Storage extends Map {
  getItem(k) { return this.get(k) ?? null; }
  setItem(k, v) { this.set(k, v); }
  removeItem(k) { this.delete(k); }
}
/** A pod with real conditional writes. */
class FakePod {
  constructor(webId = "https://ana.example/#me") { Object.assign(this, { webId, files: {}, rev: 0, down: false, writes: 0 }); }
  async readSave(g) {
    if (this.down) throw new Error("down");
    const f = this.files[g];
    await this.onRead?.();
    return f ? { ...f } : null;
  }
  async writeSave(g, doc, etag) {
    if (this.down) throw new Error("down");
    if ((this.files[g]?.etag ?? null) !== etag) return false;
    this.files[g] = { body: JSON.stringify(doc), etag: `"${++this.rev}"` };
    this.writes++;
    return true;
  }
  data(g) { return JSON.parse(this.files[g].body).data; }
}
const at = (s) => new Date(Date.UTC(2026, 0, 1, 0, 0, s));
const open = (storage, rule = "best") => new GameSave({ game: "tide", rule, local: new LocalSaves(storage), delay: 1e6 });

test("merging keeps the best of both, whichever way round", () => {
  const a = makeSave("tide", { best: 9, days: { mon: 3 }, themes: ["a", "b"], look: "a" }, at(1));
  const b = makeSave("tide", { best: 5, days: { mon: 1, tue: 4 }, themes: ["b", "c"], look: "b", extra: 1 }, at(2));
  const m = mergeDocs("best", a, b).data;
  assert.deepEqual({ ...m, themes: [...m.themes].sort() }, { best: 9, days: { mon: 3, tue: 4 }, themes: ["a", "b", "c"], look: "b", extra: 1 });
  assert.deepEqual(mergeDocs("best", b, a).data, m);
  assert.deepEqual(mergeDocs("best", mergeDocs("best", a, b), b).data, m, "merging again changes nothing");
  assert.equal(mergeDocs("latest", a, b).data.best, 5);
});

test("only this game's well-formed saves are read", () => {
  assert.ok(parseSave(JSON.stringify(makeSave("tide", {})), "tide"));
  for (const bad of ["", "{}", "[]", JSON.stringify(makeSave("other", {})), JSON.stringify({ ...makeSave("tide", {}), version: 2 }), JSON.stringify(makeSave("tide", []))])
    assert.equal(parseSave(bad, "tide"), null, bad);
});

test("guest progress moves into the pod on connecting", async () => {
  const storage = new Storage();
  const pod = new FakePod();
  pod.files.tide = { body: JSON.stringify(makeSave("tide", { best: 3, rows: 50 }, at(1))), etag: '"0"' };
  const s = open(storage);
  s.update({ best: 8, rows: 10 });
  assert.equal(s.state, "local");
  await s.attach(pod);
  assert.equal(s.state, "synced");
  assert.deepEqual(pod.data("tide"), { best: 8, rows: 50 });
  assert.equal(open(storage).data, null, "the next guest starts fresh");
});

test("two devices saving at once both keep their progress", async () => {
  const pod = new FakePod();
  const a = open(new Storage());
  const b = open(new Storage());
  await a.attach(pod);
  await b.attach(pod);
  a.update({ best: 5, coins: 1 });
  b.update({ best: 2, coins: 7 });
  // b writes between a's read and a's write.
  let once = true;
  pod.onRead = async () => { if (once) { once = false; await b.sync(); } };
  await a.sync();
  assert.deepEqual(pod.data("tide"), { best: 5, coins: 7 });
});

test("an unreachable pod loses nothing", async () => {
  const pod = new FakePod();
  const storage = new Storage();
  const s = open(storage);
  await s.attach(pod);
  pod.down = true;
  s.update({ best: 4 });
  await s.sync();
  assert.equal(s.state, "offline");
  pod.down = false;
  const later = open(storage);
  await later.attach(pod);
  assert.deepEqual(pod.data("tide"), { best: 4 });
  clearTimeout(s.timer);
});

test("a save from a newer Jetsam is left alone", async () => {
  const pod = new FakePod();
  pod.files.tide = { body: JSON.stringify({ ...makeSave("tide", { best: 99 }), version: 9 }), etag: '"0"' };
  const s = open(new Storage());
  s.update({ best: 1 });
  await s.attach(pod);
  assert.equal(s.state, "offline");
  assert.equal(pod.writes, 0);
  clearTimeout(s.timer);
});

test("nothing is written when nothing changed", async () => {
  const pod = new FakePod();
  const s = open(new Storage());
  await s.attach(pod);
  assert.equal(pod.writes, 0, "no empty save");
  s.update({ best: 1 });
  await s.sync();
  await s.sync();
  assert.equal(pod.writes, 1);
});
