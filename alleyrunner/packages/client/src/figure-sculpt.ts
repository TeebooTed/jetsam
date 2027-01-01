// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { MeshoptSimplifier } from "meshoptimizer";
import * as THREE from "three";
import {
  B,
  BUILDS,
  CHEST_Y,
  ELBOW,
  HEAD,
  PARTS,
  SHOULDER,
  SIDES,
  bindPose,
  makeRig,
  sideAt,
  type Build,
  type Figures,
  type Part,
  type Rig,
  type Sculpture,
  type Template,
} from "./figure";
import { RIG } from "./motion";
import {
  cut,
  ellipsoid,
  frontOf,
  grow,
  loft,
  melt,
  moved,
  surface,
  smin,
  taper,
  within,
  type Field,
  type P3,
  type Slice,
  type Surface,
} from "./sculpt";

/**
 * The sculptor: everyone's body, clothes, hair and face, as the owner drew them (docs/art/). Too slow
 * to run on a phone each time, so `pnpm figures` runs it and saves the result as
 * src/figures.bin. After changing anything here or in sculpt.ts, run that again.
 */

// --- Skin weights --------------------------------------------------------------------------------

type Weights = [bone: number, weight: number][];
type Skinning = (x: number, y: number, z: number) => Weights;
const BONES = 21;

/** How much each bone moves a point: nearest bones most, easing from one to the next at a joint. */
function bodyWeights(r: Rig): Skinning {
  const w = (b: THREE.Object3D, p: P3): P3 =>
    new THREE.Vector3(...p).applyMatrix4(b.matrixWorld).toArray() as unknown as P3;
  const segs: { bone: number; d: Field }[] = [
    { bone: 0, d: taper([-0.06, RIG.stand + 0.01, 0], [0.06, RIG.stand + 0.01, 0], 0.03, 0.03) },
    { bone: 1, d: taper([0, CHEST_Y + 0.14, 0], [0, CHEST_Y + 0.6, 0], 0.03, 0.03) },
    { bone: 1, d: taper([-0.12, CHEST_Y + 0.46, 0], [0.12, CHEST_Y + 0.46, 0], 0.03, 0.03) },
    { bone: 2, d: taper([0, HEAD - 0.08, 0], [0, HEAD + 0.1, 0], 0.03, 0.03) },
  ];
  SIDES.forEach((s, i) => {
    const o = sideAt(s);
    const leg = r.legs[i]!;
    const arm = r.arms[i]!;
    const add = (bone: number, b: THREE.Object3D, from: number, to: number) =>
      segs.push({ bone: o + bone, d: taper(w(b, [0, from, 0]), w(b, [0, to, 0]), 0, 0) });
    add(B.leg, leg, -0.09, -RIG.thigh);
    add(B.shin, leg, -RIG.thigh, -0.92);
    add(B.arm, arm, -0.03, -ELBOW);
    add(B.fore, arm, -ELBOW, -0.6);
  });
  /** Joints with a half-turned bone: [parent, child, half]. */
  const joints = SIDES.flatMap((s) => {
    const o = sideAt(s);
    return [
      [0, o + B.leg, o + B.hipHalf],
      [o + B.leg, o + B.shin, o + B.kneeHalf],
      [1, o + B.arm, o + B.armHalf],
      [o + B.arm, o + B.fore, o + B.elbowHalf],
    ] as const;
  });
  const dist = new Float64Array(r.bones.length);
  const wt = new Float64Array(r.bones.length);
  return (x, y, z) => {
    dist.fill(9);
    for (const { bone, d } of segs) dist[bone] = Math.min(dist[bone]!, d(x, y, z));
    const near = Math.min(...dist);
    let sum = 0;
    dist.forEach((d, i) => (sum += wt[i] = Math.exp(-(d - near) * 42)));
    for (let i = 0; i < wt.length; i++) wt[i]! /= sum;
    for (const [a, b, h] of joints) {
      const wa = wt[a]!;
      const wb = wt[b]!;
      if (wa < 1e-4 || wb < 1e-4) continue;
      const mid = (2 * wa * wb) / (wa + wb);
      wt[h]! += mid;
      wt[a]! -= mid / 2;
      wt[b]! -= mid / 2;
    }
    return [...wt].map((v, i): [number, number] => [i, v]);
  };
}
const rigid =
  (bone: number): Skinning =>
  () => [[bone, 1]];

// --- Collecting the sculpted pieces -----------------------------------------------------------------

interface Chunk {
  position: number[] | Float32Array;
  normal: number[] | Float32Array;
  index: number[] | Uint32Array;
  part: Part;
  skin: Skinning;
  line: boolean;
}
function bake(chunks: Chunk[], uv = false): Template {
  const sorted = [...chunks].sort((a, b) => Number(b.line) - Number(a.line));
  const n = sorted.reduce((t, c) => t + c.position.length / 3, 0);
  const t = {
    position: new Float32Array(n * 3),
    normal: new Float32Array(n * 3),
    skinIndex: new Uint8Array(n * 4),
    skinWeight: new Uint8Array(n * 4),
    uv: uv ? new Float32Array(0) : null,
    part: new Uint8Array(n),
  };
  const index: number[] = [];
  let lined = 0;
  let at = 0;
  for (const c of sorted) {
    const count = c.position.length / 3;
    t.position.set(c.position, at * 3);
    t.normal.set(c.normal, at * 3);
    t.part.fill(PARTS.indexOf(c.part), at, at + count);
    for (let i = 0; i < count; i++) {
      const [x, y, z] = [c.position[i * 3]!, c.position[i * 3 + 1]!, c.position[i * 3 + 2]!];
      const top = [...c.skin(x, y, z)].sort((a, b) => b[1] - a[1]).slice(0, 4);
      const sum = top.reduce((s, [, w]) => s + w, 0);
      top.forEach(([b, w], k) => {
        t.skinIndex[(at + i) * 4 + k] = b;
        t.skinWeight[(at + i) * 4 + k] = Math.round((w / sum) * 255);
      });
    }
    for (const i of c.index) index.push(i + at);
    if (c.line) lined = index.length;
    at += count;
  }
  return { ...t, index: new Uint32Array(index), lined };
}

