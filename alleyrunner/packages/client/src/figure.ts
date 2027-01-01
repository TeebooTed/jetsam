// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { J, RIG } from "./motion";
import { OUTLINE, TOON, toonWith } from "./toon";

/**
 * The people's bodies: one continuous surface each, bent by a skeleton. They're sculpted ahead of
 * time (figure-sculpt.ts → figures.bin) and shared; a person adds only colours and a pose. Joints
 * are where motion.ts expects them (RIG).
 */

export type Build = "cargo" | "joggers" | "mugger";
/** What a part of the body is made of; runner.ts picks the colours. */
export const PARTS = [
  "skin",
  "skinDark",
  "top",
  "topDark",
  "pants",
  "fold",
  "shoe",
  "trim",
  "accent",
  "midsole",
  "sole",
  "hair",
  "fade",
  "hand",
  "white",
  "iris",
  "ink",
  "lip",
  "gold",
] as const;
export type Part = (typeof PARTS)[number];
export type Palette = Record<Part, number>;

/** Shoulder joints, from the middle. */
export const SHOULDER: Record<Build, number> = { cargo: 0.188, joggers: 0.232, mugger: 0.212 };
/** Shoulder height above the chest joint, elbow below the shoulder, head above the chest joint. */
const SHOULDER_Y = 0.49;
export const ELBOW = 0.29;
const HEAD_Y = 0.79;
export const CHEST_Y = RIG.stand + 0.02;
/** The head's middle in the sculpting pose. */
export const HEAD = CHEST_Y + HEAD_Y;

export const SIDES = [-1, 1] as const;

// --- The skeleton ------------------------------------------------------------------------------

export interface Rig {
  body: THREE.Bone;
  hips: THREE.Bone;
  chest: THREE.Bone;
  head: THREE.Bone;
  legs: THREE.Bone[];
  shins: THREE.Bone[];
  feet: THREE.Bone[];
  arms: THREE.Bone[];
  forearms: THREE.Bone[];
  /** Turned half as far as the joint they sit on, so knees, elbows, hips and shoulders keep their shape. */
  half: { bone: THREE.Bone; of: THREE.Bone }[];
  /** In the order the skin refers to them. */
  bones: THREE.Bone[];
}

export function makeRig(build: Build): Rig {
  const bone = (parent: THREE.Object3D | null, x: number, y: number, z: number) => {
    const b = new THREE.Bone();
    b.position.set(x, y, z);
    parent?.add(b);
    return b;
  };
  const body = bone(null, 0, 0, 0);
  const hips = bone(body, 0, RIG.stand, 0);
  const chest = bone(body, 0, CHEST_Y, 0);
  const head = bone(chest, 0, HEAD_Y, 0);
  const r: Rig = {
    body,
    hips,
    chest,
    head,
    legs: [],
    shins: [],
    feet: [],
    arms: [],
    forearms: [],
    half: [],
    bones: [hips, chest, head],
  };
  for (const s of SIDES) {
    const leg = bone(hips, s * RIG.hipX, 0, 0);
    leg.rotation.order = "ZXY";
    const shin = bone(leg, 0, -RIG.thigh, 0);
    const foot = bone(shin, 0, -RIG.shin, RIG.ankleZ);
    const arm = bone(chest, s * SHOULDER[build], SHOULDER_Y, 0);
    arm.rotation.order = "ZXY";
    const fore = bone(arm, 0, -ELBOW, 0);
    const halves = [
      [leg, hips],
      [shin, leg],
      [arm, chest],
      [fore, arm],
    ].map(([of, parent]) => {
      const b = bone(parent!, of!.position.x, of!.position.y, of!.position.z);
      r.half.push({ bone: b, of: of! });
      return b;
    });
    r.legs.push(leg);
    r.shins.push(shin);
    r.feet.push(foot);
    r.arms.push(arm);
    r.forearms.push(fore);
    r.bones.push(leg, shin, foot, arm, fore, ...halves);
  }
  return r;
}
/** Where a side's bones start in `bones`, and each one's place from there. */
export const sideAt = (s: number) => (s < 0 ? 3 : 12);
export const B = {
  leg: 0,
  shin: 1,
  foot: 2,
  arm: 3,
  fore: 4,
  hipHalf: 5,
  kneeHalf: 6,
  armHalf: 7,
  elbowHalf: 8,
};

