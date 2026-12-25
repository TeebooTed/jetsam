// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import assert from "node:assert/strict";
import { test } from "node:test";
import { parseProviders, settings, startPort } from "../server/port.mjs";
import { Updates } from "../server/updates.mjs";
import { SHA, fakeGitHub, starterZip, tempDir } from "./helpers.mjs";

async function open(t, env = {}) {
  const routes = { "https://codeload.github.com/ana/tide/zip/HEAD": starterZip({ name: "<b>Tide</b>" }) };
  const gh = fakeGitHub(routes);
  const cfg = {
    ...settings({ JETSAM_DATA: tempDir(t), JETSAM_PASSWORD: "open sesame", JETSAM_CATALOG: new URL("../src/catalog", import.meta.url).pathname, ...env }),
    port: 0, host: "127.0.0.1",
  };
  const port = await startPort(cfg, { fetchFn: gh.fetchFn, log() {} });
  t.after(() => port.close());
  const base = `http://127.0.0.1:${port.server.address().port}`;
  let cookie = "";
  const get = (path, headers = {}) => fetch(base + path, { headers: { cookie, ...headers }, redirect: "manual" });
  const post = async (action, body, headers = {}) => {
    const res = await fetch(`${base}/hub/${action}`, { method: "POST", headers: { "content-type": "application/json", cookie, ...headers }, body: JSON.stringify(body) });
    const set = res.headers.get("set-cookie");
    if (set) cookie = set.split(";")[0];
    return { status: res.status, body: await res.json(), set };
  };
  return { get, post, port, routes, asked: gh.asked };
}

test("only the owner can change the games", async (t) => {
  const { post, get } = await open(t);
  for (const [action, body] of [["add", { id: "steelmerc" }], ["remove", { id: "x" }], ["inspect", { link: "ana/tide" }], ["confirm", { key: "x" }]])
    assert.equal((await post(action, body)).status, 401, action);
  assert.equal((await post("login", { password: "wrong" })).status, 403);
  assert.equal((await post("login", { password: "open sesame" }, { origin: "null" })).status, 405, "not from a sandboxed game");
  assert.equal((await post("login", { password: "open sesame" }, { "content-type": "text/plain" })).status, 405, "not from another site");
  const ok = await post("login", { password: "open sesame" });
  assert.match(ok.set, /HttpOnly; SameSite=Strict/);
  assert.equal((await post("add", { id: "steelmerc" })).status, 200);
  assert.match(await (await get("/")).text(), /Play Steelmerc/);
});

test("password guessing is slowed down", async (t) => {
  const { post } = await open(t);
  for (let i = 0; i < 10; i++) assert.equal((await post("login", { password: `${i}` })).status, 403);
  assert.equal((await post("login", { password: "open sesame" })).status, 429);
});

test("an added game runs sandboxed", async (t) => {
  const { post, get } = await open(t);
  await post("login", { password: "open sesame" });
  const found = await post("inspect", { link: "https://github.com/ana/tide" });
  assert.equal(found.status, 200, JSON.stringify(found.body));
  assert.equal((await get("/packages/tide-pool/index.html")).status, 404, "not before it's added");
  await post("confirm", { key: found.body.key });

  const stage = await (await get("/play/tide-pool/")).text();
  assert.match(stage, /sandbox="allow-scripts allow-pointer-lock"/);
  assert.ok(!stage.includes("<b>Tide"), "names are escaped");
  assert.ok(!(await (await get("/")).text()).includes("<b>Tide"));

  for (const f of ["index.html", "game.js", "art.svg"]) {
    const res = await get(`/packages/tide-pool/${f}`);
    assert.equal(res.status, 200);
    const csp = res.headers.get("content-security-policy");
    assert.match(csp, /^sandbox allow-scripts/);
    assert.ok(!csp.includes("allow-same-origin"));
  }
  const direct = await get("/packages/tide-pool/index.html", { "sec-fetch-dest": "document" });
  assert.equal(direct.headers.get("location"), "/play/tide-pool/");
  assert.equal((await get("/port.json")).headers.get("access-control-allow-origin"), null);

  await post("remove", { id: "tide-pool" });
  assert.equal((await get("/play/tide-pool/")).status, 404);
  assert.equal((await get("/packages/tide-pool/game.js")).status, 404);
});