/** Drawn shapes laid on a surface: eyes, brows, a mouth, the lines of a chest. */
class Ink {
  constructor(
    private on: Field,
    private cy: number,
    private skin: Skinning,
    private out: Chunk[],
    /** Clear of the surface, m. */
    private clear = 0.0016,
  ) {}
  private layer = 0;
  private put(pts: [number, number][], index: number[], part: Part): void {
    this.layer++;
    const lift = this.clear + this.layer * 0.00035;
    const position: number[] = [];
    const normal: number[] = [];
    const E = 0.006;
    for (const [x, y0] of pts) {
      const y = y0 + this.cy;
      const z = frontOf(this.on, x, y);
      const g = new THREE.Vector3(
        this.on(x + E, y, z) - this.on(x - E, y, z),
        this.on(x, y + E, z) - this.on(x, y - E, z),
        this.on(x, y, z + E) - this.on(x, y, z - E),
      ).normalize();
      position.push(x + g.x * lift, y + g.y * lift, z + g.z * lift);
      normal.push(g.x, g.y, g.z);
    }
    // Every triangle faces forward.
    for (let i = 0; i < index.length; i += 3) {
      const [a, b, c] = [pts[index[i]!]!, pts[index[i + 1]!]!, pts[index[i + 2]!]!];
      if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0)
        [index[i + 1], index[i + 2]] = [index[i + 2]!, index[i + 1]!];
    }
    this.out.push({ position, normal, index, part, skin: this.skin, line: false });
  }
  /** A filled outline. */
  fill(edge: [number, number][], part: Part): this {
    const n = edge.length;
    const cx = edge.reduce((s, p) => s + p[0], 0) / n;
    const cy = edge.reduce((s, p) => s + p[1], 0) / n;
    const pts: [number, number][] = [[cx, cy]];
    const index: number[] = [];
    const R = 3;
    for (let r = 1; r <= R; r++)
      for (const [x, y] of edge) pts.push([cx + ((x - cx) * r) / R, cy + ((y - cy) * r) / R]);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      index.push(0, 1 + i, 1 + j);
      for (let r = 1; r < R; r++) {
        const a = 1 + (r - 1) * n;
        const b = 1 + r * n;
        index.push(a + i, b + i, b + j, a + i, b + j, a + j);
      }
    }
    this.put(pts, index, part);
    return this;
  }
  /** A brush line through points, `width` wide in the middle and thinner at the ends. */
  stroke(through: [number, number][], width: number, part: Part, ends = 0.25): this {
    const curve = new THREE.SplineCurve(through.map((p) => new THREE.Vector2(...p)));
    const N = 14;
    const pts: [number, number][] = [];
    const index: number[] = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const p = curve.getPoint(t);
      const d = curve.getTangent(t);
      const w = (width / 2) * (ends + (1 - ends) * Math.sin(Math.PI * t) ** 0.7);
      for (const k of [-1, 0, 1]) pts.push([p.x - d.y * w * k, p.y + d.x * w * k]);
      if (i < N)
        for (const k of [0, 1]) {
          const a = i * 3 + k;
          index.push(a, a + 3, a + 4, a, a + 4, a + 1);
        }
    }
    this.put(pts, index, part);
    return this;
  }
}

// --- The sculptures ----------------------------------------------------------------------------------

/** A shape given in a bone's own space, placed in the sculpting pose. */
const on = (b: THREE.Object3D, f: Field): Field =>
  moved(f, new THREE.Matrix4().copy(b.matrixWorld).invert().elements);
const shift =
  (f: Field, dy: number): Field =>
  (x, y, z) =>
    f(x, y - dy, z);
const both = (f: (s: number) => Field): Field[] => SIDES.map(f);

