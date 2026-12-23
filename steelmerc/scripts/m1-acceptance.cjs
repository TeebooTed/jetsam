// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// M1 acceptance check in a real browser.
// Needs `pnpm dev` running and Playwright available (`npm i -g playwright` or any install that
// `require('playwright')` resolves). Uses the dev-only `window.__steelmerc` hook.
// Usage: node scripts/m1-acceptance.cjs [screenshot-dir]
const { chromium } = require("playwright");
const results = [];
const check = (name, ok, detail) => {
  const l = `${ok ? "PASS" : "FAIL"}  ${name}  ${detail}`;
  results.push(l);
  console.log(l);
};
(async () => {
  const b = await chromium.launch({
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errs.push(m.text());
  });
  await p.goto("http://localhost:5173/?mode=range&suit=corsair");
  await p.waitForFunction(() => window.__steelmerc?.world?.time > 0.5, null, { timeout: 60000 });
  await p.mouse.click(480, 270);
  await p.waitForTimeout(300);
  const me = () =>
    p.evaluate(() => {
      const m = window.__steelmerc.world.mechs[0];
      return JSON.parse(JSON.stringify(m));
    });
  const set = (fn, arg) => p.evaluate(fn, arg);
  const aim = (yaw, pitch) =>
    set(
      ([y, q]) => {
        const i = window.__steelmerc.input;
        i.aimYaw = y;
        i.aimPitch = q;
      },
      [yaw, pitch],
    );
  const waitSim = async (sec) => {
    const t0 = await p.evaluate(() => window.__steelmerc.world.time);
    while ((await p.evaluate(() => window.__steelmerc.world.time)) - t0 < sec)
      await p.waitForTimeout(100);
  };

  // 1. Pilot: throttle up and move.
  await p.keyboard.down("KeyW");
  await waitSim(1.3);
  await p.keyboard.up("KeyW");
  await waitSim(2);
  let m = await me();
  check(
    "pilot: throttle moves the Corsair",
    m.speed > 20 && m.pos.z < -20,
    `speed ${(m.speed * 3.6).toFixed(0)} km/h, z ${m.pos.z.toFixed(1)}`,
  );

  // 2. Torso twist while walking another direction.
  await aim(m.legYaw + 1.0, 0);
  await waitSim(1);
  const before = await me();
  await waitSim(1);
  const after = await me();
  const moved = Math.hypot(after.pos.x - before.pos.x, after.pos.z - before.pos.z);
  const walkDir = Math.atan2(-(after.pos.x - before.pos.x), -(after.pos.z - before.pos.z));
  check(
    "torso twist while walking",
    Math.abs(after.torsoTwist - 1.0) < 0.02 &&
      moved > 15 &&
      Math.abs(walkDir - after.legYaw) < 0.05,
    `twist ${(after.torsoTwist * 57.3).toFixed(0)}°, walked ${moved.toFixed(1)} m along legs`,
  );
  await p.keyboard.press("KeyX");
  await waitSim(5);

  // 3a. Firing raises heat.
  await aim(0, 0.2);
  const h0 = (await me()).heat;
  await p.mouse.down();
  await waitSim(0.2);
  await p.mouse.up();
  check(
    "firing raises heat",
    (await me()).heat > h0 + 5,
    `${h0.toFixed(1)} → ${(await me()).heat.toFixed(1)}`,
  );

  // 3b. Above 70%: slower and aim sways.
  await set(() => {
    const m = window.__steelmerc.world.mechs[0];
    m.heat = 0.8 * 74;
    m.throttle = 1;
  });
  // Keep heat near 80% while walking.
  for (let i = 0; i < 25; i++) {
    await set(() => {
      window.__steelmerc.world.mechs[0].heat = 0.8 * 74;
    });
    await p.waitForTimeout(100);
  }
  m = await me();
  const sway = await p.evaluate(() => {
    const g = window.__steelmerc;
    const m = g.world.mechs[0];
    const d = g.shared.getMechDef("corsair");
    let max = 0;
    for (let t = 0; t < 4; t += 0.05) {
      const a = g.shared.aimAngles(m, d, t);
      max = Math.max(max, Math.abs(a.yaw - (m.legYaw + m.torsoTwist)));
    }
    return max;
  });
  check(
    "above 70%: top speed −25%",
    Math.abs(m.speed - 25 * 0.75) < 0.3,
    `speed ${(m.speed * 3.6).toFixed(1)} km/h (top 90)`,
  );
  check("above 70%: aim sways", sway > 0.003, `max yaw sway ${(sway * 57.3).toFixed(2)}°`);
  await p.keyboard.press("KeyX");
  await set(() => {
    window.__steelmerc.world.mechs[0].heat = 0;
  });
  await waitSim(4);

  // 3c. 100% → 5 s shutdown; override prevents it.
  await set(() => {
    window.__steelmerc.world.mechs[0].heat = 74.5;
  });
  await waitSim(0.1);
  m = await me();
  const sd = m.shutdown;
  await waitSim(5.1);
  check(
    "100% heat: 5 s shutdown",
    sd > 4.0 && sd <= 5 && (await me()).shutdown === 0,
    `shutdown timer started at ${sd.toFixed(2)} s, then cleared`,
  );
  await p.keyboard.down("KeyO");
  await set(() => {
    window.__steelmerc.world.mechs[0].heat = 80;
  });
  await waitSim(0.5);
  m = await me();
  await p.keyboard.up("KeyO");
  check(
    "override held: no shutdown",
    m.shutdown === 0 && m.overriding,
    `overriding=${m.overriding}, shutdown=${m.shutdown}`,
  );
  await waitSim(0.2);
  await set(() => {
    window.__steelmerc.world.mechs[0].heat = 0;
    window.__steelmerc.world.mechs[0].shutdown = 0;
  });

  // 3d. Water cools faster: compare 2 s on sand vs 2 s in the (-60,-40) patch.
  const coolRate = async (x, z) => {
    await set(
      ([x, z]) => {
        const m = window.__steelmerc.world.mechs[0];
        m.pos.x = x;
        m.pos.z = z;
        m.speed = 0;
        m.throttle = 0;
        m.heat = 50;
      },
      [x, z],
    );
    await waitSim(0.2);
    const a = await p.evaluate(() => [
      window.__steelmerc.world.mechs[0].heat,
      window.__steelmerc.world.time,
      window.__steelmerc.world.mechs[0].inWater,
    ]);
    await waitSim(2);
    const c = await p.evaluate(() => [
      window.__steelmerc.world.mechs[0].heat,
      window.__steelmerc.world.time,
    ]);
    return [(a[0] - c[0]) / (c[1] - a[1]), a[2]];
  };
  const [sand] = await coolRate(60, 60);
  const [water, wet] = await coolRate(-60, -40);
  check(
    "water cools 1.5× faster",
    wet && Math.abs(water / sand - 1.5) < 0.02,
    `sand ${sand.toFixed(2)}/s, water ${water.toFixed(2)}/s`,
  );
  await p.screenshot({ path: (process.argv[2] || ".") + "/m1_water.png" });

  // 5. Missiles: lock Target 1, fire, track; then fire unlocked at sand.
  await set(() => {
    const m = window.__steelmerc.world.mechs[0];
    m.pos.x = 0;
    m.pos.z = 120;
    m.heat = 0;
    m.legYaw = 0;
    m.torsoTwist = 0;
  });
  await aim(0, Math.atan2(6 - 8.6, 239));
  await waitSim(1.8);
  m = await me();
  const locked = m.lock.locked && m.lock.targetId === "dummy-1";
  await p.mouse.down({ button: "middle" });
  await waitSim(0.05);
  await p.mouse.up({ button: "middle" });
  const launched = await p.evaluate(() =>
    window.__steelmerc.world.projectiles
      .filter((q) => q.weapon === "missile_rack")
      .map((q) => q.homingTargetId),
  );
  await aim(0.9, 0); // look away: missiles should keep homing
  const armor0 = await p.evaluate(() => {
    const d = window.__steelmerc.world.mechs[1];
    return Object.values(d.zones).reduce((a, z) => a + z.armor + z.structure, 0);
  });
  await waitSim(2.5);
  const armor1 = await p.evaluate(() => {
    const d = window.__steelmerc.world.mechs[1];
    return Object.values(d.zones).reduce((a, z) => a + z.armor + z.structure, 0);
  });
  check(
    "missiles home after a lock",
    locked &&
      launched.length === 2 &&
      launched.every((t) => t === "dummy-1") &&
      armor0 - armor1 >= 11.9,
    `locked=${locked}, homing=${JSON.stringify(launched)}, target lost ${(armor0 - armor1).toFixed(1)}`,
  );
  await waitSim(4);
  await aim(0.9, 0.05);
  await waitSim(1);
  m = await me();
  await p.mouse.down({ button: "middle" });
  await waitSim(0.05);
  await p.mouse.up({ button: "middle" });
  const d0 = await p.evaluate(() =>
    window.__steelmerc.world.projectiles
      .filter((q) => q.weapon === "missile_rack")
      .map((q) => ({ ...q.dir, h: q.homingTargetId })),
  );
  await waitSim(1);
  const d1 = await p.evaluate(() =>
    window.__steelmerc.world.projectiles
      .filter((q) => q.weapon === "missile_rack")
      .map((q) => ({ ...q.dir })),
  );
  const straight =
    d0.length === 2 &&
    d0.every((q) => q.h === null) &&
    d1.every(
      (q, i) => Math.abs(q.x - d0[i].x) + Math.abs(q.y - d0[i].y) + Math.abs(q.z - d0[i].z) < 1e-9,
    );
  check(
    "missiles fly straight without a lock",
    !m.lock.locked && straight,
    `lock=${m.lock.locked}, homing=${JSON.stringify(d0.map((q) => q.h))}`,
  );

  // 4. Dummy arm → its weapons die; center torso → dummy destroyed.
  // Earlier checks can shove Target 1 (mech collision), so aim at where it stands now.
  const aimAt = (zone) =>
    p.evaluate((zone) => {
      const g = window.__steelmerc,
        sh = g.shared,
        w = g.world,
        m = w.mechs[0],
        d = w.mechs[1],
        def = sh.getMechDef("corsair");
      const t = sh.localToWorld(def.zones[zone].center, d.legYaw + d.torsoTwist, d.pos);
      const e = sh.eyePosition(m, def);
      const dx = t.x - e.x,
        dy = t.y - e.y,
        dz = t.z - e.z;
      g.input.aimYaw = Math.atan2(-dx, -dz);
      g.input.aimPitch = Math.atan2(dy, Math.hypot(dx, dz));
    }, zone);
  await set(() => {
    const w = window.__steelmerc.world,
      m = w.mechs[0],
      d = w.mechs[1];
    m.pos.x = d.pos.x;
    m.pos.z = d.pos.z + 100;
    m.legYaw = 0;
    m.heat = 0;
    m.speed = 0;
    m.throttle = 0;
  });
  await waitSim(0.2);
  await aimAt("left_arm");
  await waitSim(1);
  await aimAt("left_arm");
  await p.keyboard.down("KeyO");
  for (let i = 0; i < 40; i++) {
    await set(() => {
      window.__steelmerc.world.mechs[0].heat = 0;
    });
    await p.mouse.down();
    await waitSim(0.25);
    await p.mouse.up();
    if (await p.evaluate(() => window.__steelmerc.world.mechs[1].zones.left_arm.structure <= 0))
      break;
  }
  const d = await p.evaluate(() => {
    const d = window.__steelmerc.world.mechs[1];
    return {
      la: d.zones.left_arm.structure,
      w: d.weapons
        .filter((w) => w.zone === "left_arm")
        .map((w) => window.__steelmerc.shared.isWeaponReady(d, w)),
    };
  });
  check(
    "dummy arm destroyed → its weapons stop",
    d.la === 0 && d.w.every((x) => x === false),
    `arm structure ${d.la}, arm weapons ready=${JSON.stringify(d.w)}`,
  );
  await aimAt("center_torso");
  await waitSim(0.6);
  await aimAt("center_torso");
  for (let i = 0; i < 60; i++) {
    await set(() => {
      window.__steelmerc.world.mechs[0].heat = 0;
    });
    await p.mouse.down();
    await p.mouse.down({ button: "right" });
    await waitSim(0.25);
    await p.mouse.up();
    await p.mouse.up({ button: "right" });
    if (await p.evaluate(() => window.__steelmerc.world.mechs[1].destroyed)) break;
  }
  await p.keyboard.up("KeyO");
  check(
    "dummy center torso destroyed → dummy destroyed",
    await p.evaluate(() => window.__steelmerc.world.mechs[1].destroyed),
    "",
  );
  await p.keyboard.press("KeyV");
  await waitSim(1.5);
  await p.screenshot({ path: (process.argv[2] || ".") + "/m1_wreck.png" });

  console.log(errs.length ? "PAGE ERRORS:\n" + errs.join("\n") : "no page errors");
  await b.close();
})();
