// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// End-to-end check of steps 4–6 against the local test pod (`pnpm pod`, `pnpm pod:seed`) and
// `pnpm dev`: log in with Solid, the age gate, checked runs saved to the pod, publishing to the
// leaderboard, unpublishing, and under-13 players refused. Usage: node scripts/e2e.cjs [outDir]
const { chromium } = require("playwright");
const APP = process.env.APP ?? "http://localhost:5180/";
const out = process.argv[2] ?? ".";
const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

async function login(p, who, password, age) {
  await p.goto(APP);
  await p.waitForFunction(() => window.__pop, null, { timeout: 60000 });
  await p.tap(".pb-gear");
  await p.click("[data-login]");
  await p.waitForURL(/localhost:3011/);
  const back = /localhost:5180\/(\?.*)?$/;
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
      await p.waitForURL(/consent|localhost:5180/, { timeout: 30000 });
    } else if (await p.locator("#authorize").count()) {
      await p.click("#authorize");
      await p.waitForURL(back, { timeout: 30000 });
    }
  }
  await p.waitForFunction(() => window.__pop, null, { timeout: 60000 });
  // Age gate (first login only); a save that fails verification offers a fresh start.
  const seen = [];
  for (let i = 0; i < 3; i++) {
    const modal = await p.waitForSelector(".pb-modal", { timeout: 4000 }).catch(() => null);
    if (!modal) break;
    const title = await modal.$eval("h2", (h) => h.textContent);
    seen.push(title);
    if (await p.locator(`.pb-modal [data-v="${age}"]`).count())
      await p.click(`.pb-modal [data-v="${age}"]`);
    else await p.click('.pb-modal [data-v="fresh"]');
    await p.waitForTimeout(600);
  }
  // Let the game finish taking in the pod (bests, looks, settings) before playing.
  await p.waitForTimeout(2000);
  return seen;
}

async function playToEnd(p, ctx, maxMoves = 90) {
  const cdp = await ctx.newCDPSession(p);
  const touch = (type, x, y) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1 }],
    });
  for (let move = 0; move < maxMoves; move++) {
    const m = await p.evaluate(() => {
      const { game, rules } = window.__pop;
      const N = 8;
      let best = null;
      for (let s = 0; s < 3; s++) {
        const pc = game.tray[s];
        if (pc === null) continue;
        for (let r = 0; r < N; r++)
          for (let c = 0; c < N; c++) {
            if (!rules.fits(game.board, pc, r, c)) continue;
            const bb = [...game.board];
            for (const [dr, dc] of rules.PIECES[pc].cells) bb[(r + dr) * N + c + dc] = 1;
            let lines = 0;
            for (let i = 0; i < N; i++) {
              if ([...Array(N).keys()].every((k) => bb[i * N + k])) lines++;
              if ([...Array(N).keys()].every((k) => bb[k * N + i])) lines++;
            }
            const score = lines * 100 - r - c * 0.1;
            if (!best || score > best.score)
              best = { s, r, c, score, size: rules.pieceSize(rules.PIECES[pc]) };
          }
      }
      return best && { ...best, ...window.__pop.board(), tray: window.__pop.tray() };
    });
    if (!m) break;
    const from = m.tray[m.s];
    const fx = from.x + 10,
      fy = from.y + 10;
    const tx = m.x + m.c * m.cell + (m.size.cols * m.cell) / 2,
      ty = m.y + m.r * m.cell + m.size.rows * m.cell + 1.4 * m.cell;
    await touch("touchStart", fx, fy);
    for (let k = 1; k <= 6; k++)
      await touch("touchMove", fx + ((tx - fx) * k) / 6, fy + ((ty - fy) * k) / 6);
    await touch("touchEnd", tx, ty);
    await p.waitForTimeout(260);
    if (await p.evaluate(() => window.__pop.game.over)) break;
  }
}

