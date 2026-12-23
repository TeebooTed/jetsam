// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fetchGame, parseRepo } from "../server/github.mjs";
import { Library, unpack } from "../server/library.mjs";
import { readManifest, safePath } from "../server/manifest.mjs";
import { readZip } from "../server/zip.mjs";
import { fakeGitHub, makeZip, SHA, starterZip, tempDir } from "./helpers.mjs";

const SOURCE = "https://codeload.github.com/ana/tide/zip/HEAD";
const good = { jetsam: 1, id: "tide", name: "Tide", version: "1", summary: "A game." };
const library = (t, routes = {}, extra = {}) => {
  const dataDir = tempDir(t);
  const gh = fakeGitHub(routes);
  const options = { catalogDir: new URL("../src/catalog", import.meta.url).pathname, dataDir, fetchFn: gh.fetchFn, log() {}, ...extra };
  return { lib: new Library(options), options, dataDir, asked: gh.asked };
};

test("repository links", () => {
  for (const link of ["https://github.com/ana/tide", "github.com/ana/tide/", "ana/tide", "https://github.com/ana/tide.git", " https://www.github.com/ana/tide "])
    assert.equal(parseRepo(link)?.url, "https://github.com/ana/tide", link);
  assert.equal(parseRepo("https://github.com/ana/tide/tree/feature/x").ref, "feature/x");
  for (const link of ["", "tide", "http://github.com/ana/tide", "https://github.com.evil.example/ana/tide", "https://evil.example/ana/tide", "https://github.com/ana", "https://github.com/ana/tide/issues/1", "https://github.com/ana/..", "https://user@192.168.1.1/ana/tide", "file:///etc/passwd"])
    assert.equal(parseRepo(link), null, link);
});

test("downloads never leave GitHub's hosts", async () => {
  const { fetchFn, asked } = fakeGitHub({ [SOURCE]: "http://192.168.1.1/admin" });
  await assert.rejects(fetchGame(parseRepo("ana/tide"), fetchFn), /somewhere unexpected/);
  assert.ok(!asked.some((u) => u.includes("192.168")));
});

test("a release file wins over the source, unless the link names a branch", async () => {
  const zip = makeZip({ "jetsam.json": "{}" });
  const { fetchFn } = fakeGitHub({
    "https://github.com/ana/tide/releases/latest/download/jetsam-game.zip": "https://release-assets.githubusercontent.com/x",
    "https://release-assets.githubusercontent.com/x": zip,
    "https://codeload.github.com/ana/tide/zip/dev": zip,
  });
  assert.equal((await fetchGame(parseRepo("ana/tide"), fetchFn)).via, "release");
  assert.equal((await fetchGame(parseRepo("https://github.com/ana/tide/tree/dev"), fetchFn)).via, "source");
  await assert.rejects(fetchGame(parseRepo("ana/other"), fetchFn), /no public repository/);
});

test("manifests are checked and cleaned", () => {
  assert.deepEqual(readManifest(JSON.stringify(good)).manifest.save, { merge: "best", stats: [] });
  assert.equal(readManifest(JSON.stringify({ ...good, service: "x" })).manifest.service, undefined);
  assert.match(readManifest(JSON.stringify({ ...good, name: "Tide\u202Eevil" })).manifest.name, /^Tide evil$/);
  assert.match(readManifest(JSON.stringify({ ...good, jetsam: 2 })).errors[0], /newer Jetsam/);
  for (const bad of [{ id: "../x" }, { id: "X" }, { name: "" }, { entry: "../index.html" }, { entry: "a.js" }, { root: "/etc" }, { color: "red;}" }, { art: "x.html" }, { save: { merge: "sum" } }, { features: "x" }])
    assert.ok(readManifest(JSON.stringify({ ...good, ...bad })).errors, JSON.stringify(bad));
  assert.ok(readManifest("nope").errors);
});

test("paths stay inside the game's folder", () => {
  assert.equal(safePath("a/./b.js"), "a/b.js");
  for (const p of ["../a", "a/../../b", "/a", "a\\..\\b", "C:x", ".git/config", "a/.env", "", "\0"]) assert.equal(safePath(p), null, p);
});