const TORSO: Record<Build, Slice[]> = {
  cargo: [
    [-0.1, 0.143, 0.1],
    [0.02, 0.134, 0.097],
    [0.1, 0.133, 0.096],
    [0.22, 0.148, 0.103, 0, 0.004],
    [0.34, 0.163, 0.112, 0, 0.004],
    [0.43, 0.168, 0.104],
    [0.5, 0.15, 0.085, 0, -0.008],
    [0.56, 0.08, 0.062, 0, -0.012],
  ],
  joggers: [
    [-0.1, 0.152, 0.105],
    [0.02, 0.14, 0.1],
    [0.1, 0.143, 0.1],
    [0.22, 0.175, 0.113],
    [0.33, 0.203, 0.124],
    [0.42, 0.208, 0.117],
    [0.5, 0.18, 0.092, 0, -0.01],
    [0.57, 0.09, 0.07, 0, -0.016],
  ],
  mugger: [
    [-0.13, 0.18, 0.135],
    [-0.08, 0.196, 0.15],
    [0.04, 0.2, 0.152],
    [0.2, 0.196, 0.145],
    [0.34, 0.2, 0.14],
    [0.44, 0.195, 0.125],
    [0.52, 0.16, 0.105],
    [0.58, 0.1, 0.085],
  ],
};
/** Shoulder to wrist, down the arm's own line. */
const ARM: Record<Build, Slice[]> = {
  cargo: [
    [0.0, 0.05, 0.053],
    [-0.08, 0.047, 0.051],
    [-0.16, 0.044, 0.049, 0, 0.003],
    [-0.27, 0.036, 0.038],
    [-0.33, 0.039, 0.041, 0, 0.002],
    [-0.42, 0.034, 0.035],
    [-0.52, 0.024, 0.029],
    [-0.57, 0.022, 0.03],
  ],
  joggers: [
    [0.0, 0.066, 0.07],
    [-0.08, 0.06, 0.066],
    [-0.15, 0.06, 0.071, 0, 0.005],
    [-0.27, 0.045, 0.048],
    [-0.335, 0.053, 0.055, 0, 0.003],
    [-0.42, 0.043, 0.044],
    [-0.52, 0.029, 0.035],
    [-0.57, 0.026, 0.035],
  ],
  mugger: [
    [0.0, 0.076, 0.08],
    [-0.14, 0.067, 0.072],
    [-0.27, 0.06, 0.062],
    [-0.4, 0.058, 0.059],
    [-0.48, 0.058, 0.06],
    [-0.52, 0.044, 0.047],
    [-0.56, 0.04, 0.044],
  ],
};
/** Hip to ankle, in the cloth, down the leg's own line. */
const LEG: Record<Build, Slice[]> = {
  cargo: [
    [0.07, 0.03, 0.05],
    [0.0, 0.068, 0.09],
    [-0.1, 0.093, 0.111],
    [-0.2, 0.101, 0.113],
    [-0.32, 0.098, 0.106],
    [-0.46, 0.095, 0.104],
    [-0.62, 0.098, 0.108],
    [-0.76, 0.108, 0.122, 0, 0.008],
    [-0.88, 0.108, 0.13, 0, 0.018],
  ],
  joggers: [
    [0.07, 0.03, 0.05],
    [0.0, 0.07, 0.092],
    [-0.1, 0.094, 0.112],
    [-0.2, 0.101, 0.112],
    [-0.32, 0.092, 0.1],
    [-0.46, 0.081, 0.09],
    [-0.6, 0.083, 0.09, 0, -0.008],
    [-0.74, 0.081, 0.087],
    [-0.8, 0.08, 0.09, 0, 0.004],
    [-0.845, 0.064, 0.078, 0, 0.008],
  ],
  mugger: [
    [0.07, 0.03, 0.05],
    [0.0, 0.068, 0.09],
    [-0.1, 0.091, 0.108],
    [-0.2, 0.095, 0.107],
    [-0.32, 0.088, 0.097],
    [-0.46, 0.082, 0.09],
    [-0.62, 0.08, 0.088],
    [-0.78, 0.08, 0.09],
    [-0.875, 0.08, 0.095, 0, 0.012],
  ],
};

/** Folds where cloth bunches: deep near the ankle, slight behind the knee. */
function folds(s: number, amount: number): Field {
  return (x, y, z) => {
    const a = Math.atan2(x * s, z);
    const ankle = Math.max(0, 1 - Math.abs(y + 0.76) / 0.15);
    const knee = Math.max(0, 1 - Math.abs(y + 0.48) / 0.12) * 0.55;
    const hip = Math.max(0, 1 - Math.abs(y + 0.07) / 0.1) * 0.35 * Math.max(0, Math.cos(a));
    return (
      amount *
      (ankle * Math.sin(y * 74 + 1.5 * Math.sin(a + s) + Math.cos(a * 2)) +
        knee * Math.sin(y * 62 + 1.8 * Math.sin(a * 1 + 0.6)) +
        hip * Math.sin(y * 70 + 2.4 * a))
    );
  };
}

function headField(build: Build): Field {
  const jaw = build === "joggers" ? 1.07 : build === "mugger" ? 1.04 : 1;
  return melt(
    // The skull, then the face in front of it, narrowing to the chin.
    ellipsoid([0, 0.042, -0.014], [0.134, 0.132, 0.15]),
    [ellipsoid([0, -0.035, 0.03], [0.109 * jaw, 0.104, 0.106]), 0.05],
    [ellipsoid([0, -0.106, 0.062], [0.05 * jaw, 0.036 * jaw, 0.048]), 0.06],
    ...both((s) => ellipsoid([s * 0.058, -0.045, 0.075], [0.044, 0.04, 0.044])).map(
      (f) => [f, 0.03] as const,
    ),
  );
}
function featuresField(build: Build): Field {
  const big = build === "joggers" ? 1.18 : 1;
  return melt(
    headField(build),
    [taper([0, 0.0, 0.128], [0, -0.034, 0.15], 0.009 * big, 0.0135 * big), 0.022],
    ...both((s) => ellipsoid([s * 0.0125 * big, -0.04, 0.138], [0.01, 0.0085, 0.011])).map(
      (f) => [f, 0.01] as const,
    ),
    ...both((s) => ellipsoid([s * 0.137, -0.008, -0.008], [0.017, 0.04, 0.027])).map(
      (f) => [f, 0.014] as const,
    ),
  );
}

