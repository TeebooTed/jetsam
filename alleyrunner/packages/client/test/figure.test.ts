// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { makeFigure, unpackFigures, BUILDS, PARTS, type Palette } from "../src/figure";
import { ellipsoid, surface } from "../src/sculpt";

describe("sculpting", () => {
  it("draws a closed, smooth surface where the shape is", () => {
    const r = 0.1;
    const s = surface(
      ellipsoid([0, 0, 0], [r, r, r]),
      [-0.15, -0.15, -0.15],
      [0.15, 0.15, 0.15],
      0.02,
    );
    for (let i = 0; i < s.position.length; i += 3) {
      const p = s.position.subarray(i, i + 3);
      expect(Math.hypot(...p)).toBeCloseTo(r, 3);
      // Normals point outward.
      expect(
        (p[0]! * s.normal[i]! + p[1]! * s.normal[i + 1]! + p[2]! * s.normal[i + 2]!) / r,
      ).toBeGreaterThan(0.99);
    }
    // Closed: every edge is shared by two triangles, once each way.
    const edges = new Set<string>();
    for (let i = 0; i < s.index.length; i += 3)
      for (let k = 0; k < 3; k++) edges.add(`${s.index[i + k]},${s.index[i + ((k + 1) % 3)]}`);
    expect(edges.size).toBe(s.index.length);
    for (const e of edges) expect(edges.has(e.split(",").reverse().join(","))).toBe(true);
  });
});

describe("the saved figures", () => {
  it("unpack into bodies with sound points, bones and triangles", () => {
    const file = readFileSync(new URL("../src/figures.bin", import.meta.url));
    unpackFigures(file.buffer.slice(file.byteOffset, file.byteOffset + file.length) as ArrayBuffer);
    const colors = Object.fromEntries(PARTS.map((p) => [p, 0xffffff])) as Palette;
    for (const build of BUILDS) {
      const { root } = makeFigure(build, colors, null as never);
      let triangles = 0;
      root.traverse((o) => {
        const g = (o as { geometry?: import("three").BufferGeometry }).geometry;
        if (!g?.attributes.skinWeight) return;
        const n = g.attributes.position!.count;
        const weight = g.attributes.skinWeight;
        for (let i = 0; i < n; i++) {
          const sum = weight.getX(i) + weight.getY(i) + weight.getZ(i) + weight.getW(i);
          expect(Math.abs(sum - 1)).toBeLessThan(0.02);
          expect(g.attributes.position!.getY(i)).toBeLessThan(2.3);
        }
        for (let i = 0; i < g.index!.count; i++) expect(g.index!.getX(i)).toBeLessThan(n);
        triangles += Math.min(g.index!.count, g.drawRange.count) / 3;
      });
      // Phones draw several people at once.
      expect(triangles).toBeGreaterThan(5000);
      expect(triangles).toBeLessThan(45000);
    }
  });
});