test("nothing outside the site is served", async (t) => {
  const { get } = await open(t);
  for (const path of ["/package.json", "/server/port.mjs", "/data/games.json", "/.git/config", "/css/..%2fpackage.json", "/css/%2e%2e/package.json", "/play/steelmerc/.server/main.mjs", "/steelmerc/docs/milestones.md", "/api/stats"])
    assert.equal((await get(path)).status, 404, path);
  for (const path of ["/", "/dock/", "/pod/", "/status/", "/help/", "/css/styles.css", "/games/steelmerc/", "/games/popblock/", "/healthz", "/metrics", "/robots.txt"])
    assert.equal((await get(path)).status, 200, path);
});

test("settings", () => {
  assert.deepEqual(parseProviders("Home pod=http://localhost:3000, https://pod.example/x?a=b"), [
    { name: "Home pod", issuer: "http://localhost:3000/" },
    { name: "pod.example", issuer: "https://pod.example/x?a=b" },
  ]);
  assert.equal(settings({ JETSAM_ORIGIN: "https://games.home/" }).origin, "https://games.home");
});

test("a shipped game's own server is reachable only where it should be", async (t) => {
  const { post, get } = await open(t);
  assert.equal((await get("/play/popblock/api/me")).status, 404, "not before it's added");
  await post("login", { password: "open sesame" });
  await post("add", { id: "popblock" });
  // The tests have no built games, so "starting" is as far as a request can get.
  for (const path of ["api/me", "auth/login", "lb/boards", "lb/periods"])
    assert.equal((await get(`/play/popblock/${path}`)).status, 503, path);
  // Reporting results to the leaderboard is for the game server only.
  for (const path of ["lb/submit", "lb/withdraw", "lb/boards%2f..%2fsubmit", ".server/main.mjs"])
    assert.equal((await get(`/play/popblock/${path}`)).status, 404, path);
  assert.equal((await get("/play/alleyrunner/api/me")).status, 404, "another game that isn't added");
  await post("remove", { id: "popblock" });
  assert.equal((await get("/play/popblock/api/me")).status, 404);
});

test("the owner, and nobody else, hears about a newer Jetsam and changed games", async (t) => {
  const { post, get, routes, port } = await open(t);
  const state = async () => (await get("/hub/state")).json();
  await post("login", { password: "open sesame" });
  const found = await post("inspect", { link: "https://github.com/ana/tide" });
  await post("confirm", { key: found.body.key });

  const api = "https://api.github.com/repos";
  routes[`${api}/TeebooTed/jetsam/releases/latest`] = Buffer.from('{"tag_name":"launcher-v99.0.0"}');
  routes[`${api}/ana/tide/commits/HEAD`] = Buffer.from(SHA);
  await port.updates.check();
  let s = await state();
  assert.equal(s.update.version, "99.0.0");
  assert.equal(s.update.url, "https://github.com/TeebooTed/jetsam/releases/tag/launcher-v99.0.0");
  assert.equal(s.games[0].update, undefined, "the same commit isn't news");

  routes[`${api}/ana/tide/commits/HEAD`] = Buffer.from("b".repeat(40));
  await port.updates.check();
  s = await state();
  assert.equal(s.games[0].update, true);
  assert.match(await (await get("/metrics")).text(), /of="jetsam"} 1\njetsam_updates_available{of="games"} 1/);
  const visitor = await (await get("/hub/state", { cookie: "" })).json();
  assert.equal(visitor.update, undefined);
  assert.equal(visitor.games[0].update, undefined);

  // GitHub being away changes nothing.
  for (const url of Object.keys(routes)) if (url.startsWith(api)) delete routes[url];
  await port.updates.check();
  assert.equal((await state()).update.version, "99.0.0");
});

test("a game from a release file is new when that file is newer than the copy here", () => {
  const entry = { id: "tide", from: "github", addedAt: "2026-12-24T00:00:00.000Z", source: { via: "release", commit: null } };
  const updates = new Updates({ library: null });
  assert.equal(updates.game(entry), false);
  updates.games.set("tide", { changedAt: Date.parse("2026-12-23") });
  assert.equal(updates.game(entry), false);
  updates.games.set("tide", { changedAt: Date.parse("2026-12-25") });
  assert.equal(updates.game(entry), true);
});

test("update checks can be switched off", async (t) => {
  const { port, asked, get } = await open(t, { JETSAM_UPDATE_CHECK: "off" });
  await port.updates.check();
  assert.deepEqual(asked, []);
  assert.ok(!(await (await get("/metrics")).text()).includes("jetsam_updates"));
});
