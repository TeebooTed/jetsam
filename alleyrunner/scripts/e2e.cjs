// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// End-to-end check of steps 6–7 against the local test pod (`pnpm pod`, `pnpm pod:seed`) and
// `pnpm dev`: a guest's Daily Alley run checked by the server; log in with Solid and the age gate;
// checked runs saved to the pod as a signed save; publishing to the leaderboard and unpublishing;
// settings kept in the pod; under-13 players can't publish. Usage: node scripts/e2e.cjs [outDir]
const { chromium } = require("playwright");
const APP = process.env.APP ?? "http://localhost:5185/";
const out = process.argv[2] ?? ".";
const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

async function login(p, who, password, age) {
  await p.goto(APP);
  await p.waitForFunction(() => window.__run, null, { timeout: 60000 });
  await p.waitForSelector("[data-login]", { state: "attached", timeout: 15000 });
  await p.click(".ar-gear");
  await p.click("[data-login]");
  await p.waitForURL(/localhost:3021/);
  const back = /localhost:5185\/(\?.*)?$/;
  for (let i = 0; i < 3 && !back.test(p.url()); i++) {
    await Promise.race([
      p.waitForSelector("#email, #authorize", { timeout: 30000 }),
      p.waitForURL(back, { timeout: 30000 }),
    ]);
    if (back.test(p.url())) break;
    if (await p.locator("#email").count()) {
      await p.fill("#email", `${who}@pod.test`);
      await p.fill("#password", password);
      await p.click("button[name=submit]");
      await p.waitForURL(/consent|localhost:5185/, { timeout: 30000 });
    } else if (await p.locator("#authorize").count()) {
      await p.click("#authorize");
      await p.waitForURL(back, { timeout: 30000 });
    }
  }
  await p.waitForFunction(() => window.__run, null, { timeout: 60000 });
  const seen = [];
  for (let i = 0; i < 3; i++) {
    const modal = await p.waitForSelector(".ar-modal", { timeout: 4000 }).catch(() => null);
    if (!modal) break;
    seen.push(
      await modal.$eval(
        ".box",
        (b) =>
          b.querySelector("h2").textContent +
          ": " +
          b.querySelector("p").textContent.split("(")[1]?.split(")")[0],
      ),
    );
    if (await p.locator(`.ar-modal [data-v="${age}"]`).count())
      await p.click(`.ar-modal [data-v="${age}"]`);
    else await p.click('.ar-modal [data-v="fresh"]');
    await p.waitForTimeout(600);
  }
  await p.waitForFunction(() => window.__run.me.loggedIn, null, { timeout: 10000 });
  return seen;
}

/** Play until out of hearts: a lane change now and then, at a human pace. */
async function playToEnd(p, button) {
  await p.click(button);
  await p.waitForFunction(() => window.__run.playing, null, { timeout: 10000 });
  const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowRight", "ArrowLeft", "ArrowDown"];
  for (let i = 0; i < 400; i++) {
    if (!(await p.evaluate(() => window.__run.playing))) break;
    if (i % 4 === 0) await p.keyboard.press(keys[(i / 4) % keys.length]);
    await p.waitForTimeout(250);
  }
  await p.waitForFunction(() => document.querySelector(".card.results"), null, { timeout: 15000 });
  // Wait for the server's verdict (and, logged in, the save into the pod).
  await p
    .waitForFunction(
      () => {
        const s = window.__run.status ?? "";
        return s && !/Checking|saving…/.test(s);
      },
      null,
      { timeout: 20000 },
    )
    .catch(() => undefined);
  return p.evaluate(() => ({
    status: document.querySelector(".card .status")?.textContent ?? "",
    inputs: window.__run.inputs.length,
    run: { z: window.__run.run.z, score: window.__run.run.score, seed: window.__run.run.seed },
  }));
}