(async () => {
  const b = await chromium.launch({
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const phone = {
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  };
  const ctx = await b.newContext(phone);
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  const me = () => p.evaluate(async () => (await fetch("/api/me")).json());

  const modals = await login(p, "ragnar", "popblock-dev-ragnar", "18+");
  let m = await me();
  if (modals.length) console.log(`      (login asked: ${modals.join("; ")})`);
  check(
    "Ragnar logged in with Solid, save loaded",
    m.loggedIn && !!m.save,
    `${m.name}, status ${m.status?.kind}`,
  );

  // Daily Dash, played to game over: checked, then signed into the pod.
  await p.tap(".pb-mode");
  await p.tap('[data-mode="daily"]');
  await p.waitForTimeout(1500);
  const seed = await p.evaluate(() => window.__pop.game.seed);
  await playToEnd(p, ctx);
  await p.waitForFunction(() => document.body.innerText !== null, null);
  await p.waitForTimeout(4000);
  await p.screenshot({ path: `${out}/e2e-daily-result.png` });
  m = await me();
  check(
    "Daily Dash result saved to the pod (signed save)",
    m.save.best.daily > 0,
    `best ${m.save.best.daily}, seq status ${m.status.kind}`,
  );
  check(
    "Daily Dash day counted for Tidepool",
    m.save.dailyDays.length >= 1,
    m.save.dailyDays.join(","),
  );
  const res = await p.evaluate(async () => (await fetch("/api/results")).json());
  const today = res.results.find((r) => r.mode === "daily");
  check(
    "signed ranked result kept in the pod",
    !!today,
    today ? `${today.period}: ${today.score}` : "none",
  );

  // Publish from "My results" (opt-in).
  await p.tap(".pb-trophy");
  await p.waitForSelector(".pb-boards");
  await p.click('[data-tab="mine"]');
  await p.waitForSelector("[data-pub]");
  await p.click("[data-pub]");
  await p.waitForTimeout(1500);
  const lb = await p.evaluate(
    async (period) =>
      (await (await fetch(`/lb/boards?mode=daily&period=${period}&board=score`)).json()).rows,
    today.period,
  );
  check(
    "published result ranked on the leaderboard (after the service verified it)",
    lb.some((r) => r.subject === m.webId),
    JSON.stringify(lb.slice(0, 3)),
  );
  const pubUrl = `${m.webId.split("/profile")[0]}/public/popblock/daily-${today.period}.jsonld`;
  const anon = await fetch(pubUrl);
  check("the public copy is readable by anyone", anon.status === 200, pubUrl);
  await p.click('[data-tab="daily"]');
  await p.waitForTimeout(800);
  await p.screenshot({ path: `${out}/e2e-leaderboard.png` });

  // Unpublish: the leaderboard drops it.
  await p.click('[data-tab="mine"]');
  await p.waitForSelector("[data-pub]");
  await p.click("[data-pub]");
  await p.waitForTimeout(1500);
  const lb2 = await p.evaluate(
    async (period) =>
      (await (await fetch(`/lb/boards?mode=daily&period=${period}&board=score`)).json()).rows,
    today.period,
  );
  check("unpublished result dropped from the leaderboard", !lb2.some((r) => r.subject === m.webId));
  await p.click(".pb-boards .x");

  // Classic, logged in: the server deals the seed and checks the run, so the best is signed.
  await p.tap(".pb-mode");
  await p.tap('[data-mode="classic"]');
  await p.waitForTimeout(1500);
  await playToEnd(p, ctx);
  await p.waitForTimeout(4000);
  m = await me();
  check(
    "Classic best saved to the pod (checked by the server)",
    m.save.best.classic > 0,
    `best ${m.save.best.classic}`,
  );
  check("no page errors (Ragnar)", errs.length === 0, errs.join(" | "));

  // Sigrid, under 13: plays and saves, but can't publish.
  const ctx2 = await b.newContext(phone);
  const p2 = await ctx2.newPage();
  await login(p2, "sigrid", "popblock-dev-sigrid", "under-13");
  const m2 = await p2.evaluate(async () => (await fetch("/api/me")).json());
  check(
    "Sigrid's age bracket saved to her pod; can play, can't publish",
    m2.loggedIn && m2.age === "under-13" && m2.canPublish === false,
    `${m2.age}`,
  );
  const refused = await p2.evaluate(
    async (period) =>
      (
        await fetch("/api/publish", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ mode: "daily", period }),
        })
      ).status,
    today.period,
  );
  check("publishing refused for under 13", refused === 403, `HTTP ${refused}`);

  console.log(
    `\n${results.filter((r) => r.ok).length}/${results.length} passed  (daily seed ${seed})`,
  );
  await b.close();
  process.exit(results.every((r) => r.ok) ? 0 : 1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
