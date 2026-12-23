// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";

/**
 * Procedural environment textures, drawn once on canvases at load (no image files to ship).
 * Every texture tiles seamlessly: the noise below wraps at the texture edge. Render-only.
 */

/** Seeded random numbers (mulberry32). */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tileable value noise: a lattice of `period` × `period` random values, wrapping at the edges. */
function lattice(period: number, rand: () => number) {
  const g = new Float32Array(period * period);
  for (let i = 0; i < g.length; i++) g[i] = rand();
  return (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const fx = x - xi;
    const fy = y - yi;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const w = (v: number) => ((v % period) + period) % period;
    const x0 = w(xi);
    const x1 = w(xi + 1);
    const y0 = w(yi) * period;
    const y1 = w(yi + 1) * period;
    const a = g[y0 + x0]! + (g[y0 + x1]! - g[y0 + x0]!) * sx;
    const b = g[y1 + x0]! + (g[y1 + x1]! - g[y1 + x0]!) * sx;
    return a + (b - a) * sy;
  };
}

/** Tileable fractal noise in [0, 1) over u, v in [0, 1). `base` is the coarsest lattice period. */
export function fbm(seed: number, base: number, octaves = 4) {
  const rand = rng(seed);
  const layers = Array.from({ length: octaves }, (_, o) => lattice(base << o, rand));
  return (u: number, v: number) => {
    let sum = 0;
    let amp = 0.5;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      const p = base << o;
      sum += layers[o]!(u * p, v * p) * amp;
      norm += amp;
      amp *= 0.5;
    }
    return sum / norm;
  };
}

/** Tileable cellular noise: distances to the nearest and second-nearest feature point. */
export function cells(seed: number, nx: number, ny: number) {
  const rand = rng(seed);
  const pts = Array.from({ length: nx * ny }, () => [rand(), rand()] as const);
  return (u: number, v: number): [number, number, number] => {
    const x = u * nx;
    const y = v * ny;
    const cx = Math.floor(x);
    const cy = Math.floor(y);
    let f1 = 9;
    let f2 = 9;
    let id = 0;
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 1; i++) {
        const gx = cx + i;
        const gy = cy + j;
        const k = (((gy % ny) + ny) % ny) * nx + (((gx % nx) + nx) % nx);
        const p = pts[k]!;
        const d = Math.hypot(gx + p[0] - x, gy + p[1] - y);
        if (d < f1) {
          f2 = f1;
          f1 = d;
          id = k;
        } else if (d < f2) f2 = d;
      }
    return [f1, f2, id];
  };
}

const hashPx = (x: number, y: number, s: number) => {
  const h = Math.sin(x * 12.9898 + y * 78.233 + s * 37.719) * 43758.5453;
  return h - Math.floor(h);
};

type Pixel = (u: number, v: number, x: number, y: number) => [number, number, number, number?];

