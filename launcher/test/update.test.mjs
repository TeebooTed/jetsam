// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Updates a real installed copy to a newer build, the way a player would.
//   JETSAM_APP   the installed app, or the AppImage. It gets replaced.
//   JETSAM_NEXT  the folder electron-builder made for the newer version.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { _electron } from "playwright-core";
import { updateServer } from "./update-server.mjs";

const { JETSAM_APP: executablePath, JETSAM_NEXT: next } = process.env;
const windows = process.platform === "win32";
const feed = join(next, windows ? "latest.yml" : "latest-linux.yml");
const version = /^version: (.+)$/m.exec(readFileSync(feed, "utf8"))[1];
const data = mkdtempSync(join(tmpdir(), "jetsam-update-"));
const server = await updateServer(version, next);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function start() {
  const app = await _electron.launch({
    executablePath,
    args: process.platform === "linux" ? ["--no-sandbox"] : [],
    // The restarted copy gets no arguments, and test machines have no sandbox for an AppImage.
    env: { ...process.env, JETSAM_USER_DATA: data, JETSAM_UPDATE_SERVER: server.url, ELECTRON_DISABLE_SANDBOX: "1" },
    timeout: 60000,
  });
  const page = await app.firstWindow();
  await page.locator(".card").first().waitFor();
  return { app, page };
}
const questions = () => server.asked.filter((n) => n === "latest").length;
const powershell = (command) => execFileSync("powershell", ["-NoProfile", "-Command", command], { encoding: "utf8" });
/**
 * Did the new version open by itself? On Linux it asks this server again on its first start.
 * Windows opens it as if from the desktop, without this test's settings, so look for the program.
 */
function reopened(asked, closedAt) {
  if (!windows) return questions() > asked;
  const seconds = Math.floor(closedAt / 1000);
  const found = powershell(
    `@(Get-Process Jetsam -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq '${executablePath}' -and ([DateTimeOffset]$_.StartTime).ToUnixTimeSeconds() -ge ${seconds} }).Count`,
  );
  return Number(found) > 0;
}
function stopAll() {
  try {
    if (windows) execFileSync("taskkill", ["/F", "/T", "/IM", basename(executablePath)], { stdio: "ignore" });
    else execFileSync("pkill", ["-x", "jetsam"], { stdio: "ignore" });
  } catch {
    /* nothing running */
  }
}

try {
  let { app, page } = await start();
  const before = await page.locator("#version").textContent();
  assert.notEqual(before, `Version ${version}`);
  assert.ok(!server.asked.includes("latest"), "nothing is asked before the first choice of games");
  await page.locator(".pick", { hasText: "Steelmerc" }).click();
  await page.getByRole("button", { name: "Add 2 games" }).click();
  await page.locator("#update-text", { hasText: `Jetsam ${version} is out` }).waitFor();
  console.log(`PASS  ${before} says ${version} is out`);

  // A damaged download must never be installed.
  const good = readFileSync(feed);
  writeFileSync(feed, good.toString().replace(/sha512: ./g, (s) => `sha512: ${s.endsWith("A") ? "B" : "A"}`));
  await page.getByRole("button", { name: "Update now" }).click();
  await page.locator("#update-text", { hasText: "couldn't update itself" }).waitFor({ timeout: 120000 });
  writeFileSync(feed, good);
  await app.close();
  ({ app, page } = await start());
  assert.equal(await page.locator("#version").textContent(), before);
  console.log("PASS  a download that doesn't match its checksum is refused");

  const asked = questions();
  // Not Playwright's "close" event: that also waits for the new copy, which shares the old one's output.
  const closed = new Promise((done, fail) => {
    app.process().once("exit", done);
    setTimeout(() => fail(new Error("the app didn't close to update")), 180000).unref();
  });
  await page.getByRole("button", { name: "Update now" }).click();
  await closed;
  const closedAt = Date.now();
  for (let i = 0; !reopened(asked, closedAt); i++) {
    if (i === 60) throw new Error(`the new version didn't open by itself. ${windows ? powershell(`Get-Process *Jetsam* | Format-List Path, StartTime, FileVersion; (Get-Item '${executablePath}').VersionInfo.FileVersion`) : ""}`);
    await wait(1000);
  }
  console.log("PASS  one click downloads, installs and reopens");
  await wait(3000);
  stopAll();
  await wait(2000);

  ({ app, page } = await start());
  assert.equal(await page.locator("#version").textContent(), `Version ${version}`);
  assert.deepEqual(await page.locator(".card h2").allTextContents(), ["PopBlock", "AlleyRunner"]);
  assert.equal(await page.locator("#update").isVisible(), false);
  console.log(`PASS  it's now ${version}, with the same games`);
  await app.close();
} finally {
  stopAll();
  server.close();
  await wait(2000); // let go of the folder first
  rmSync(data, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
}
console.log("UPDATE: PASS");