test("hostile ZIP files", () => {
  assert.throws(() => readZip(Buffer.from("hello")), /isn't a ZIP/);
  // Says it holds 10 bytes, unpacks to a megabyte.
  const bomb = makeZip({ "x/a": { data: Buffer.alloc(1 << 20), size: 10 } });
  assert.throws(() => readZip(bomb).files[0].read(), /damaged/);
  assert.throws(() => readZip(makeZip({ a: { data: "x", size: 0x7fffffff } })), /too large/);
  const link = readZip(makeZip({ a: { data: "/etc/passwd", mode: 0o120777 }, b: "ok" }));
  assert.deepEqual(link.files.map((f) => f.name), ["b"]);
  const { files } = unpack(makeZip({ "r/jetsam.json": JSON.stringify(good), "r/index.html": "x", "r/../../evil": "x", "r/.git/config": "x" }), "source");
  assert.deepEqual([...files.keys()].sort(), ["index.html", "jetsam.json"]);
});

test("a repository that isn't compatible says why", async (t) => {
  const { lib } = library(t, {
    [SOURCE]: makeZip({ "tide-HEAD/README.md": "hi" }),
    "https://codeload.github.com/ana/build/zip/HEAD": makeZip({ "b/jetsam.json": JSON.stringify({ ...good, root: "dist" }), "b/src/x.ts": "" }),
  });
  await assert.rejects(lib.inspect("ana/tide"), /no jetsam\.json/);
  await assert.rejects(lib.inspect("ana/build"), /index\.html in dist\/\).*release/);
});

test("check, add, update and remove a GitHub game", async (t) => {
  const routes = { [SOURCE]: starterZip() };
  const { lib, options, dataDir } = library(t, routes);
  const found = await lib.inspect("ana/tide");
  assert.equal(found.source.commit, SHA);
  assert.equal(lib.list().length, 0, "checking adds nothing");
  lib.confirm(found.key);
  const [g] = lib.list();
  assert.equal(g.id, "tide-pool");
  assert.equal(g.bay, "07");
  assert.ok(existsSync(join(g.dir, "game.js")));
  assert.throws(() => lib.confirm(found.key), /expired/);

  // Still there after a restart, and a leftover download isn't.
  await lib.inspect("ana/tide");
  assert.equal(new Library(options).list()[0].id, "tide-pool");
  assert.equal(readdirSync(join(dataDir, "staging")).length, 0);

  routes[SOURCE] = starterZip({ version: "2.0.0" }, "b".repeat(40));
  const next = await lib.inspect("ana/tide");
  assert.equal(next.replaces, "1.0.0");
  lib.confirm(next.key);
  assert.equal(lib.get("tide-pool").version, "2.0.0");
  assert.equal(readdirSync(join(dataDir, "games")).length, 1, "the old version is gone");

  lib.remove("tide-pool");
  assert.equal(lib.list().length, 0);
  assert.equal(readdirSync(join(dataDir, "games")).length, 0);
});

test("a game can't take over another game's id", async (t) => {
  const { lib } = library(t, {
    [SOURCE]: starterZip(),
    "https://codeload.github.com/eve/tide/zip/HEAD": starterZip(),
    "https://codeload.github.com/eve/mech/zip/HEAD": starterZip({ id: "steelmerc", service: "steelmerc" }),
  });
  await assert.rejects(lib.inspect("eve/mech"), /ships with Jetsam/);
  lib.confirm((await lib.inspect("ana/tide")).key);
  await assert.rejects(lib.inspect("eve/tide"), /already uses the id/);
});

test("games that ship with Jetsam", (t) => {
  const { lib } = library(t, {}, { preinstall: ["steelmerc", "nope"] });
  assert.deepEqual(lib.list().map((g) => [g.id, g.bay, g.service]), [["steelmerc", "01", "steelmerc"]]);
  assert.deepEqual(lib.available().map((m) => m.id).sort(), ["alleyrunner", "popblock"]);
  lib.remove("steelmerc");
  assert.ok(lib.available().some((m) => m.id === "steelmerc"));
  lib.addFromCatalog("steelmerc");
  assert.throws(() => lib.addFromCatalog("nope"), /doesn't ship/);
});
