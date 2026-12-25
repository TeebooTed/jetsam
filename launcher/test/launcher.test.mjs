// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Drives the real app the way a player would. JETSAM_APP tests an installed or packaged copy
// instead of this folder; JETSAM_SHOTS keeps screenshots.
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { _electron } from "playwright-core";
import { Library, readCatalog, resolveInside } from "../library.mjs";
import { isNewer } from "../releases.mjs";
import { updateServer } from "./update-server.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = mkdtempSync(join(tmpdir(), "jetsam-"));
const shots = process.env.JETSAM_SHOTS;
if (shots) mkdirSync(shots, { recursive: true });
// Pictures are only for people to look at. Without a graphics card a moving game can take too long
// to photograph, so a missed one is reported and the checks carry on.
const shot = async (page, name) => {
  if (!shots) return;
  await page
    .screenshot({ path: join(shots, `${name}.png`) })
    .catch((e) => console.log(`no picture of ${name}: ${e.message.split("\n")[0]}`));
};
const step = async (name, fn) => {
  await fn();
  console.log(`PASS  ${name}`);
};

await step("files outside a game's folder can't be asked for", () => {
  const base = join(root, "games", "popblock");
  assert.equal(resolveInside(base, "/"), join(base, "index.html"));
  for (const bad of ["/../catalog.json", "/%2e%2e/catalog.json", "/..%5ccatalog.json", "/%00", "/%"])
    assert.ok([null].includes(resolveInside(base, bad)) || resolveInside(base, bad).startsWith(base + sep), bad);
});

await step("an unreadable library file means choosing again; unknown games are dropped", () => {
  const catalog = readCatalog(join(root, "games"));
  const file = join(data, "x.json");
  writeFileSync(file, "{oops");
  assert.equal(new Library(file, catalog).added, null);
  writeFileSync(file, '{"added":["popblock","gone"]}');
  assert.deepEqual(new Library(file, catalog).added, ["popblock"]);
});

await step("versions are compared as numbers", () => {
  assert.ok(isNewer("0.1.10", "0.1.9") && isNewer("1.0.0", "0.9.9"));
  assert.ok(!isNewer("0.1.3", "0.1.3") && !isNewer("0.1.3", "0.2.0"));
});

const github = await updateServer("99.0.0");
async function start() {
  const app = await _electron.launch({
    ...(process.env.JETSAM_APP ? { executablePath: process.env.JETSAM_APP } : {}),
    args: [
      ...(process.env.JETSAM_APP ? [] : [root]),
      // Root in a container has no sandbox to use; players' copies keep theirs.
      ...(process.platform === "linux" && process.getuid() === 0 ? ["--no-sandbox"] : []),
      // Windows and Linux test machines have no graphics card; Macs use their own.
      ...((process.env.CI && process.platform !== "darwin") || process.env.JETSAM_SOFTWARE_GL ? ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] : []),
    ],
    env: { ...process.env, JETSAM_USER_DATA: join(data, "user"), JETSAM_UPDATE_SERVER: github.url },
    timeout: 60000,
  });
  const page = await app.firstWindow();
  await page.locator(".card").first().waitFor();
  return { app, page };
}
const names = (page) => page.locator(".card h2").allTextContents();
async function play({ app, page }, name) {
  const [game] = await Promise.all([
    app.waitForEvent("window"),
    page.getByRole("button", { name: `Play ${name}` }).click(),
  ]);
  const errors = [];
  game.on("pageerror", (e) => errors.push(e.message));
  await game.waitForLoadState("load");
  // Load again with the listeners in place, so errors from the first moments are caught too.
  await game.reload();
  await game
    .locator("canvas")
    .first()
    .waitFor({ timeout: 30000 })
    .catch(async (e) => {
      const gl = await game.evaluate(() => {
        const g = document.createElement("canvas").getContext("webgl2");
        return g ? g.getParameter(g.VERSION) : "no WebGL 2";
      });
      throw new Error(`${name} didn't start (${gl}): ${errors.join("; ") || e.message}`);
    });
  return { game, errors };
}
const closeGame = async (game) => {
  await game.close();
  await new Promise((r) => setTimeout(r, 300));
};

