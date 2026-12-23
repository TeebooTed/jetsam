// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// HUD layout check: at common viewport sizes, no HUD panels overlap, none run off-screen, and the
// top status line stays on one line. Needs `pnpm dev` (and `pnpm pod` for the online mode) and Playwright.
// Usage: node scripts/hud-layout.cjs [screenshot-dir]
const { chromium } = require("playwright");
const sizes = [
  [1600, 900],
  [1280, 720],
  [1056, 600],
  [1024, 600],
  [800, 450],
  [800, 560],
  [700, 500],
  [640, 480],
];
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  for (const mode of ["ffa&suit=kraken", "online-team&suit=gull"]) {
    for (const [w, h] of sizes) {
      const p = await b.newPage({ viewport: { width: w, height: h } });
      await p.goto(`http://localhost:5173/?mode=${mode}&norender=1&duration=600`);
      await p.waitForSelector(".weapons", { timeout: 30000 });
      await p.waitForTimeout(400);
      const r = await p.evaluate(() => {
        // Fill the kill feed to its six-line maximum.
        const feed = document.querySelector(".feed");
        feed.innerHTML = Array.from(
          { length: 6 },
          (_, i) => `<div>Undertow ▸ Halyard ${i}</div>`,
        ).join("");
        const kd = document.querySelector(".kd");
        kd.innerHTML = `<b class="obj n">A</b><b class="obj f">B</b><b class="obj e">C</b> &nbsp;<span class="wide">Your team: 0 held · 4 up &nbsp;|&nbsp; Enemy: 0 held · 3 up &nbsp;|&nbsp; K 10</span><span class="compact">held 0–0 · up 4–3 · K 10</span>`;
        kd.classList.remove("hidden");
        const names = [".heat", ".weapons", ".self", ".feed", ".kd", ".clock", ".radar", ".target"];
        const rects = Object.fromEntries(
          names.map((n) => {
            const e = document.querySelector(n);
            const s = getComputedStyle(e);
            const q = e.getBoundingClientRect();
            return [n, s.display === "none" || q.width === 0 ? null : q];
          }),
        );
        document.querySelector(".target").style.display = "block"; // measure with the target readout shown
        rects[".target"] = document.querySelector(".target").getBoundingClientRect();
        const hits = [];
        for (let i = 0; i < names.length; i++)
          for (let j = i + 1; j < names.length; j++) {
            const a = rects[names[i]],
              c = rects[names[j]];
            if (!a || !c || !a.height || !c.height) continue;
            if (
              a.left < c.right - 1 &&
              c.left < a.right - 1 &&
              a.top < c.bottom - 1 &&
              c.top < a.bottom - 1
            )
              hits.push(`${names[i]}×${names[j]}`);
          }
        const kdLines = Math.round(
          rects[".kd"].height / parseFloat(getComputedStyle(kd).lineHeight || "16"),
        );
        const off = names.filter(
          (n) =>
            rects[n] &&
            (rects[n].left < 0 ||
              rects[n].right > innerWidth + 1 ||
              rects[n].top < 0 ||
              rects[n].bottom > innerHeight + 1),
        );
        return { hits, kdHeight: Math.round(rects[".kd"].height), off };
      });
      const ok = r.hits.length === 0 && r.kdHeight < 24 && r.off.length === 0;
      if (!ok) bad++;
      console.log(
        `${ok ? "OK  " : "BAD "} ${mode.split("&")[0].padEnd(11)} ${w}x${h}  overlaps: ${r.hits.join(", ") || "none"}  kd height ${r.kdHeight}px  offscreen: ${r.off.join(", ") || "none"}`,
      );
      if (w === 800 && h === 450)
        await p.screenshot({ path: `${process.argv[2] || "."}/hud_${mode.split("&")[0]}_800.png` });
      await p.close();
    }
  }
  await b.close();
  console.log(bad ? `${bad} layouts with problems` : "all layouts clean");
  process.exit(bad ? 1 : 0);
})();
