// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// M3 acceptance in a real browser (milestones.md › M3):
//   Ragnar logs in on a local pod, paints his Corsair, reloads the page, logs in again and sees
//   the same paint. A hand-edited save is rejected.
// Needs: `pnpm pod` (local Community Solid Server), `pnpm pod:seed`, `pnpm dev`, and Playwright.
// Usage: node scripts/m3-acceptance.cjs [screenshot-dir]
// Resets Ragnar's games/ folder on the local test pod first, so he starts as a new player.
const { chromium } = require("playwright");
const { rmSync, readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const APP = "http://localhost:5173/";
const POD_DATA = join(__dirname, "..", ".pod-data");
const dir = process.argv[2] || ".";
const results = [];
const check = (name, ok, detail = "") => {
  const line = `${ok ? "PASS" : "FAIL"}  ${name}  ${detail}`;
  results.push(ok);
  console.log(line);
};

(async () => {
  rmSync(join(POD_DATA, "ragnar", "games"), { recursive: true, force: true });
  const b = await chromium.launch({
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 720 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  const me = () => p.evaluate(async () => (await fetch("/api/me")).json());

  async function login() {
    await p.goto(APP);
    await p.click("button[data-issuer]");
    await p.waitForURL(/localhost:3001/);
    const back = /localhost:5173\/(\?.*)?$/;
    // The pod shows its login form, then consent, unless it remembers us and bounces straight back.
    for (let i = 0; i < 2 && !back.test(p.url()); i++) {
      await Promise.race([p.waitForSelector("#email, #authorize"), p.waitForURL(back)]);
      if (await p.locator("#email").count()) {
        await p.fill("#email", "ragnar@pod.test");
        await p.fill("#password", "steelmerc-dev-ragnar");
        await p.click("button[name=submit]");
        await p.waitForURL(/consent|localhost:5173/);
      } else if (await p.locator("#authorize").count()) {
        await p.click("#authorize");
        await p.waitForURL(back, { timeout: 30000 });
      }
    }
    await p.waitForURL(back, { timeout: 30000 });
  }

  // 1. First login: Solid-OIDC at the local pod, age gate, new save with only a Gull.
  await login();
  await p.waitForSelector("text=BEFORE YOU PLAY");
  check("age gate shown on first login", true);
  await p.click('button[data-b="18+"]');
  await p.waitForSelector(".hangar-panel");
  let v = await me();
  check("logged in as Ragnar", v.webId === "http://localhost:3001/ragnar/profile/card#me", v.webId);
  check(
    "new player owns only a Gull",
    JSON.stringify(Object.keys(v.save.hangar.mechs)) === '["gull"]' && v.save.commendations === 0,
  );
  const player = readFileSync(join(POD_DATA, "ragnar", "games", "shared", "player.ttl"), "utf8");
  check("age bracket written to the pod", /ageAffirmed[^.]*18\+/.test(player));

  // 2. Dev-granted commendations; plate and refit the Gull; buy and paint a Corsair.
  for (let i = 0; i < 3; i++) {
    await p.click("[data-act=grant]");
    await p.waitForFunction(
      (n) => document.querySelector(".comm")?.textContent?.startsWith(String(n)),
      500 * (i + 1),
    );
  }
  await p.click("[data-tab=upgrade]");
  await p.click("[data-act=plate]");
  await p.waitForFunction(() =>
    /1 t ·/.test(document.querySelector(".hangar-panel .body")?.textContent ?? ""),
  );
  await p.click('[data-act=buy-weapon][data-weapon="autocannon"]');
  await p.waitForSelector('select[data-hp="1"] option[value="autocannon"]', { state: "attached" });
  await p.selectOption('select[data-hp="1"]', "autocannon");
  await p.waitForFunction(
    () => document.querySelector('select[data-hp="1"]')?.value === "autocannon",
  );
  v = await me();
  check(
    "Gull plated and refit",
    v.save.hangar.mechs.gull.armorPlating === 1 &&
      v.save.hangar.mechs.gull.loadout[1] === "autocannon",
    JSON.stringify(v.save.hangar.mechs.gull.loadout),
  );
  await p.click("[data-tab=suits]");
  await p.click('[data-act=buy-mech][data-mech="corsair"]');
  await p.waitForFunction(() => /Launch in Corsair/.test(document.body.textContent));
  await p.click("[data-tab=paint]");
  const setInput = (sel, value) =>
    p.evaluate(
      ([s, val]) => {
        const el = document.querySelector(s);
        el.value = val;
        el.dispatchEvent(new Event("input", { bubbles: true }));
      },
      [sel, value],
    );
  await p.click("[data-act=slot-new]");
  await setInput("[data-field=name]", "Night Tide");
  await setInput("[data-field=primary]", "#1b2a3a");
  await setInput("[data-field=secondary]", "#8a96a3");
  await setInput("[data-field=accent]", "#ff7a1a");
  await p.click('[data-act=pattern][data-p="camo"]');
  await setInput("[data-field=callsign]", "ragnar");
  await p.click('[data-act=emblem][data-e="trident"]');
  await p.click("[data-act=save-scheme]");
  await p.waitForFunction(() =>
    /Night Tide/.test(document.querySelector(".slots")?.textContent ?? ""),
  );
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${dir}/m3_hangar.png` });
  const before = await me();
  const scheme =
    before.save.hangar.mechs.corsair.schemes[before.save.hangar.mechs.corsair.activeScheme];
  check(
    "Corsair bought and painted",
    before.save.hangar.activeMech === "corsair" &&
      scheme.pattern === "camo" &&
      scheme.callsign === "RAGNAR" &&
      scheme.emblem === "trident",
    JSON.stringify(scheme),
  );
  check(
    "save is signed in the pod",
    JSON.parse(readFileSync(join(POD_DATA, "ragnar", "games", "steelmerc", "state.jsonld"), "utf8"))
      .proof?.cryptosuite === "eddsa-rdfc-2022",
    `seq ${before.seq}`,
  );

  // 3. Reload the page, log out, log in again: same hangar, loaded from the pod.
  await p.reload();
  await p.waitForSelector(".hangar-panel");
  await p.click("[data-act=logout]");
  await p.waitForSelector("button[data-issuer]");
  check("logged out: the server holds nothing", (await me()).loggedIn === false);
  await login();
  await p.waitForSelector(".hangar-panel");
  const after = await me();
  check(
    "same suits, upgrades, paint and balance after logging in again",
    JSON.stringify(after.save) === JSON.stringify(before.save) && after.seq === before.seq,
    `seq ${after.seq}`,
  );
  await p.click("[data-tab=paint]");
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `${dir}/m3_relogin.png` });

  // 4. Hand-edit the save in the pod: it must be rejected on the next login.
  await p.click("[data-act=logout]");
  await p.waitForSelector("button[data-issuer]");
  const statePath = join(POD_DATA, "ragnar", "games", "steelmerc", "state.jsonld");
  const doc = JSON.parse(readFileSync(statePath, "utf8"));
  doc.payload.commendations = 999999;
  writeFileSync(statePath, JSON.stringify(doc));
  await login();
  await p.waitForSelector("text=SAVE REJECTED");
  const rej = await me();
  check(
    "hand-edited save is rejected",
    rej.status.kind === "rejected" && rej.status.reason === "bad_signature" && rej.save === null,
    JSON.stringify(rej.status),
  );
  await p.screenshot({ path: `${dir}/m3_rejected.png` });
  await p.click("button.fresh");
  await p.waitForSelector(".hangar-panel");
  const fresh = await me();
  check(
    "fresh start writes a new signed save above the old seq",
    fresh.status.kind === "loaded" &&
      fresh.seq > after.seq &&
      Object.keys(fresh.save.hangar.mechs).length === 1,
    `seq ${fresh.seq}`,
  );

  check("no page errors", errs.length === 0, errs.join(" | "));
  await b.close();
  const ok = results.every(Boolean);
  console.log(ok ? "M3 ACCEPTANCE: PASS" : "M3 ACCEPTANCE: FAIL");
  process.exit(ok ? 0 : 1);
})().catch((e) => {
  console.error("ERROR", e.message);
  process.exit(1);
});
