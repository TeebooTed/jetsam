// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// M4 acceptance (milestones.md › M4): two browsers play the same match with CPU fill; damage is
// decided by the server only. Browser A is Ragnar (logged in, with 150 ms simulated latency);
// browser B is a guest. They are separate browser instances, standing in for two machines.
// Needs `pnpm pod`, `pnpm dev`, Playwright. Usage: node scripts/m4-acceptance.cjs [screenshot-dir]
const { chromium } = require("playwright");

const APP = "http://localhost:5173/";
const dir = process.argv[2] || ".";
const results = [];
const check = (name, ok, detail = "") => {
  results.push(ok);
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}  ${detail}`);
};
const GL = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"];

async function loginRagnar(p) {
  await p.goto(APP);
  await p.click("button[data-issuer]");
  await p.waitForURL(/localhost:3001/);
  const back = /localhost:5173\/(\?.*)?$/;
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

(async () => {
  const [ba, bb] = await Promise.all([
    chromium.launch({ args: GL }),
    chromium.launch({ args: GL }),
  ]);
  const a = await (await ba.newContext({ viewport: { width: 800, height: 450 } })).newPage();
  const b = await (await bb.newContext({ viewport: { width: 800, height: 450 } })).newPage();
  const errs = [];
  for (const [n, p] of [
    ["A", a],
    ["B", b],
  ])
    p.on("pageerror", (e) => errs.push(`${n}: ${e.message}`));

  // A: Ragnar from his hangar (team battle), with 150 ms round-trip latency simulated in the client.
  await loginRagnar(a);
  await a.goto(`${APP}?lag=150&duration=120&norender=1`);
  await a.waitForSelector(".hangar-panel");
  await a.click('[data-mode="online-team"]');
  await a.click("[data-act=launch]");
  await a.waitForSelector("text=Waiting for players");
  // B: a guest joins the same kind of match.
  await b.goto(`${APP}?mode=online-team&suit=gull&norender=1`);
  await b.waitForFunction(() => window.__steelmerc?.source?.playerId, null, { timeout: 30000 });
  await a.waitForFunction(() => window.__steelmerc?.source?.playerId, null, { timeout: 30000 });

  const state = (p) =>
    p.evaluate(() => {
      const s = window.__steelmerc.source;
      const w = s.current;
      return {
        me: s.playerId,
        tick: w.tick,
        mechs: w.mechs.map((m) => ({
          id: m.id,
          kind: m.kind,
          team: m.team,
          name: m.name,
          x: m.pos.x,
          z: m.pos.z,
          armor: Object.values(m.zones).reduce((t, z) => t + z.armor + z.structure, 0),
        })),
        unacked: s.unacked,
      };
    });
  const sa = await state(a);
  const sb = await state(b);
  const humans = sa.mechs.filter((m) => m.kind === "player");
  check(
    "both browsers are in the same match",
    sa.mechs.some((m) => m.id === sb.me) && sb.mechs.some((m) => m.id === sa.me),
    `A=${sa.me.slice(0, 6)} B=${sb.me.slice(0, 6)}`,
  );
  check(
    "12 seats: 2 humans + 10 CPUs",
    sa.mechs.length === 12 &&
      humans.length === 2 &&
      sa.mechs.filter((m) => m.kind === "cpu").length === 10,
  );
  check(
    "teams of six",
    [0, 1].every((t) => sa.mechs.filter((m) => m.team === t).length === 6),
  );
  const aMech = sa.mechs.find((m) => m.id === sa.me);
  check("Ragnar flies his own suit and callsign", /RAGNAR/.test(aMech.name), `${aMech.name}`);

  // Drive A forward; B must see A move (server-relayed, not client-reported).
  await a.mouse.click(400, 225);
  await b.mouse.click(400, 225);
  const startB = (await state(b)).mechs.find((m) => m.id === sa.me);
  await a.keyboard.down("KeyW");
  // Sample unacknowledged inputs through the drive: one sample is noisy when the headless browser
  // stalls and sends a burst, so check the median, and that it never runs away toward the cap.
  const unackedSamples = [];
  for (let i = 0; i < 25; i++) {
    await a.waitForTimeout(200);
    unackedSamples.push((await state(a)).unacked);
  }
  await a.keyboard.up("KeyW");
  const sortedUnacked = [...unackedSamples].sort((x, y) => x - y);
  const midUnacked = sortedUnacked[Math.floor(sortedUnacked.length / 2)];
  const maxUnacked = sortedUnacked[sortedUnacked.length - 1];
  const lateUnacked = unackedSamples.slice(-5).reduce((x, y) => x + y, 0) / 5;
  await a.keyboard.press("KeyX"); // zero throttle, then let both browsers settle
  await a.waitForTimeout(6000);
  // Record A's position per server tick in both browsers, then compare the same ticks.
  const record = (p) =>
    p.evaluate(
      (id) =>
        new Promise((resolve) => {
          const out = {};
          const t0 = performance.now();
          const iv = setInterval(() => {
            const w = window.__steelmerc.source.current;
            const m = w.mechs.find((x) => x.id === id);
            if (m) out[w.tick] = [m.pos.x, m.pos.z];
            if (performance.now() - t0 > 3000) {
              clearInterval(iv);
              resolve(out);
            }
          }, 10);
        }),
      sa.me,
    );
  const [ra, rb] = await Promise.all([record(a), record(b)]);
  const common = Object.keys(ra).filter((t) => rb[t]);
  const worst = common.reduce(
    (mx, t) => Math.max(mx, Math.hypot(ra[t][0] - rb[t][0], ra[t][1] - rb[t][1])),
    0,
  );
  const nowB = (await state(b)).mechs.find((m) => m.id === sa.me);
  const moved = Math.hypot(nowB.x - startB.x, nowB.z - startB.z);
  check("B sees A move", moved > 5, `${moved.toFixed(1)} m`);
  check(
    "both receive the same server state for A, tick by tick",
    common.length > 20 && worst < 0.11,
    `${common.length} common ticks, worst gap ${worst.toFixed(2)} m`,
  );
  check(
    "with 150 ms RTT, A's unacknowledged inputs stay bounded (~RTT × 20 Hz)",
    midUnacked <= 8 && maxUnacked < 30 && lateUnacked <= 12,
    `median ${midUnacked}, max ${maxUnacked}, last second ${lateUnacked.toFixed(1)} pending while driving`,
  );

  // Damage is the server's alone: B tries to report damage and gets ignored.
  const before = (await state(a)).mechs.find((m) => m.id === sa.me).armor;
  await b.evaluate((target) => {
    const room = window.__steelmerc.source.room;
    for (const t of ["damage", "hit", "zone", "kill"])
      room.send(t, { target, zone: "head", amount: 9999 });
    room.send("input", "garbage");
    room.send("input", [1e9, 99, 99, 0, 99, 0xffff]);
  }, sa.me);
  await a.waitForTimeout(1500);
  const afterA = (await state(a)).mechs.find((m) => m.id === sa.me);
  check(
    "client-sent damage messages are ignored",
    afterA.armor >= before - 60 && afterA.armor > 0,
    `armor ${before.toFixed(0)} → ${afterA.armor.toFixed(0)}`,
  );
  const stillTicking = (await state(b)).tick > sb.tick;
  check("server keeps running after junk messages", stillTicking);

  // Screenshots with rendering on (B reloads into a running match: a late join takes a CPU seat).
  await b.goto(`${APP}?mode=online-team&suit=gull`);
  await b.waitForFunction(() => window.__steelmerc?.source?.playerId, null, { timeout: 30000 });
  await b.mouse.click(400, 225);
  await b.keyboard.press("KeyV");
  await b.waitForTimeout(4000);
  await b.screenshot({ path: `${dir}/m4_b.png` });
  const late = await state(b);
  check(
    "a late joiner takes over a CPU seat (still 12)",
    late.mechs.length === 12 && late.mechs.filter((m) => m.kind === "player").length >= 2,
  );
  check("no page errors", errs.length === 0, errs.join(" | "));
  await Promise.all([ba.close(), bb.close()]);
  const ok = results.every(Boolean);
  console.log(ok ? "M4 ACCEPTANCE: PASS" : "M4 ACCEPTANCE: FAIL");
  process.exit(ok ? 0 : 1);
})().catch((e) => {
  console.error("ERROR", e.message);
  process.exit(1);
});