/** A hand, loosely closed as in a run, below the wrist in the arm's own space. */
function handField(s: number, size: number, glove: number): Field {
  const p = (x: number, y: number, z: number): P3 => [
    -s * x * size,
    -0.57 + (y + 0.57) * size,
    z * size,
  ];
  const r = 0.0112 * size + glove;
  const fingers: (readonly [Field, number])[] = [-0.031, -0.0105, 0.0105, 0.031].flatMap((z, i) => {
    const l = [0.004, 0, 0, 0.006][i]!;
    return [
      [taper(p(0, -0.615, z), p(0.008, -0.655 + l, z), r, r), 0.008],
      [taper(p(0.008, -0.655 + l, z), p(0.036, -0.662 + l, z), r, r), 0.004],
      [taper(p(0.036, -0.662 + l, z), p(0.04, -0.632, z), r, r * 0.9), 0.004],
    ] as const;
  });
  return melt(
    loft(
      [
        [-0.53, 0.02 + glove, 0.027 + glove],
        [-0.57, 0.02 * size + glove, 0.032 * size + glove],
        [p(0, -0.625, 0)[1], 0.018 * size + glove, 0.041 * size + glove],
      ],
      0.012,
    ),
    ...fingers,
    [taper(p(0.004, -0.578, 0.03), p(0.018, -0.612, 0.05), r * 1.2, r * 1.1), 0.014],
    [taper(p(0.018, -0.612, 0.05), p(0.036, -0.64, 0.036), r * 1.1, r * 0.95), 0.005],
  );
}

/** The outline of an eye and what sits in it, in the head's own space. */
interface Eye {
  x: number;
  y: number;
  w: number;
  /** Height of the lids above and below the middle. */
  up: number;
  lo: number;
  /** The upper lid's slope: positive lifts the outer corner. */
  slant: number;
  /** A heavy lid cuts straight across at this height. */
  lid?: number;
  iris: number;
  look: number;
}
const EYES: Record<Build, Eye> = {
  cargo: {
    x: 0.05,
    y: -0.004,
    w: 0.0275,
    up: 0.0245,
    lo: 0.0175,
    slant: 0.003,
    iris: 0.0165,
    look: 0.003,
  },
  joggers: {
    x: 0.05,
    y: 0.0,
    w: 0.029,
    up: 0.02,
    lo: 0.013,
    slant: 0.002,
    lid: 0.006,
    iris: 0.0125,
    look: 0,
  },
  mugger: {
    x: 0.052,
    y: 0.0,
    w: 0.033,
    up: 0.026,
    lo: 0.018,
    slant: 0.013,
    lid: 0.012,
    iris: 0.0135,
    look: 0.003,
  },
};

function drawEye(ink: Ink, e: Eye, s: number): void {
  const upper = (u: number) =>
    Math.min(e.up * Math.pow(Math.max(0, 1 - u * u), 0.6), e.lid ?? 1) + e.slant * u;
  const lower = (u: number) => -e.lo * Math.pow(Math.max(0, 1 - u * u), 0.6) + e.slant * u;
  const X = (u: number) => s * (e.x + e.w * u);
  const N = 12;
  const us = Array.from({ length: N + 1 }, (_, i) => -Math.cos((i / N) * Math.PI));
  ink.fill(
    [
      ...us.map((u): [number, number] => [X(u), e.y + upper(u)]),
      ...us
        .slice(1, -1)
        .reverse()
        .map((u): [number, number] => [X(u), e.y + lower(u)]),
    ],
    "white",
  );
  const round = (cx: number, cy: number, r: number, part: Part) =>
    ink.fill(
      Array.from({ length: 20 }, (_, i): [number, number] => {
        const a = (i / 20) * Math.PI * 2;
        const x = cx + Math.cos(a) * r;
        const u = Math.max(-1, Math.min(1, (x * s - e.x) / e.w));
        const y = cy + Math.sin(a) * r * 1.12;
        return [x, Math.max(e.y + lower(u), Math.min(e.y + upper(u), y))];
      }),
      part,
    );
  const ix = s * e.x + e.look;
  const iy = e.y + (e.lid ? -0.002 : 0.002);
  round(ix, iy, e.iris, "iris");
  round(ix, iy, e.iris * 0.56, "ink");
  round(ix + e.iris * 0.38, iy + e.iris * (e.lid ? 0.1 : 0.45), e.iris * 0.27, "white");
  // The lash line, heavier toward the outer corner, and a light lower lid.
  ink.stroke(
    us
      .filter((_, i) => i % 2 === 0)
      .map((u): [number, number] => [X(u * 1.06), e.y + upper(u) + 0.0015]),
    0.0085,
    "ink",
    0.45,
  );
  ink.stroke(
    [-0.55, 0, 0.6].map((u): [number, number] => [X(u), e.y + lower(u) - 0.001]),
    0.0028,
    "ink",
  );
}

/** A heavy gold link chain resting on the chest and round the back of the neck. */
function chain(out: Chunk[], on: Field): void {
  const E = 0.003;
  /** The nearest spot resting on the skin. */
  const rest = (p: THREE.Vector3): THREE.Vector3 => {
    for (let i = 0; i < 6; i++) {
      const { x, y, z } = p;
      const g = new THREE.Vector3(
        on(x + E, y, z) - on(x - E, y, z),
        on(x, y + E, z) - on(x, y - E, z),
        on(x, y, z + E) - on(x, y, z - E),
      ).normalize();
      p.addScaledVector(g, 0.008 - on(x, y, z));
    }
    return p;
  };
  const N = 46;
  const loop = Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2;
    const front = Math.max(0, -Math.cos(a));
    // Low on the chest in front, up over the shoulders and behind.
    return rest(
      new THREE.Vector3(
        Math.sin(a) * 0.088,
        CHEST_Y + 0.6 - front ** 1.1 * 0.175,
        -Math.cos(a) * 0.085 + front * 0.05,
      ),
    );
  });
  const spots = new THREE.CatmullRomCurve3(loop, true).getSpacedPoints(N).slice(0, N).map(rest);
  spots.forEach((p, i) => {
    const along = spots[(i + 1) % N]!.clone()
      .sub(spots[(i + N - 1) % N]!)
      .normalize();
    // Alternate links lie flat and stand on edge, as in a real chain.
    const g = new THREE.TorusGeometry(0.0125, 0.0052, 4, 7).scale(1.35, 1, 1);
    if (i % 2) g.rotateX(Math.PI / 2);
    g.applyQuaternion(
      new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), along),
    ).translate(p.x, p.y, p.z);
    out.push({
      position: g.attributes.position!.array as Float32Array,
      normal: g.attributes.normal!.array as Float32Array,
      index: [...g.index!.array],
      part: "gold",
      skin: rigid(1),
      line: false,
    });
  });
}

