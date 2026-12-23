// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// M2 browser check: a free-for-all against 11 Recruit CPUs runs to the end screen with no errors.
// The full 10-minute match is covered headlessly by packages/shared/test/ai.test.ts; here a
// dev-only short clock (?duration=) exercises the whole client flow, end screen included.
// Needs `pnpm dev` running and Playwright. Usage: node scripts/m2-acceptance.cjs [seconds] [screenshot-dir]
const { chromium } = require("playwright");

(async () => {
  const seconds = Number(process.argv[2] || 60);
  const dir = process.argv[3] || ".";
  const b = await chromium.launch({
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const p = await b.newPage({ viewport: { width: 640, height: 360 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errs.push(m.text());
  });
  await p.goto(`http://localhost:5173/?mode=ffa&suit=gull&duration=${seconds}`);
  await p.waitForTimeout(2500);
  await p.mouse.click(320, 180);
  await p.keyboard.down("KeyW");
  let last = -1;
  for (;;) {
    const s = await p.evaluate(() => {
      const w = window.__steelmerc.world;
      return {
        left: w.match.timeLeft,
        ended: w.match.ended,
        mechs: w.mechs.length,
        cpus: w.mechs.filter((m) => m.kind === "cpu").length,
      };
    });
    if (Math.floor(s.left / 10) !== last) {
      last = Math.floor(s.left / 10);
      console.log(`clock ${s.left.toFixed(0)} s, ${s.cpus} CPUs`);
    }
    if (s.ended) break;
    await p.waitForTimeout(1000);
  }
  await p.keyboard.up("KeyW");
  await p.waitForTimeout(800);
  const endVisible = await p.evaluate(
    () => !document.querySelector(".overlay.end").classList.contains("hidden"),
  );
  const rows = await p.evaluate(() => document.querySelectorAll(".overlay.end tbody tr").length);
  const scores = await p.evaluate(() =>
    JSON.stringify(window.__steelmerc.shared.standings(window.__steelmerc.world.match).slice(0, 3)),
  );
  await p.screenshot({ path: `${dir}/m2_end.png` });
  const ok = endVisible && rows === 12 && errs.length === 0;
  console.log(`${ok ? "PASS" : "FAIL"}  match ran to the end screen  rows=${rows}, top3=${scores}`);
  console.log(errs.length ? "PAGE ERRORS:\n" + errs.join("\n") : "no page errors");
  await b.close();
  process.exit(ok ? 0 : 1);
})();
