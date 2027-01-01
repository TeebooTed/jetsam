// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Sculpt everyone's bodies and save them for the game (packages/client/src/figures.bin).
// Run it after changing figure-sculpt.ts or sculpt.ts. Usage: pnpm figures
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { BUILDS, packFigures } from "../packages/client/src/figure";
import { sculptAll } from "../packages/client/src/figure-sculpt";

const t0 = performance.now();
const all = await sculptAll();
for (const b of BUILDS) {
  const { solid, knit } = all[b];
  const points = solid.part.length + (knit?.part.length ?? 0);
  const triangles = (solid.index.length + (knit?.index.length ?? 0)) / 3;
  console.log(`${b}: ${points} points, ${triangles} triangles`);
}
const file = packFigures(all);
writeFileSync(fileURLToPath(new URL("../packages/client/src/figures.bin", import.meta.url)), file);
console.log(`${(file.length / 1024).toFixed(0)} KB in ${Math.round(performance.now() - t0)} ms`);