/**
 * The same surface with far fewer triangles: large ones where it's flat and stiff, small ones where
 * it curves or bends at a joint. Half a millimetre or so of difference, never seen in the game.
 */
function fewer(s: Surface, skin: Skinning, error = 0.0014): Surface {
  const n = s.position.length / 3;
  // Each point's normal and how much every bone moves it count as well as where it is.
  const stride = 3 + BONES;
  const extra = new Float32Array(n * stride);
  for (let i = 0; i < n; i++) {
    extra.set(s.normal.subarray(i * 3, i * 3 + 3), i * stride);
    for (const [b, w] of skin(s.position[i * 3]!, s.position[i * 3 + 1]!, s.position[i * 3 + 2]!))
      extra[i * stride + 3 + b] = w;
  }
  const weights = [...Array(3).fill(0.0042), ...Array(BONES).fill(0.008)] as number[];
  const [index] = MeshoptSimplifier.simplifyWithAttributes(
    s.index,
    s.position,
    3,
    extra,
    stride,
    weights,
    null,
    0,
    error,
    ["ErrorAbsolute"],
  );
  const to = new Map<number, number>();
  for (const i of index) if (!to.has(i)) to.set(i, to.size);
  const pick = (a: Float32Array) =>
    Float32Array.from([...to.keys()].flatMap((i) => [a[i * 3]!, a[i * 3 + 1]!, a[i * 3 + 2]!]));
  return {
    position: pick(s.position),
    normal: pick(s.normal),
    index: index.map((i) => to.get(i)!),
  };
}