function paint(size: number, fn: Pixel): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const [r, g, b, a = 1] = fn(x / size, y / size, x, y);
      const i = (y * size + x) * 4;
      d[i] = r * 255;
      d[i + 1] = g * 255;
      d[i + 2] = b * 255;
      d[i + 3] = a * 255;
    }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function toTexture(canvas: HTMLCanvasElement, color = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const rgb = (hex: string): [number, number, number] => {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b].map((x) => Math.pow(x, 1 / 2.2)) as [number, number, number];
};
const shade = (c: [number, number, number], k: number): [number, number, number] => [
  clamp(c[0] * k),
  clamp(c[1] * k),
  clamp(c[2] * k),
];
const blend = (
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

const cache = new Map<string, THREE.Texture>();
function cached(key: string, make: () => THREE.Texture): THREE.Texture {
  let t = cache.get(key);
  if (!t) cache.set(key, (t = make()));
  return t;
}

/** Ground textures, one per map, in color. Each covers `GROUND_TILE` meters. */
export const GROUND_TILE: Record<string, number> = { sand: 7, gravel: 6, ash: 6 };

export function groundTexture(kind: "sand" | "gravel" | "ash"): THREE.Texture {
  return cached(`ground:${kind}`, () => {
    if (kind === "sand") {
      const n = fbm(11, 4, 5);
      const warp = fbm(12, 2, 3);
      const base = rgb("#d8c393");
      const dark = rgb("#b49c6c");
      const shell = rgb("#f2ebdd");
      return toTexture(
        paint(512, (u, v, x, y) => {
          // Wind ripples, bent by low-frequency noise.
          const r = Math.sin((v * 9 + warp(u, v) * 2.2 + u * 1) * Math.PI * 2);
          // Sharp crest on one side, soft slope on the other.
          const ripple = r > 0 ? Math.pow(r, 6) : r * 0.35;
          const g = hashPx(x, y, 1);
          let c = blend(base, dark, clamp(0.3 + (n(u, v) - 0.5) * 2.2));
          c = shade(c, 0.95 + ripple * 0.12 + (g - 0.5) * 0.18);
          if (g > 0.996) c = shell;
          else if (g < 0.006) c = shade(c, 0.6);
          return c;
        }),
      );
    }
    if (kind === "gravel") {
      const n = fbm(21, 4, 5);
      const stains = fbm(22, 3, 4);
      const stones = cells(23, 40, 40);
      const crack = fbm(24, 3, 4);
      const base = rgb("#9d9786");
      const rust = rgb("#8a5a36");
      const oil = rgb("#3d3a35");
      return toTexture(
        paint(512, (u, v, x, y) => {
          const [f1, f2, id] = stones(u, v);
          const g = hashPx(x, y, 2);
          const tone = 0.82 + hashPx(id, 0, 3) * 0.3;
          let c = shade(base, tone * (f2 - f1 < 0.08 ? 0.72 : 1) * (0.92 + n(u, v) * 0.16));
          if (hashPx(id, 1, 4) > 0.93) c = blend(c, rust, 0.5);
          c = blend(c, oil, clamp((stains(u, v) - 0.6) * 3) * 0.7);
          if (Math.abs(crack(u, v) - 0.5) < 0.006) c = shade(c, 0.55);
          return shade(c, 0.94 + (g - 0.5) * 0.12 + (f1 < 0.12 ? 0.05 : 0));
        }),
      );
    }
    const n = fbm(31, 3, 5);
    const stones = cells(32, 22, 22);
    const base = rgb("#57524c");
    const ash = rgb("#8a847b");
    const red = rgb("#5a3c32");
    return toTexture(
      paint(512, (u, v, x, y) => {
        const [f1, f2, id] = stones(u, v);
        const g = hashPx(x, y, 5);
        let c = blend(base, ash, clamp((n(u, v) - 0.45) * 2.2));
        if (hashPx(id, 2, 6) > 0.55 && f1 < 0.42) {
          // A loose basalt stone, lit from the top-left.
          const lit = 0.75 + (0.5 - f1) * 0.5;
          c = shade(blend(base, red, hashPx(id, 3, 7) * 0.4), lit * 0.8);
        }
        if (f2 - f1 < 0.04) c = shade(c, 0.8);
        return shade(c, 0.95 + (g - 0.5) * 0.14);
      }),
    );
  });
}

/** Rock faces (grey, tinted by the material): rough noise, strata and cracks. */
export function rockTexture(): THREE.Texture {
  return cached("rock", () => {
    const n = fbm(41, 4, 5);
    const strata = fbm(42, 2, 3);
    const crack = fbm(43, 4, 4);
    return toTexture(
      paint(512, (u, v, x, y) => {
        const band = Math.sin((v * 7 + strata(u, v) * 1.6) * Math.PI * 2) * 0.06;
        let k = 0.72 + (n(u, v) - 0.5) * 0.5 + band + (hashPx(x, y, 8) - 0.5) * 0.08;
        const cr = Math.abs(crack(u, v) - 0.5);
        if (cr < 0.012) k *= 0.55 + cr * 20;
        k = clamp(k);
        return [k, k, k];
      }),
    );
  });
}

/** Basalt cliff sides (grey): tall columns with dark joints between them. */
export function basaltTexture(): THREE.Texture {
  return cached("basalt", () => {
    const cols = cells(51, 10, 2);
    const n = fbm(52, 4, 4);
    return toTexture(
      paint(512, (u, v, x, y) => {
        const [f1, f2, id] = cols(u, v);
        const face = 0.6 + hashPx(id, 0, 9) * 0.4;
        // Each column face lit by its own angle: a gradient across it, dark joints between.
        const facet = 0.85 + 0.3 * Math.min(1, f1 * 1.6);
        const joint = f2 - f1 < 0.06 ? 0.3 : f2 - f1 < 0.12 ? 0.7 : facet;
        // Horizontal fractures across each column.
        const frac = Math.abs(Math.sin((v * 6 + hashPx(id, 1, 10)) * Math.PI * 2)) < 0.04 ? 0.7 : 1;
        const k = clamp(
          face * joint * frac * (0.85 + n(u, v) * 0.3) + (hashPx(x, y, 11) - 0.5) * 0.06,
        );
        return [k, k, k];
      }),
    );
  });
}

/** Rusted hull plating, in color: plate seams, rivets, old paint and rust streaks. */
export function hullTexture(): THREE.Texture {
  return cached("hull", () => {
    const n = fbm(61, 4, 5);
    const paintN = fbm(62, 3, 4);
    const streak = fbm(63, 16, 3);
    const rust = rgb("#6b3b26");
    const rustLight = rgb("#a2582e");
    const paintC = rgb("#4a5458");
    return toTexture(
      paint(512, (u, v, x, y) => {
        // Plates: 4 across, 2 down, alternate rows offset by half a plate.
        const row = Math.floor(v * 2);
        const pu = (u * 4 + (row % 2) * 0.5) % 1;
        const pv = (v * 2) % 1;
        const seam = Math.min(pu, 1 - pu) * 4 < 0.012 || Math.min(pv, 1 - pv) * 2 < 0.012;
        const nearSeam = Math.min(pu, 1 - pu) * 4 < 0.035 || Math.min(pv, 1 - pv) * 2 < 0.035;
        const rivet =
          nearSeam &&
          !seam &&
          (Math.abs(((u * 64) % 1) - 0.5) < 0.18 || Math.abs(((v * 64) % 1) - 0.5) < 0.18) &&
          hashPx(Math.floor(u * 64), Math.floor(v * 64), 12) > 0.3;
        let c = blend(rust, rustLight, n(u, v));
        const painted = paintN(u, v) > 0.5;
        if (painted) c = blend(paintC, c, clamp((0.62 - paintN(u, v)) * 6));
        // Rust runs down from the seams.
        const s = streak(u * 0.25, v * 0.02 + u);
        c = shade(c, 0.85 + s * 0.3 - (painted ? 0 : 0.05));
        if (seam) c = shade(c, 0.45);
        if (rivet) c = shade(c, 1.25);
        return shade(c, 0.96 + (hashPx(x, y, 13) - 0.5) * 0.1);
      }),
    );
  });
}

/** Superstructure (light grey, tinted): painted plates with rows of windows. */
export function superstructureTexture(): THREE.Texture {
  return cached("super", () => {
    const n = fbm(71, 4, 4);
    const grime = fbm(72, 8, 3);
    return toTexture(
      paint(512, (u, v, x, y) => {
        const wu = (u * 8) % 1;
        const wv = (v * 4) % 1;
        const win = wu > 0.3 && wu < 0.7 && wv > 0.35 && wv < 0.6;
        const broken = hashPx(Math.floor(u * 8), Math.floor(v * 4), 14) > 0.8;
        let k = 0.82 + (n(u, v) - 0.5) * 0.2 - grime(u * 0.5, v * 0.05 + u) * 0.18;
        if (Math.abs(wv - 0.9) < 0.01) k *= 0.7; // deck lines
        if (win) return broken ? [0.08, 0.08, 0.08] : [0.18, 0.24, 0.28];
        k += (hashPx(x, y, 15) - 0.5) * 0.06;
        return [clamp(k), clamp(k), clamp(k)];
      }),
    );
  });
}

/** Shipping-container sides (grey, tinted per container): corrugation, rails, rust and dents. */
export function containerTexture(): THREE.Texture {
  return cached("container", () => {
    const n = fbm(81, 4, 4);
    const rustN = fbm(82, 3, 5);
    const streak = fbm(83, 24, 2);
    return toTexture(
      paint(512, (u, v, x, y) => {
        const p = (u * 12) % 1;
        // Trapezoid ribs: flat face, slope, flat back.
        const rib =
          p < 0.35 ? 1 : p < 0.5 ? 1 - (p - 0.35) * 4 : p < 0.85 ? 0.4 : 0.4 + (p - 0.85) * 4;
        let k = 0.58 + rib * 0.42 + (n(u, v) - 0.5) * 0.12;
        if (v < 0.05 || v > 0.95) k = 0.55; // top and bottom rails
        const r = rustN(u, v);
        let c: [number, number, number] = [k, k, k];
        // Rust patches, and rust runs down from the top rail.
        if (r > 0.6) c = blend(c, [0.42, 0.24, 0.14], clamp((r - 0.6) * 5) * 0.85);
        const run = streak(u, 0.5) * (1 - v);
        if (run > 0.55) c = blend(c, [0.36, 0.22, 0.14], clamp((run - 0.55) * 3) * 0.6);
        // Grime collects at the bottom.
        c = shade(c, 1 - clamp((v - 0.7) * 1.2) * 0.3);
        return shade(c, 1 + (hashPx(x, y, 16) - 0.5) * 0.06);
      }),
    );
  });
}

/** Painted steel (crane yellow, tinted): chips, grime streaks and a hazard band. */
export function paintedSteelTexture(): THREE.Texture {
  return cached("steel", () => {
    const n = fbm(91, 4, 4);
    const chips = fbm(92, 16, 3);
    const grime = fbm(93, 8, 3);
    return toTexture(
      paint(512, (u, v, x, y) => {
        let c: [number, number, number] = [0.95, 0.95, 0.95];
        c = shade(c, 0.9 + (n(u, v) - 0.5) * 0.15 - grime(u * 0.3, v * 0.06 + u) * 0.2);
        if (chips(u, v) > 0.68) c = [0.32, 0.26, 0.22];
        // Panel bolts in a grid.
        const bu = (u * 8) % 1;
        const bv = (v * 8) % 1;
        if (Math.hypot(bu - 0.5, bv - 0.5) < 0.05) c = shade(c, 0.7);
        return shade(c, 1 + (hashPx(x, y, 17) - 0.5) * 0.06);
      }),
    );
  });
}

/** Concrete (grey, tinted): pores, slab seams and water stains. */
export function concreteTexture(): THREE.Texture {
  return cached("concrete", () => {
    const n = fbm(101, 4, 5);
    const stain = fbm(102, 3, 4);
    const crack = fbm(103, 4, 4);
    return toTexture(
      paint(512, (u, v, x, y) => {
        let k = 0.8 + (n(u, v) - 0.5) * 0.18 - clamp((stain(u, v) - 0.55) * 2) * 0.2;
        if (hashPx(x, y, 18) > 0.985) k *= 0.6; // pores
        if (u < 0.006 || v < 0.006) k *= 0.6; // slab seams
        if (Math.abs(crack(u, v) - 0.5) < 0.005) k *= 0.6;
        k = clamp(k + (hashPx(x, y, 19) - 0.5) * 0.05);
        return [k, k, k];
      }),
    );
  });
}

/** Water surface normals (linear data), tiling. */
export function waterNormals(): THREE.Texture {
  return cached("water", () => {
    const h = fbm(111, 6, 4);
    const size = 256;
    const e = 1 / size;
    const t = toTexture(
      paint(size, (u, v) => {
        const dx = (h((u + e) % 1, v) - h((u - e + 1) % 1, v)) * 18;
        const dy = (h(u, (v + e) % 1) - h(u, (v - e + 1) % 1)) * 18;
        const l = Math.hypot(dx, dy, 1);
        return [(-dx / l) * 0.5 + 0.5, (-dy / l) * 0.5 + 0.5, (1 / l) * 0.5 + 0.5];
      }),
      false,
    );
    return t;
  });
}

/** A soft stain with alpha, for ground decals (white, tinted by the material). */
export function stainTexture(seed: number): THREE.Texture {
  return cached(`stain:${seed}`, () => {
    const n = fbm(120 + seed, 3, 4);
    const t = toTexture(
      paint(128, (u, v) => {
        const r = Math.hypot(u - 0.5, v - 0.5) * 2;
        const a = clamp((1 - r) * 1.6 + (n(u, v) - 0.5) * 1.8 - 0.2);
        return [1, 1, 1, a * a];
      }),
    );
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    return t;
  });
}

/**
 * Starship hull plating (dark gunmetal, in color): panels of mixed sizes with dark seams and lit
 * edges, scorch, and scratches. `shipLights` is the matching emissive mask (lit windows, strips).
 */
export function shipHullTexture(): THREE.Texture {
  return cached("ship", () => {
    const n = fbm(131, 4, 5);
    const scorch = fbm(132, 3, 4);
    const scratch = fbm(133, 32, 2);
    return toTexture(
      paint(512, (u, v, x, y) => {
        // Panels: a 8×8 grid, each cell split again in two or four at random.
        const cx = Math.floor(u * 8);
        const cy = Math.floor(v * 8);
        let fu = u * 8 - cx;
        let fv = v * 8 - cy;
        const split = hashPx(cx, cy, 20);
        let id = cx * 31 + cy;
        if (split > 0.45) {
          id = id * 2 + (fu > 0.5 ? 1 : 0);
          fu = (fu * 2) % 1;
        }
        if (split > 0.75) {
          id = id * 2 + (fv > 0.5 ? 1 : 0);
          fv = (fv * 2) % 1;
        }
        const tone = 0.33 + hashPx(id, 1, 21) * 0.09;
        let k = tone * (0.9 + n(u, v) * 0.2);
        const e = Math.min(fu, fv, 1 - fu, 1 - fv);
        if (e < 0.025)
          k = 0.06; // seam
        else if (e < 0.06 && (fu < 0.06 || fv < 0.06)) k *= 1.45; // lit top-left edge
        // Little hatches and vents on some panels.
        if (hashPx(id, 2, 22) > 0.8 && Math.abs(fu - 0.5) < 0.2 && Math.abs(fv - 0.5) < 0.08)
          k *= Math.abs(((fu * 20) % 1) - 0.5) < 0.2 ? 0.45 : 1;
        k *= 1 - Math.max(0, scorch(u, v) - 0.55) * 1.6;
        if (Math.abs(scratch(u, v * 0.1) - 0.5) < 0.004) k += 0.12;
        k += (hashPx(x, y, 23) - 0.5) * 0.03;
        // A faint blue-steel cast.
        return [clamp(k * 0.96), clamp(k * 0.98), clamp(k * 1.06)];
      }),
    );
  });
}

export function shipLightsTexture(): THREE.Texture {
  return cached("shipLights", () =>
    toTexture(
      paint(512, (u, v) => {
        const cx = Math.floor(u * 32);
        const cy = Math.floor(v * 32);
        const fu = u * 32 - cx;
        const fv = v * 32 - cy;
        // Sparse lit windows (some dead), and a few thin strips along panel rows.
        const win = hashPx(cx, cy, 24) > 0.93 && fu > 0.25 && fu < 0.75 && fv > 0.4 && fv < 0.6;
        const strip =
          cy % 8 === 3 && fv > 0.45 && fv < 0.55 && hashPx(Math.floor(u * 4), cy, 25) > 0.6;
        const k = win ? 0.9 : strip ? 0.7 : 0;
        return [k, k, k];
      }),
    ),
  );
}