let run = await start();
await step("first run asks which games to add", async () => {
  assert.equal(await run.page.locator("h1").textContent(), "Choose your games");
  assert.deepEqual(await names(run.page), ["Steelmerc", "PopBlock", "AlleyRunner"]);
  assert.equal(await run.page.locator("#pods").isVisible(), false);
  assert.equal(await run.page.locator("#updates-on input").isChecked(), true);
  await shot(run.page, "choose");
  assert.deepEqual(github.asked, [], "GitHub isn't asked before the player has seen the setting");
  await run.page.locator(".pick", { hasText: "Steelmerc" }).click();
  await run.page.getByRole("button", { name: "Add 2 games" }).click();
  assert.deepEqual(await names(run.page), ["PopBlock", "AlleyRunner"]);
});

await step("a new version is announced, and that can be switched off", async () => {
  const notice = run.page.locator("#update-text", { hasText: "Jetsam 99.0.0 is out" });
  await notice.waitFor();
  await shot(run.page, "update");
  await run.page.locator("#updates-on input").uncheck();
  await notice.waitFor({ state: "hidden" });
});

await step("a game opens in its own window, offline, with no access to the launcher", async () => {
  const { game, errors } = await play(run, "PopBlock");
  await game.waitForTimeout(1500);
  await shot(game, "popblock");
  const seen = await game.evaluate(async () => {
    localStorage.setItem("jetsam-test", "kept");
    const get = (u) => fetch(u).then((r) => r.status, () => "blocked");
    return {
      bridge: typeof window.jetsam,
      node: typeof window.require,
      web: await get("https://example.com/"),
      api: await get("/api/me"),
      other: await get("jetsam://launcher/index.html"),
    };
  });
  assert.deepEqual(seen, { bridge: "undefined", node: "undefined", web: "blocked", api: 503, other: "blocked" });
  assert.deepEqual(errors, []);
  await closeGame(game);
});

await step("choices and progress are still there after a restart", async () => {
  await run.app.close();
  run = await start();
  assert.equal(await run.page.locator("h1").textContent(), "Your games");
  assert.equal(await run.page.locator("#pods").isVisible(), true);
  assert.deepEqual(await names(run.page), ["PopBlock", "AlleyRunner"]);
  assert.equal(await run.page.locator("#updates-on input").isChecked(), false);
  assert.deepEqual(github.asked, ["latest"], "at most one question a day");
  const { game } = await play(run, "PopBlock");
  assert.equal(await game.evaluate(() => localStorage.getItem("jetsam-test")), "kept");
  await closeGame(game);
});

await step("a game can be added later", async () => {
  await run.page.getByRole("button", { name: "Add games" }).click();
  await run.page.locator(".pick", { hasText: "Steelmerc" }).click();
  await run.page.getByRole("button", { name: "Add 1 game" }).click();
  assert.deepEqual(await names(run.page), ["Steelmerc", "PopBlock", "AlleyRunner"]);
  await shot(run.page, "library");
});

await step("AlleyRunner and Steelmerc start without errors", async () => {
  for (const name of ["AlleyRunner", "Steelmerc"]) {
    const { game, errors } = await play(run, name);
    if (name === "Steelmerc") {
      // Without a server there is nothing to log in to: it opens straight on the match menu.
      await game.locator(".play").click({ timeout: 40000 });
      await game.locator(".clock").waitFor({ timeout: 40000 });
    }
    await game.waitForTimeout(2500);
    await shot(game, name.toLowerCase());
    assert.deepEqual(errors, [], name);
    await closeGame(game);
  }
});

await step("removing a game can delete its progress", async () => {
  await run.app.evaluate(({ dialog }) => {
    dialog.showMessageBox = async () => ({ response: 1 });
  });
  await run.page.getByRole("button", { name: "Remove PopBlock" }).click();
  await run.page.getByRole("button", { name: "Remove PopBlock" }).waitFor({ state: "detached" });
  await run.page.getByRole("button", { name: "Add games" }).click();
  await run.page.locator(".pick", { hasText: "PopBlock" }).click();
  await run.page.getByRole("button", { name: "Add 1 game" }).click();
  const { game } = await play(run, "PopBlock");
  assert.equal(await game.evaluate(() => localStorage.getItem("jetsam-test")), null);
  await closeGame(game);
});

await run.app.close();
github.close();
rmSync(data, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
console.log("LAUNCHER: PASS");