export function sculpt(build: Build): Sculpture {
  const r = makeRig(build);
  bindPose(r);
  const cargo = build === "cargo";
  const joggers = build === "joggers";
  const mugger = build === "mugger";
  const skin = bodyWeights(r);
  const headSkin = rigid(2);
  const chunks: Chunk[] = [];
  const add = (
    f: Field,
    min: P3,
    max: P3,
    cell: number,
    part: Part,
    w = skin,
    skip?: Field,
    line = true,
  ) => chunks.push({ ...fewer(surface(f, min, max, cell, skip), w), part, skin: w, line });

  // --- Trousers ---
  const pelvis = loft([
    [0.86, 0.14, 0.1],
    [0.92, 0.166, 0.122, 0, -0.004],
    [0.98, 0.16, 0.117, 0, -0.002],
    [1.05, 0.149, 0.108],
  ]);
  const pants = melt(
    pelvis,
    ...both((s) => ellipsoid([s * 0.072, 0.915, -0.062], [0.088, 0.09, 0.075])).map(
      (f) => [f, 0.05] as const,
    ),
    ...SIDES.map((s, i) => {
      const leg = loft(LEG[build], 0.012);
      const wave = folds(s, cargo ? 0.0075 : joggers ? 0.0062 : 0.005);
      return [on(r.legs[i]!, (x, y, z) => leg(x, y, z) - wave(x, y, z)), 0.035] as const;
    }),
  );
  add(pants, [-0.36, 0.05, -0.2], [0.36, 1.08, 0.2], 0.014, "pants");

  // --- Torso and arms ---
  const torso = melt(
    shift(loft(TORSO[build]), CHEST_Y),
    // Trapezius, from the neck out to the shoulders.
    ...both((s) =>
      taper(
        [s * 0.035, CHEST_Y + 0.64, -0.022],
        [s * (SHOULDER[build] - 0.03), CHEST_Y + 0.5, -0.012],
        joggers ? 0.045 : 0.032,
        joggers ? 0.05 : 0.042,
      ),
    ).map((f) => [f, 0.05] as const),
    ...(joggers
      ? both((s) => ellipsoid([s * 0.078, CHEST_Y + 0.385, 0.078], [0.092, 0.06, 0.044])).map(
          (f) => [f, 0.022] as const,
        )
      : []),
    ...(joggers
      ? [0.085, 0.155, 0.225].flatMap((y, i) =>
          both((s) =>
            ellipsoid([s * 0.034, CHEST_Y + y, 0.088 + i * 0.006], [0.032, 0.033, 0.021]),
          ).map((f) => [f, 0.012] as const),
        )
      : []),
  );
  const limbs = SIDES.map((_, i) => {
    const big = joggers ? 1.3 : mugger ? 1.35 : 1;
    return on(
      r.arms[i]!,
      melt(loft(ARM[build], 0.015), [
        ellipsoid([0, -0.018, 0], [0.054 * big, 0.07 * big, 0.056 * big]),
        0.03,
      ]),
    );
  });
  const neck = shift(
    loft([
      [0.5, 0.075, 0.07, 0, -0.016],
      [0.57, joggers ? 0.068 : 0.054, joggers ? 0.066 : 0.055, 0, -0.012],
      [0.66, joggers ? 0.064 : 0.05, joggers ? 0.064 : 0.053, 0, -0.008],
      [0.74, joggers ? 0.064 : 0.05, joggers ? 0.064 : 0.053, 0, -0.004],
    ]),
    CHEST_Y,
  );
  const bare = melt(torso, [neck, 0.03], [limbs[0]!, 0.045], [limbs[1]!, 0.045]);
  const face = shift(mugger ? headField(build) : featuresField(build), HEAD);
  const CELL = 0.012;
  let knit: Template | null = null;
  const A0: P3 = [-0.62, 0.92, -0.2];
  const A1: P3 = [0.62, 1.64, 0.2];

  if (mugger) {
    // The hoodie: one baggy shape with its sleeves, the hood bunched behind the neck.
    const loose: Field = (x, y, z) => {
      const waist = Math.max(0, 1 - Math.abs(y - 1.0) / 0.1);
      const a = Math.atan2(x, z);
      return 0.005 * waist * Math.sin(y * 80 + 2 * Math.sin(a * 2));
    };
    const hood = melt(
      ellipsoid([0, CHEST_Y + 0.6, -0.1], [0.125, 0.085, 0.085]),
      ...both((s) =>
        taper([s * 0.1, CHEST_Y + 0.6, -0.06], [s * 0.035, CHEST_Y + 0.53, 0.1], 0.05, 0.036),
      ).map((f) => [f, 0.04] as const),
    );
    const cloth = melt(torso, [limbs[0]!, 0.05], [limbs[1]!, 0.05], [hood, 0.02]);
    const hoodie: Field = (x, y, z) => cloth(x, y, z) - loose(x, y, z);
    add(hoodie, [-0.62, 0.84, -0.24], [0.62, 1.74, 0.24], 0.014, "top");
    // The ribbed hem, and the pouch at the front.
    add(
      within(grow(cloth, 0.004), ellipsoid([0, 0.895, 0], [0.4, 0.026, 0.4])),
      [-0.26, 0.85, -0.2],
      [0.26, 0.94, 0.2],
      0.0145,
      "topDark",
    );
    add(
      within(
        grow(cloth, 0.011),
        loft([
          [0.96, 0.125, 0.2, 0, 0.2],
          [1.03, 0.122, 0.2, 0, 0.2],
          [1.1, 0.07, 0.2, 0, 0.2],
        ]),
        0.01,
      ),
      [-0.15, 0.94, 0.02],
      [0.15, 1.13, 0.22],
      0.011,
      "topDark",
    );
    SIDES.forEach((s, i) => {
      const cuff = within(
        grow(limbs[i]!, 0.004),
        on(r.arms[i]!, ellipsoid([0, -0.525, 0], [0.2, 0.022, 0.2])),
      );
      const c = new THREE.Vector3(0, -0.525, 0).applyMatrix4(r.arms[i]!.matrixWorld);
      add(
        cuff,
        [c.x - 0.08, c.y - 0.07, -0.07],
        [c.x + 0.08, c.y + 0.07, 0.07],
        0.01,
        "topDark",
        rigid(sideAt(s) + B.fore),
      );
    });
    add(
      melt(neck, [face, 0.02]),
      [-0.19, HEAD - 0.2, -0.2],
      [0.19, HEAD + 0.21, 0.2],
      0.0162,
      "top",
      headSkin,
    );
  } else {
    let under: Field | undefined;
    if (cargo) {
      // The tank top: the torso a little looser, scooped at the neck and armholes.
      const flare: Field = (_x, y) => 0.0095 + 0.036 * Math.max(0, 1 - (y - 0.92) / 0.26) ** 1.4;
      const scoop = melt(
        ellipsoid([0, CHEST_Y + 0.6, 0.075], [0.087, 0.135, 0.13]),
        [ellipsoid([0, CHEST_Y + 0.64, -0.09], [0.087, 0.115, 0.12]), 0.02],
        [ellipsoid([0, CHEST_Y + 0.69, -0.01], [0.112, 0.14, 0.15]), 0.02],
      );
      const armholes = both((s) =>
        ellipsoid([s * (SHOULDER.cargo + 0.03), CHEST_Y + 0.47, 0], [0.088, 0.125, 0.2]),
      );
      const drape: Field = (x, y, z) => {
        const low = Math.max(0, 1 - Math.abs(y - 1.03) / 0.11);
        return 0.0032 * low * Math.sin(y * 78 + 2.5 * Math.sin(Math.atan2(x, z) * 2 + 0.7));
      };
      const shirt = cut(
        cut(
          cut(
            (x, y, z) =>
              // It hangs outside the trousers.
              smin(torso(x, y, z) - flare(x, y, z), pants(x, y, z) - 0.009, 0.03) - drape(x, y, z),
            scoop,
            0.012,
          ),
          armholes[0]!,
          0.012,
        ),
        armholes[1]!,
        0.012,
      );
      const tank = within(shirt, (_x, y) => 0.95 - y, 0.01);
      under = (x, y, z) => tank(x, y, z) + 0.006;
      const t: Chunk[] = [
        {
          ...fewer(surface(tank, [-0.24, 0.92, -0.19], [0.24, 1.7, 0.19], 0.0055), skin, 0.0006),
          part: "top",
          skin,
          line: true,
        },
      ];
      knit = bake(t, true);
    } else {
      under = (x, y, z) => pants(x, y, z) + 0.006;
    }
    add(bare, A0, A1, CELL, "skin", skin, under);
    const whole = melt(bare, [face, 0.018]);
    // The head, finer, overlapping the body by a cell or two so no seam shows.
    add(whole, [-0.18, 1.6, -0.19], [0.18, HEAD + 0.2, 0.19], 0.0085, "skin", (x, y, z) =>
      y > HEAD - 0.1 ? [[2, 1]] : skin(x, y, z),
    );
  }

  // --- Hands ---
  SIDES.forEach((s, i) => {
    const arm = r.arms[i]!;
    const hand = on(arm, handField(s, joggers ? 1.12 : 1, mugger ? 0.003 : 0));
    // A bare hand grows out of the wrist, and its open end lies on the arm; a glove goes over it.
    const f = mugger
      ? hand
      : within(
          melt(limbs[i]!, [hand, 0.02]),
          on(arm, (_x, y) => y + 0.5),
          0.001,
        );
    const open = mugger ? undefined : on(arm, (_x, y) => -0.506 - y);
    const c = new THREE.Vector3(0, -0.6, 0).applyMatrix4(r.arms[i]!.matrixWorld);
    add(
      f,
      [c.x - 0.1, c.y - 0.1, -0.075],
      [c.x + 0.1, c.y + 0.1, 0.085],
      0.0065,
      mugger ? "hand" : "skin",
      rigid(sideAt(s) + B.fore),
      open,
    );
  });

  // --- Waistband ---
  if (joggers)
    add(
      within(grow(pelvis, 0.006), ellipsoid([0, 1.032, 0], [0.5, 0.026, 0.5])),
      [-0.2, 0.99, -0.16],
      [0.2, 1.08, 0.16],
      0.0162,
      "fold",
    );

  // --- Shoes: an upper on a thick sole, in the foot's own space ---
  SIDES.forEach((s, i) => {
    const foot = r.feet[i]!;
    const high = joggers ? 0.135 : 0.09;
    const upper = melt(
      // The ankle opening and heel, then the long front running down to the toe.
      loft(
        [
          [-0.03, 0.05, 0.072, 0, -0.045],
          [0.03, 0.049, 0.07, 0, -0.045],
          [high, 0.05, 0.06, 0, -0.024],
        ],
        0.018,
      ),
      [taper([0, 0.045, -0.01], [s * 0.004, -0.002, 0.1], 0.047, 0.04), 0.04],
      [ellipsoid([s * 0.004, -0.012, 0.112], [0.061, 0.046, 0.078]), 0.03],
    );
    const print = (g: number): Field => {
      const heel = ellipsoid([0, -0.05, -0.06], [0.058 + g, 0.3, 0.07 + g]);
      const ball = ellipsoid([s * 0.006, -0.05, 0.095], [0.068 + g, 0.3, 0.105 + g]);
      return melt(heel, [ball, 0.07]);
    };
    const slab = (lo: number, hi: number, g: number) =>
      within(print(g), (_x, y) => Math.max(lo - y, y - hi), 0.01);
    const w = rigid(sideAt(s) + B.foot);
    const o = new THREE.Vector3().setFromMatrixPosition(foot.matrixWorld);
    const lo: P3 = [o.x - 0.1, o.y - 0.085, o.z - 0.16];
    const hi: P3 = [o.x + 0.1, o.y + high + 0.03, o.z + 0.23];
    const piece = (f: Field, part: Part, cell = 0.009, line = true) =>
      add(on(foot, f), lo, hi, cell, part, w, undefined, line);
    piece(
      within(upper, (_x, y) => -0.045 - y),
      "shoe",
    );
    piece(slab(-0.05, -0.02, 0), "midsole");
    piece(slab(-RIG.sole, -0.046, 0.0015), "sole", 0.009, false);
    // Laces over the tongue.
    for (let l = 0; l < 4; l++) {
      const z = 0.03 + l * 0.022;
      piece(
        within(
          grow(upper, 0.0045),
          (x, y, zz) => Math.max(Math.abs(zz - z) - 0.0055, Math.abs(x) - 0.03, 0.02 - y),
          0.003,
        ),
        joggers ? "midsole" : "accent",
        0.006,
        false,
      );
    }
    if (joggers) {
      // High-tops in white, black and red (original, no marks): toe rim, heel, collar and side.
      const panel = (region: Field, part: Part) =>
        piece(within(grow(upper, 0.0035), region, 0.004), part, 0.006);
      panel((_x, y, z) => Math.max(0.135 - z, y - 0.05), "trim");
      panel((_x, y, z) => Math.max(z + 0.055, y - 0.065), "accent");
      panel((_x, y) => 0.09 - y, "accent");
      panel(
        (x, y, z) =>
          Math.max(Math.abs(z - 0.02) - 0.045, Math.abs(y - 0.02) - 0.022, 0.03 - Math.abs(x)),
        "trim",
      );
    }
  });

  // --- Faces ---
  const ink = new Ink(face, HEAD, headSkin, chunks);
  const eye = EYES[build];
  if (mugger) {
    // Openings in the balaclava: skin round each eye and the mouth.
    for (const s of SIDES)
      ink.fill(
        Array.from({ length: 22 }, (_, i): [number, number] => {
          const a = (i / 22) * Math.PI * 2;
          const u = Math.cos(a);
          return [
            s * (eye.x + 0.001 + u * 0.044),
            eye.y + Math.min(Math.sin(a) * 0.033, 0.021) + 0.012 * u,
          ];
        }),
        "skin",
      );
    ink.fill(
      Array.from({ length: 20 }, (_, i): [number, number] => {
        const a = (i / 20) * Math.PI * 2;
        return [Math.cos(a) * 0.04, -0.084 + Math.sin(a) * 0.02];
      }),
      "skin",
    );
    ink.stroke(
      [
        [-0.026, -0.088],
        [0.004, -0.084],
        [0.027, -0.077],
      ],
      0.0065,
      "ink",
    );
  }
  for (const s of SIDES) drawEye(ink, eye, s);
  for (const s of SIDES) {
    if (cargo)
      ink.stroke(
        [
          [s * 0.024, 0.0385],
          [s * 0.05, 0.046],
          [s * 0.079, 0.034],
        ],
        0.0115,
        "hair",
        0.5,
      );
    else if (joggers)
      ink.stroke(
        [
          [s * 0.017, 0.024],
          [s * 0.05, 0.039],
          [s * 0.085, 0.032],
        ],
        0.017,
        "hair",
        0.35,
      );
    else
      ink.stroke(
        [
          [s * 0.012, 0.013],
          [s * 0.05, 0.027],
          [s * 0.09, 0.041],
        ],
        0.016,
        "ink",
        0.4,
      );
  }
  if (!mugger) {
    // Nostrils' shadow, then the mouth.
    ink.stroke(
      [
        [-0.013, -0.051],
        [0, -0.0535],
        [0.013, -0.051],
      ],
      0.004,
      "skinDark",
    );
  }
  if (cargo) {
    ink.stroke(
      [
        [-0.034, -0.073],
        [-0.012, -0.086],
        [0.014, -0.0865],
        [0.039, -0.069],
      ],
      0.0062,
      "ink",
      0.35,
    );
    ink.stroke(
      [
        [0.036, -0.0655],
        [0.0425, -0.0685],
        [0.045, -0.075],
      ],
      0.0035,
      "ink",
    );
    ink.stroke(
      [
        [-0.011, -0.1],
        [0.002, -0.102],
        [0.014, -0.1],
      ],
      0.0035,
      "skinDark",
    );
  } else if (joggers) {
    ink.fill(
      [
        [-0.03, -0.083],
        [-0.012, -0.077],
        [0, -0.079],
        [0.012, -0.077],
        [0.03, -0.083],
        [0.014, -0.0965],
        [0, -0.0985],
        [-0.014, -0.0965],
      ],
      "lip",
    );
    ink.stroke(
      [
        [-0.033, -0.086],
        [0, -0.0845],
        [0.033, -0.087],
      ],
      0.0045,
      "ink",
      0.3,
    );
    ink.stroke(
      [
        [-0.036, -0.078],
        [-0.016, -0.067],
        [0, -0.069],
        [0.016, -0.067],
        [0.036, -0.078],
      ],
      0.0075,
      "hair",
      0.3,
    );
  }

  // --- Hair ---
  if (joggers) {
    const skull = shift(headField(build), HEAD);
    // Tight curls on top of a short fade.
    const curls: Field = (x, y, z) =>
      skull(x, y, z) -
      0.0135 -
      0.0042 * Math.sin(x * 210) * Math.sin(y * 210 + 1) * Math.sin(z * 210);
    const line =
      (drop: number): Field =>
      (x, y, z) =>
        // The hairline: high at the brow, squared at the temples, down to the nape behind.
        HEAD +
        0.094 -
        drop -
        y +
        Math.min(0, z - 0.06) * 0.85 +
        Math.max(0, z - 0.1) * 0.3 +
        Math.abs(x) * 0.3;
    add(
      within(curls, line(0), 0.008),
      [-0.18, HEAD - 0.1, -0.2],
      [0.18, HEAD + 0.22, 0.19],
      0.0125,
      "hair",
      headSkin,
    );
    add(
      within(grow(skull, 0.0035), line(0.034), 0.004),
      [-0.17, HEAD - 0.16, -0.19],
      [0.17, HEAD + 0.18, 0.17],
      0.0105,
      "fade",
      headSkin,
      curls,
      false,
    );
    // A goatee on the chin.
    const chin = within(
      grow(face, 0.004),
      ellipsoid([0, HEAD - 0.137, 0.1], [0.026, 0.022, 0.05]),
      0.006,
    );
    add(
      chin,
      [-0.06, HEAD - 0.18, 0.02],
      [0.06, HEAD - 0.08, 0.16],
      0.0075,
      "hair",
      headSkin,
      undefined,
      false,
    );
  } else if (cargo) {
    const skull = shift(headField(build), HEAD);
    // Short hair down the back and round the ears, below the cap.
    const back: Field = (x, y, z) =>
      Math.max(
        z - 0.012 - Math.max(0, y - HEAD - 0.03) * 0.5,
        HEAD - 0.075 - y + Math.abs(x) * 0.25,
      );
    add(
      within(grow(skull, 0.011), back, 0.012),
      [-0.17, HEAD - 0.12, -0.19],
      [0.17, HEAD + 0.14, 0.06],
      0.0105,
      "hair",
      headSkin,
    );
  }

  // --- Chest lines: the drawing's athletic build ---
  if (joggers) {
    const lines = new Ink(torso, CHEST_Y, skin, chunks, 0.0028);
    for (const s of SIDES) {
      lines.stroke(
        [
          [s * 0.008, 0.345],
          [s * 0.07, 0.322],
          [s * 0.138, 0.35],
        ],
        0.0055,
        "skinDark",
      );
      lines.stroke(
        [
          [s * 0.072, 0.27],
          [s * 0.078, 0.17],
          [s * 0.066, 0.05],
        ],
        0.0042,
        "skinDark",
      );
      for (const y of [0.12, 0.19])
        lines.stroke(
          [
            [s * 0.006, y],
            [s * 0.032, y - 0.003],
            [s * 0.06, y + 0.004],
          ],
          0.0038,
          "skinDark",
        );
    }
    lines.stroke(
      [
        [0, 0.43],
        [0.001, 0.3],
        [0, 0.17],
        [0, 0.05],
      ],
      0.0045,
      "skinDark",
    );
  }
  if (joggers) chain(chunks, melt(torso, [neck, 0.03]));
  return { solid: bake(chunks), knit };
}

export async function sculptAll(): Promise<Figures> {
  await MeshoptSimplifier.ready;
  return Object.fromEntries(BUILDS.map((b) => [b, sculpt(b)])) as Figures;
}
