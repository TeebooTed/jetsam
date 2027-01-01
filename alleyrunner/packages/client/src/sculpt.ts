// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * Sculpting smooth bodies: shapes are fields (signed distances) that melt into each other, then one
 * continuous surface is drawn over them. That gives shoulders that flow into arms and trousers that
 * hang in one piece, where separate shapes per joint look like a jointed toy. Pure numbers, no
 * Three.js, so it can be tested.
 */

/** Signed distance to a surface, m: negative inside. */
export type Field = (x: number, y: number, z: number) => number;
export type P3 = readonly [number, number, number];
/** One slice of a loft: height, half width, half depth, and the slice's centre (x, z). */
export type Slice = readonly [y: number, rx: number, rz: number, cx?: number, cz?: number];

/** Distance to an ellipse or ellipsoid, close to exact near its surface. */
function oval(x: number, y: number, z: number, a: number, b: number, c: number): number {
  const k0 = Math.hypot(x / a, y / b, z / c);
  const k1 = Math.hypot(x / (a * a), y / (b * b), z / (c * c));
  return k1 < 1e-6 ? -Math.min(a, b, c) : (k0 * (k0 - 1)) / k1;
}

export const ellipsoid =
  ([cx, cy, cz]: P3, [a, b, c]: P3): Field =>
  (x, y, z) =>
    oval(x - cx, y - cy, z - cz, a, b, c);

/** A capsule whose radius runs from r1 to r2. */
export function taper(a: P3, b: P3, r1: number, r2: number): Field {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]] as const;
  const L = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
  return (x, y, z) => {
    const px = x - a[0];
    const py = y - a[1];
    const pz = z - a[2];
    const t = Math.min(1, Math.max(0, (px * d[0] + py * d[1] + pz * d[2]) / L));
    return Math.hypot(px - d[0] * t, py - d[1] * t, pz - d[2] * t) - (r1 + (r2 - r1) * t);
  };
}

/** A body through oval slices (top to bottom or bottom to top), curving smoothly between them. */
export function loft(slices: readonly Slice[], round = 0.02): Field {
  const s = [...slices]
    .sort((p, q) => p[0] - q[0])
    .map((r) => [r[0], r[1], r[2], r[3] ?? 0, r[4] ?? 0]);
  const n = s.length - 1;
  const lo = s[0]![0]!;
  const hi = s[n]![0]!;
  const slope = (i: number, k: number) => {
    const a = s[Math.max(0, i - 1)]!;
    const b = s[Math.min(n, i + 1)]!;
    return (b[k]! - a[k]!) / (b[0]! - a[0]!);
  };
  const m = s.map((_, i) => [0, 1, 2, 3, 4].map((k) => (k ? slope(i, k) : 0)));
  return (x, y, z) => {
    const yy = Math.min(hi, Math.max(lo, y));
    let i = 0;
    while (i < n - 1 && yy > s[i + 1]![0]!) i++;
    const a = s[i]!;
    const b = s[i + 1]!;
    const h = b[0]! - a[0]!;
    const t = (yy - a[0]!) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const at = (k: number) =>
      (2 * t3 - 3 * t2 + 1) * a[k]! +
      (t3 - 2 * t2 + t) * h * m[i]![k]! +
      (3 * t2 - 2 * t3) * b[k]! +
      (t3 - t2) * h * m[i + 1]![k]!;
    const dr = oval(x - at(3), 0, z - at(4), at(1), 1, at(2)) + round;
    const dy = Math.max(lo - y, y - hi) + round;
    return Math.hypot(Math.max(dr, 0), Math.max(dy, 0)) + Math.min(Math.max(dr, dy), 0) - round;
  };
}

/** The same shape seen through a move: `m` is a 4×4 column-major matrix from here to its space. */
export const moved =
  (f: Field, m: ArrayLike<number>): Field =>
  (x, y, z) =>
    f(
      m[0]! * x + m[4]! * y + m[8]! * z + m[12]!,
      m[1]! * x + m[5]! * y + m[9]! * z + m[13]!,
      m[2]! * x + m[6]! * y + m[10]! * z + m[14]!,
    );

/** Union with the join melted over about k metres. */
export function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - (h * h * k) / 4;
}
/** Blend shapes into one: start from the first, melt each next one in over its own k. */
export const melt =
  (first: Field, ...rest: (readonly [Field, number])[]): Field =>
  (x, y, z) => {
    let d = first(x, y, z);
    for (const [f, k] of rest) d = smin(d, f(x, y, z), k);
    return d;
  };
export const grow =
  (f: Field, by: number): Field =>
  (x, y, z) =>
    f(x, y, z) - by;
/** Only where both shapes are, with the edge rounded over k. */
export const within =
  (a: Field, b: Field, k = 0.006): Field =>
  (x, y, z) =>
    -smin(-a(x, y, z), -b(x, y, z), k);
/** `a` with `b` cut out of it. */
export const cut =
  (a: Field, b: Field, k = 0.008): Field =>
  (x, y, z) =>
    -smin(-a(x, y, z), b(x, y, z), k);

export interface Surface {
  position: Float32Array;
  normal: Float32Array;
  index: Uint32Array;
}

