// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Paint the scenery atlas in a browser (atlas.html; needs `pnpm dev`) and save it compressed as
// packages/client/public/atlas.ktx2 (Basis UASTC, mipmaps, Zstandard), which phones' GPUs read
// directly. Usage: node scripts/build-atlas.cjs
const { chromium } = require("playwright");
const { writeFileSync } = require("node:fs");
const { join } = require("node:path");
const { pathToFileURL } = require("node:url");
const APP = process.env.APP ?? "http://localhost:5185/";

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto(`${APP}atlas.html`);
  await p.waitForFunction(() => window.__atlas, null, { timeout: 60000 });
  const { width, height, rgba } = await p.evaluate(() => window.__atlas);
  await p.screenshot({ path: join(__dirname, "../docs/art/graphics-pass/atlas.png") });
  await b.close();
  const data = new Uint8Array(rgba);
  // The encoder's Node build (ESM only), from the client's dev dependencies.
  const { encodeToKTX2 } = await import(
    pathToFileURL(
      join(__dirname, "../packages/client/node_modules/ktx2-encoder/dist/node/index.js"),
    ).href
  );
  const ktx2 = await encodeToKTX2(data, {
    isUASTC: true,
    needSupercompression: true,
    generateMipmap: true,
    isPerceptual: true,
    isYFlip: false,
    imageDecoder: async () => ({ width, height, data }),
  });
  const out = join(__dirname, "../packages/client/public/atlas.ktx2");
  writeFileSync(out, ktx2);
  console.log(
    `atlas ${width}×${height}: ${(ktx2.length / 1024).toFixed(0)} KB (raw RGBA ${(data.length / 1024).toFixed(0)} KB) → ${out}`,
  );
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
