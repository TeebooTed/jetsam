// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Export a coded suit as a reference .glb in the delivery format (docs/art-direction.md).
// Needs `pnpm dev` and Playwright. Usage: node scripts/export-suit-glb.cjs corsair docs/art/example-corsair.glb
const { chromium } = require("playwright");
const { writeFileSync } = require("node:fs");

(async () => {
  const [id = "corsair", out = `docs/art/example-${id}.glb`] = process.argv.slice(2);
  const b = await chromium.launch({
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const p = await b.newPage();
  p.on("pageerror", (e) => console.error("page error:", e.message));
  await p.goto("http://localhost:5173/export-suit.html");
  await p.waitForFunction(() => window.ready, null, { timeout: 30000 });
  const b64 = await p.evaluate((suit) => window.exportSuit(suit), id);
  const buf = Buffer.from(b64, "base64");
  writeFileSync(out, buf);
  console.log(`wrote ${out} (${(buf.length / 1024).toFixed(0)} KB)`);
  await b.close();
})();