/**
 * The surface of a field inside a box, as triangles about `cell` in size with smooth normals
 * (surface nets). `skip` leaves out parts nobody can see, such as skin under a shirt.
 */
export function surface(f: Field, min: P3, max: P3, cell: number, skip?: Field): Surface {
  const nx = Math.ceil((max[0] - min[0]) / cell) + 1;
  const ny = Math.ceil((max[1] - min[1]) / cell) + 1;
  const nz = Math.ceil((max[2] - min[2]) / cell) + 1;
  const v = new Float32Array(nx * ny * nz);
  const id = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  // Blocks far from the surface get one sample instead of 64.
  const B = 4;
  const far = B * cell * 1.8;
  for (let k = 0; k < nz; k += B)
    for (let j = 0; j < ny; j += B)
      for (let i = 0; i < nx; i += B) {
        const c = B / 2;
        const mid = f(min[0] + (i + c) * cell, min[1] + (j + c) * cell, min[2] + (k + c) * cell);
        const skipBlock = Math.abs(mid) > far;
        for (let kk = k; kk < Math.min(nz, k + B); kk++)
          for (let jj = j; jj < Math.min(ny, j + B); jj++)
            for (let ii = i; ii < Math.min(nx, i + B); ii++)
              v[id(ii, jj, kk)] = skipBlock
                ? mid
                : f(min[0] + ii * cell, min[1] + jj * cell, min[2] + kk * cell);
      }

  const pos: number[] = [];
  const nor: number[] = [];
  const hidden: boolean[] = [];
  const at = new Int32Array(nx * ny * nz).fill(-1);
  const E = 0.003;
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        let n = 0;
        let sx = 0;
        let sy = 0;
        let sz = 0;
        for (let e = 0; e < 12; e++) {
          const axis = e >> 2;
          const p = e & 1;
          const q = (e >> 1) & 1;
          const a = axis === 0 ? [0, p, q] : axis === 1 ? [p, 0, q] : [p, q, 0];
          const va = v[id(i + a[0]!, j + a[1]!, k + a[2]!)]!;
          const o = axis === 0 ? 1 : axis === 1 ? nx : nx * ny;
          const vb = v[id(i + a[0]!, j + a[1]!, k + a[2]!) + o]!;
          if (va < 0 === vb < 0) continue;
          const t = va / (va - vb);
          sx += a[0]! + (axis === 0 ? t : 0);
          sy += a[1]! + (axis === 1 ? t : 0);
          sz += a[2]! + (axis === 2 ? t : 0);
          n++;
        }
        if (!n) continue;
        let x = min[0] + (i + sx / n) * cell;
        let y = min[1] + (j + sy / n) * cell;
        let z = min[2] + (k + sz / n) * cell;
        let gx = f(x + E, y, z) - f(x - E, y, z);
        let gy = f(x, y + E, z) - f(x, y - E, z);
        let gz = f(x, y, z + E) - f(x, y, z - E);
        const l = Math.hypot(gx, gy, gz) || 1;
        gx /= l;
        gy /= l;
        gz /= l;
        // Settle the point onto the true surface.
        const d = Math.max(-cell / 2, Math.min(cell / 2, f(x, y, z)));
        x -= gx * d;
        y -= gy * d;
        z -= gz * d;
        at[id(i, j, k)] = hidden.length;
        pos.push(x, y, z);
        nor.push(gx, gy, gz);
        hidden.push(skip ? skip(x, y, z) < 0 : false);
      }

  const tri: number[] = [];
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (hidden[a] && hidden[b] && hidden[c] && hidden[d]) return;
    if (flip) tri.push(a, c, b, a, d, c);
    else tri.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const o = id(i, j, k);
        const s = v[o]! < 0;
        if (s !== v[o + 1]! < 0)
          quad(at[id(i, j - 1, k - 1)]!, at[id(i, j, k - 1)]!, at[o]!, at[id(i, j - 1, k)]!, !s);
        if (s !== v[o + nx]! < 0)
          quad(at[id(i - 1, j, k - 1)]!, at[id(i - 1, j, k)]!, at[o]!, at[id(i, j, k - 1)]!, !s);
        if (s !== v[o + nx * ny]! < 0)
          quad(at[id(i - 1, j - 1, k)]!, at[id(i, j - 1, k)]!, at[o]!, at[id(i - 1, j, k)]!, !s);
      }

  // Keep only the points still in use.
  const to = new Int32Array(hidden.length).fill(-1);
  const P: number[] = [];
  const N: number[] = [];
  const index = new Uint32Array(tri.length);
  tri.forEach((t, i) => {
    if (to[t]! < 0) {
      to[t] = P.length / 3;
      P.push(pos[t * 3]!, pos[t * 3 + 1]!, pos[t * 3 + 2]!);
      N.push(nor[t * 3]!, nor[t * 3 + 1]!, nor[t * 3 + 2]!);
    }
    index[i] = to[t]!;
  });
  return { position: new Float32Array(P), normal: new Float32Array(N), index };
}

/** How far forward (+z) a shape's surface is at (x, y). */
export function frontOf(f: Field, x: number, y: number, from = 0.4): number {
  let z = from;
  for (let i = 0; i < 60; i++) {
    const d = f(x, y, z);
    if (d < 1e-4 || z < -0.3) break;
    z -= d * 0.8;
  }
  return z;
}