(async () => {
  const b = await chromium.launch({
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const ctxOpts = { viewport: { width: 900, height: 700 } };

  // 1. A guest plays the Daily Alley: the server deals the day's seed and checks the run.
  {
    const ctx = await b.newContext(ctxOpts);
    const p = await ctx.newPage();
    const errs = [];
    p.on("pageerror", (e) => errs.push(e.message));
    await p.goto(APP);
    await p.waitForFunction(() => window.__run, null, { timeout: 60000 });
    const r = await playToEnd(p, "[data-daily]");
    check(
      "guest Daily Alley run checked by the server",
      /✓ Checked/.test(r.status),
      `${r.status} · ${r.inputs} inputs · ${Math.floor(r.run.z)} m`,
    );
    await p.screenshot({ path: `${out}/e2e-guest-daily.png` });
    check("no page errors (guest)", errs.length === 0, errs.join(" | "));
    await ctx.close();
  }

  // 2. Ragnar (18+) logs in, plays the Daily Alley, publishes, unpublishes.
  const ctx = await b.newContext(ctxOpts);
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  const me = () => p.evaluate(async () => (await fetch("/api/me")).json());
  // Tamper with Ragnar's save on the local test pod's disk: the game must refuse it, say why, and
  // keep the old copy aside when he starts fresh.
  const fs = require("node:fs");
  const path = require("node:path");
  const podGames = path.join(__dirname, "../.pod-data/ragnar/games/alleyrunner");
  const stateFile = path.join(podGames, "state.jsonld");
  const asideBefore = fs
    .readdirSync(podGames)
    .filter((f) => f.startsWith("state-rejected-")).length;
  if (fs.existsSync(stateFile)) {
    const doc = JSON.parse(fs.readFileSync(stateFile, "utf8"));
    doc.payload.caps += 99999;
    fs.writeFileSync(stateFile, JSON.stringify(doc));
  }
  const modals = await login(p, "ragnar", "alleyrunner-dev-ragnar", "18+");
  const rejectedText = modals.find((t) => /couldn't be loaded/.test(t));
  const aside = fs.readdirSync(podGames).filter((f) => f.startsWith("state-rejected-")).length;
  check(
    "a tampered save is refused, and kept aside on a fresh start",
    !!rejectedText && aside === asideBefore + 1,
    `${modals.join("; ")} · ${aside} kept aside`,
  );
  if (modals.length) console.log(`      (login asked: ${modals.join("; ")})`);
  let m = await me();
  check(
    "Ragnar logged in with Solid, save loaded",
    m.loggedIn && !!m.save,
    `${m.name}, status ${m.status?.kind}`,
  );
  const before = m.save;

  const r = await playToEnd(p, "[data-daily]");
  check(
    "Daily Alley run checked and saved to the pod",
    /saved to your pod/.test(r.status),
    r.status,
  );
  await p.screenshot({ path: `${out}/e2e-daily-result.png` });
  m = await me();
  check(
    "the signed save took the run in (runs, caps, best, day counted)",
    m.save.runs === before.runs + 1 &&
      m.save.best.distance >= Math.floor(r.run.z) - 1 &&
      m.save.dailyDays.length >= 1,
    `runs ${before.runs}→${m.save.runs}, caps ${before.caps}→${m.save.caps}, best ${m.save.best.distance} m, days ${m.save.dailyDays.join(",")}`,
  );
  const res = await p.evaluate(async () => (await fetch("/api/results")).json());
  const today = res.results[0];
  check(
    "signed Daily Alley result kept in the pod",
    !!today,
    today ? `${today.period}: ${today.distance} m, ${today.score} pts` : "none",
  );

  // Publish straight from the results card.
  const pubBtn = await p.$(".card .status [data-act]");
  check("results card offers Publish", !!pubBtn);
  if (pubBtn) await pubBtn.click();
  await p.waitForTimeout(2000);
  const board = async (which) =>
    p.evaluate(
      async ([period, which]) =>
        (await (await fetch(`/lb/boards?period=${period}&board=${which}`)).json()).rows,
      [today.period, which],
    );
  let lb = await board("distance");
  check(
    "published result ranked on the leaderboard (the service verified it)",
    lb.some((x) => x.subject === m.webId),
    JSON.stringify(lb.slice(0, 3)),
  );
  const pubUrl = `${m.webId.split("/profile")[0]}/public/alleyrunner/daily-${today.period}.jsonld`;
  check("the public copy is readable by anyone", (await fetch(pubUrl)).status === 200, pubUrl);

  // The boards panel shows it; then unpublish from "My results".
  await p.click("[data-menu]");
  await p.click("[data-boards]");
  await p.waitForSelector(".boards table", { timeout: 10000 });
  await p.screenshot({ path: `${out}/e2e-leaderboard.png` });
  await p.click('.boards [data-tab="mine"]');
  await p.waitForSelector("[data-unpub]", { timeout: 10000 });
  await p.screenshot({ path: `${out}/e2e-my-results.png` });
  await p.click("[data-unpub]");
  await p.waitForSelector("[data-pub]", { timeout: 10000 });
  lb = await board("distance");
  check("unpublished result dropped from the leaderboard", !lb.some((x) => x.subject === m.webId));
  check("the public copy is gone", (await fetch(pubUrl)).status !== 200);
  await p.click(".boards .x");

  // Endless, logged in: through the server too, so it's saved.
  const r2 = await playToEnd(p, "[data-go]");
  const m2 = await me();
  check(
    "Endless run checked and saved to the pod as well",
    /saved to your pod/.test(r2.status) && m2.save.runs === m.save.runs + 1,
    `runs ${m.save.runs}→${m2.save.runs} · ${r2.status}`,
  );

  // The shop goes through the server when logged in: it checks the caps in the signed save.
  const api = (path, body) =>
    p.evaluate(
      async ([path, body]) => {
        const r = await fetch(path, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(body),
        });
        return { status: r.status, body: await r.json() };
      },
      [path, body],
    );
  const tooDear = await api("/api/buy", { item: { kind: "upgrade", id: "magnet" } });
  check(
    "shop: the server refuses a purchase the caps don't cover",
    tooDear.status === 400 && tooDear.body.error === "too_few_caps",
    `${tooDear.status} ${tooDear.body.error} (caps ${m2.save.caps})`,
  );
  const picked = await api("/api/equip", { what: "runner", id: "joggers" });
  check(
    "shop: picking a runner is saved in the pod",
    picked.body.save?.equipped.runner === "joggers",
    picked.body.save?.equipped.runner,
  );
  await api("/api/equip", { what: "runner", id: "cargo" });

  // Settings go to the pod.
  await p.click(".ar-gear");
  await p.click('.ar-panel input[data-k="haptics"]');
  await p.waitForTimeout(1200);
  const m3 = await me();
  check(
    "a settings change is saved in the pod",
    m3.settings && m3.settings.haptics === false,
    JSON.stringify(m3.settings),
  );
  await p.click('.ar-panel input[data-k="haptics"]');
  await p.waitForTimeout(800);
  await p.click(".ar-panel input[data-friends]");
  await p.waitForTimeout(1500);
  const m4 = await me();
  check(
    "friends switch saved in the pod and friends read from it",
    m4.settings.importFriends === true && Array.isArray(m4.friends),
    `${m4.friends?.length ?? "no"} friend(s)`,
  );
  await p.click(".ar-panel input[data-friends]");
  await p.waitForTimeout(800);
  await p.screenshot({ path: `${out}/e2e-account.png` });
  check("no page errors (Ragnar)", errs.length === 0, errs.join(" | "));
  await ctx.close();

  // 3. Sigrid (under 13) plays; her result is kept but she can't publish.
  {
    const ctx2 = await b.newContext(ctxOpts);
    const q = await ctx2.newPage();
    await login(q, "sigrid", "alleyrunner-dev-sigrid", "under-13");
    const rs = await playToEnd(q, "[data-daily]");
    const ms = await q.evaluate(async () => (await fetch("/api/me")).json());
    check(
      "under-13: run saved, no Publish offered",
      /saved to your pod/.test(rs.status) &&
        !(await q.$(".card .status [data-act]")) &&
        ms.canPublish === false,
      rs.status,
    );
    const period = new Date().toISOString().slice(0, 10);
    const pr = await q.evaluate(
      async (period) =>
        (
          await fetch("/api/publish", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ period }),
          })
        ).status,
      period,
    );
    check("under-13: the server refuses to publish", pr === 403, `status ${pr}`);
    await ctx2.close();
  }

  await b.close();
  const failed = results.filter((x) => !x.ok).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
