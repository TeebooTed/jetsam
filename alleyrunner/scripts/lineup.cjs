// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Screenshots of the character lineup (dev page lineup.html; needs `pnpm dev`).
// Usage: node scripts/lineup.cjs outDir name "view=three&pose=stand" ["view=front&zoom=1" …]
const { chromium } = require("playwright");
const [out, name, ...queries] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const p = await b.newPage({ viewport: { width: 1400, height: 640 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  for (const [i, qs] of (queries.length ? queries : ["view=three"]).entries()) {
    await p.goto(`http://localhost:5185/lineup.html?${qs}`);
    await p.waitForFunction(() => window.__ready, null, { timeout: 60000 });
    await p.screenshot({ path: `${out}/${name}-${i}.png` });
  }
  if (errs.length) console.log("errors:", errs.join(" | "));
  await b.close();
})();