/** The pose bodies are sculpted in: arms and legs a little apart, so they don't melt together. */
export function bindPose(r: Rig): void {
  SIDES.forEach((s, i) => {
    r.legs[i]!.rotation.z = s * 0.09;
    r.arms[i]!.rotation.z = s * 0.55;
    r.feet[i]!.rotation.z = -s * 0.09;
  });
  settle(r);
  r.body.updateMatrixWorld(true);
}
const STILL = new THREE.Quaternion();
function settle(r: Rig): void {
  for (const { bone, of } of r.half) bone.quaternion.slerpQuaternions(STILL, of.quaternion, 0.5);
}

/** Put the skeleton into a pose from motion.ts. */
export function applyPose(r: Rig, p: Float64Array): void {
  r.body.position.y = p[J.rootY]!;
  r.body.rotation.set(p[J.bodyPitch]!, p[J.bodyYaw]!, p[J.bodyRoll]!, "ZXY");
  r.hips.position.y = p[J.hipY]!;
  r.hips.rotation.set(0, p[J.hipYaw]!, p[J.hipRoll]!);
  r.chest.position.y = p[J.hipY]! + 0.02;
  r.chest.rotation.set(p[J.chestPitch]!, p[J.chestYaw]!, p[J.chestRoll]!);
  r.head.rotation.set(p[J.headPitch]!, p[J.headYaw]!, p[J.headRoll]!);
  for (const s of [0, 1]) {
    const l = J.leg + s * 4;
    r.legs[s]!.rotation.set(p[l]!, 0, p[l + 1]!, "ZXY");
    r.shins[s]!.rotation.x = p[l + 2]!;
    // The sole stays level when the leg steps out sideways.
    r.feet[s]!.rotation.set(p[l + 3]!, 0, -p[l + 1]!, "ZXY");
    const a = J.arm + s * 3;
    r.arms[s]!.rotation.set(p[a]!, 0, (s ? 1 : -1) * p[a + 1]!, "ZXY");
    r.forearms[s]!.rotation.x = p[a + 2]!;
  }
  settle(r);
}

// --- The sculptures, ready made -------------------------------------------------------------------

/** A sculpted surface with its skin weights. */
export interface Template {
  position: Float32Array;
  normal: Float32Array;
  /** Four bones a point, and how much each moves it (out of 255). */
  skinIndex: Uint8Array;
  skinWeight: Uint8Array;
  /** Which part each point belongs to (an index into PARTS). */
  part: Uint8Array;
  /** For knitted ribs. */
  uv: Float32Array | null;
  index: Uint32Array;
  /** Triangles with an outline come first: this many indices. */
  lined: number;
}
export interface Sculpture {
  solid: Template;
  /** The ribbed tank top: it has its own texture. */
  knit: Template | null;
}
export type Figures = Record<Build, Sculpture>;
export const BUILDS: readonly Build[] = ["cargo", "joggers", "mugger"];

/** Positions are kept as whole numbers of this size, m (finer than anyone can see). */
const STEP = 1 / 16000;

/** All the sculptures in one file: a JSON header's length, the header, then the numbers. */
export function packFigures(f: Figures): Uint8Array {
  const blocks: Uint8Array[] = [];
  const bytes = (a: ArrayBufferView) =>
    blocks.push(new Uint8Array(a.buffer, a.byteOffset, a.byteLength));
  const header = BUILDS.map((b) =>
    [f[b].solid, f[b].knit].map((t) => {
      if (!t) return null;
      // Whole 16-bit blocks first, so each starts at an even place.
      bytes(Int16Array.from(t.position, (v) => Math.round(v / STEP)));
      bytes(Uint16Array.from(t.index));
      const small = [
        Int8Array.from(t.normal, (v) => Math.round(v * 127)),
        t.skinIndex,
        t.skinWeight,
        t.part,
      ];
      small.forEach(bytes);
      if (small.reduce((s, a) => s + a.length, 0) % 2) blocks.push(new Uint8Array(1));
      return { points: t.part.length, indices: t.index.length, lined: t.lined, uv: !!t.uv };
    }),
  );
  let json = JSON.stringify(header);
  while (json.length % 4) json += " ";
  const head = new TextEncoder().encode(json);
  const out = new Uint8Array(4 + head.length + blocks.reduce((s, b) => s + b.length, 0));
  new DataView(out.buffer).setUint32(0, head.length, true);
  out.set(head, 4);
  let at = 4 + head.length;
  for (const b of blocks) {
    out.set(b, at);
    at += b.length;
  }
  return out;
}

/** A surface as the graphics card keeps it, shared by everyone who wears it. */
class Shared {
  private attributes: Record<string, THREE.BufferAttribute>;
  private index: THREE.BufferAttribute;
  constructor(
    a: {
      position: Float32Array;
      normal: Int8Array;
      skinIndex: Uint8Array;
      skinWeight: Uint8Array;
      index: Uint16Array;
    },
    readonly part: Uint8Array,
    readonly lined: number,
    ribbed: boolean,
  ) {
    const normal = new THREE.BufferAttribute(a.normal, 3, true);
    this.attributes = {
      position: new THREE.BufferAttribute(a.position, 3),
      normal,
      lineNormal: normal,
      skinIndex: new THREE.BufferAttribute(a.skinIndex, 4),
      skinWeight: new THREE.BufferAttribute(a.skinWeight, 4, true),
    };
    if (ribbed) {
      // Round the body and up it.
      const uv = new Float32Array(part.length * 2);
      for (let i = 0; i < part.length; i++) {
        const [x, y, z] = a.position.subarray(i * 3, i * 3 + 3) as unknown as [
          number,
          number,
          number,
        ];
        uv.set([Math.atan2(x, z) / (Math.PI * 2) + 0.5, y], i * 2);
      }
      this.attributes.uv = new THREE.BufferAttribute(uv, 2);
    }
    this.index = new THREE.BufferAttribute(a.index, 1);
  }
  geometry(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    for (const [k, v] of Object.entries(this.attributes)) g.setAttribute(k, v);
    return g.setIndex(this.index);
  }
}
let figures: Record<Build, { solid: Shared; knit: Shared | null }>;

export function unpackFigures(file: ArrayBuffer): void {
  const n = new DataView(file).getUint32(0, true);
  const header = JSON.parse(new TextDecoder().decode(new Uint8Array(file, 4, n))) as ({
    points: number;
    indices: number;
    lined: number;
    uv: boolean;
  } | null)[][];
  let at = 4 + n;
  const read = (h: (typeof header)[number][number]): Shared | null => {
    if (!h) return null;
    const take = <T>(
      make: new (b: ArrayBuffer, at: number, n: number) => T,
      count: number,
      size: number,
    ) => {
      const a = new make(file, at, count);
      at += count * size;
      return a;
    };
    const position = Float32Array.from(take(Int16Array, h.points * 3, 2), (v) => v * STEP);
    const index = take(Uint16Array, h.indices, 2);
    const normal = take(Int8Array, h.points * 3, 1);
    const skinIndex = take(Uint8Array, h.points * 4, 1);
    const skinWeight = take(Uint8Array, h.points * 4, 1);
    const part = take(Uint8Array, h.points, 1);
    at += at % 2;
    return new Shared({ position, normal, skinIndex, skinWeight, index }, part, h.lined, h.uv);
  };
  figures = Object.fromEntries(
    BUILDS.map((b, i) => [b, { solid: read(header[i]![0]!)!, knit: read(header[i]![1]!) }]),
  ) as typeof figures;
}

/** Get everyone's bodies ready. Call once, before building anyone. */
export async function loadFigures(): Promise<void> {
  const res = await fetch(new URL("./figures.bin", import.meta.url));
  if (!res.ok) throw new Error(`The characters couldn't be loaded (${res.status})`);
  unpackFigures(await res.arrayBuffer());
}

/** A person: the skeleton to pose, with the body on it. */
export function makeFigure(
  build: Build,
  colors: Palette,
  ribs: THREE.Texture,
): { root: THREE.Group; rig: Rig } {
  const { solid, knit } = figures[build];
  const root = new THREE.Group();
  const rig = makeRig(build);
  bindPose(rig);
  const skeleton = new THREE.Skeleton(rig.bones);
  root.add(rig.body);
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material) => {
    const s = new THREE.SkinnedMesh(g, m);
    s.bind(skeleton, new THREE.Matrix4());
    // Roomy enough for every pose, so it's never left out at the edge of the picture.
    s.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 1.6);
    root.add(s);
  };
  const body = solid.geometry();
  const rgb = PARTS.map((p) => new THREE.Color(colors[p]).toArray());
  const color = new Float32Array(solid.part.length * 3);
  solid.part.forEach((p, i) => color.set(rgb[p]!, i * 3));
  body.setAttribute("color", new THREE.BufferAttribute(color, 3));
  mesh(body, TOON);
  const edge = solid.geometry();
  edge.setDrawRange(0, solid.lined);
  mesh(edge, OUTLINE);
  if (knit) {
    const g = knit.geometry();
    mesh(g, toonWith(ribs, colors.top));
    mesh(g, OUTLINE);
  }
  return { root, rig };
}
