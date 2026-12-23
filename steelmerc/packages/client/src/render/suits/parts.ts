// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type * as THREE from "three";
import type { ZoneId } from "@steelmerc/shared";
import type { SuitBuilder, Tone } from "./builder";

type V3 = [number, number, number];
type Side = -1 | 1;

export interface SuitRig {
  /** Authored models: knee plates that follow half the knee's bend [left, right]. */
  kneecaps?: [THREE.Object3D, THREE.Object3D];
  /** Authored models: shoulder plates (children of the arms) that follow part of the arm's pitch. */
  pauldrons?: [THREE.Object3D, THREE.Object3D];
  hips: [THREE.Group, THREE.Group];
  knees: [THREE.Group, THREE.Group];
  ankles: [THREE.Group, THREE.Group];
  arms: { left_arm: THREE.Group; right_arm: THREE.Group };
  /** Rotary barrel clusters that spin when their mech fires. */
  spinners: THREE.Group[];
  /** Standing pose: hip and knee bend and forward torso lean, rad (crouched suits like the Gull). */
  rest?: { hip: number; knee: number; lean: number };
}

export interface LegSpec {
  hipX: number;
  hipY: number;
  /** Limb thickness multiplier (1 = Corsair). */
  k: number;
  /** Fraction of hip-to-ankle length taken by the thigh. */
  thighShare?: number;
  armorTone?: Tone;
  guardTone?: Tone;
  stripe?: boolean;
  /** Heavier suits get side skirt armor on the thighs. */
  skirts?: boolean;
  /** Round glowing discs on the knee and ankle sides (concept sheet). */
  discs?: boolean;
  /** Clawed feet instead of boots (Gull). */
  claws?: boolean;
}

const FOOT_H = 0.43; // ankle pivot height above the sole

/** Two articulated legs: hip → thigh → knee → shin → ankle → foot. */
export function legs(
  b: SuitBuilder,
  root: THREE.Group,
  s: LegSpec,
): Pick<SuitRig, "hips" | "knees" | "ankles"> {
  const k = s.k;
  const total = s.hipY - FOOT_H;
  const L1 = total * (s.thighShare ?? 0.515);
  const L2 = total - L1;
  const armor = s.armorTone ?? "primary";
  const guard = s.guardTone ?? "secondary";
  const hips: THREE.Group[] = [];
  const knees: THREE.Group[] = [];
  const ankles: THREE.Group[] = [];

  // Pelvis block and hip skirts.
  b.plate(root, "center_torso", "dark", [s.hipX * 1.7, 0.85 * k, 1.35 * k], [0, s.hipY + 0.05, 0]);
  b.plate(
    root,
    "center_torso",
    armor,
    [s.hipX * 1.1, 0.7 * k, 0.35 * k],
    [0, s.hipY - 0.1, -0.72 * k],
    { rot: [-0.25, 0, 0], taper: [1.2, 1] },
  );
  b.plate(root, "center_torso", "metal", [s.hipX * 1.3, 0.5 * k, 0.4 * k], [0, s.hipY, 0.7 * k], {
    rot: [0.3, 0, 0],
  });

  for (const side of [-1, 1] as Side[]) {
    const zone: ZoneId = side < 0 ? "left_leg" : "right_leg";
    const tag = side < 0 ? "L" : "R";
    const hip = b.group(root, [side * s.hipX, s.hipY, 0]);
    hip.name = `hip_${tag}`;
    b.cyl(hip, zone, "metal", 0.42 * k, 0.75 * k, [0, 0, 0], "x", { seg: 18 });
    b.cyl(hip, zone, "glow", 0.15 * k, 0.04, [side * 0.39 * k, 0, 0], "x");
    b.cyl(hip, zone, "dark", 0.3 * k, 0.05, [side * 0.38 * k, 0, 0], "x");
    // Thigh: frame, main armor, front plate, side stripe.
    b.plate(hip, zone, "metal", [0.55 * k, L1, 0.6 * k], [0, -L1 / 2, 0.15 * k]);
    b.plate(hip, zone, armor, [0.95 * k, L1 * 0.82, 1.1 * k], [0, -L1 * 0.47, 0], {
      taper: [1.12, 1.06],
    });
    b.plate(hip, zone, guard, [0.85 * k, L1 * 0.62, 0.3 * k], [0, -L1 * 0.45, -0.6 * k], {
      rot: [0.07, 0, 0],
      taper: [1.05, 1],
    });
    if (s.stripe !== false)
      b.plate(hip, zone, "accent", [0.1, L1 * 0.45, 0.7 * k], [side * 0.49 * k, -L1 * 0.45, 0]);
    if (s.skirts)
      b.plate(hip, zone, guard, [0.25 * k, L1 * 0.55, 1.2 * k], [side * 0.62 * k, -L1 * 0.3, 0], {
        rot: [0, 0, side * 0.12],
      });
    b.piston(
      hip,
      zone,
      [-side * 0.15 * k, -0.4, 0.55 * k],
      [-side * 0.15 * k, -L1 + 0.3, 0.45 * k],
      0.1 * k,
    );

    const knee = b.group(hip, [0, -L1, 0]);
    knee.name = `knee_${tag}`;
    b.cyl(knee, zone, "metal", 0.36 * k, 0.82 * k, [0, 0, 0], "x", { seg: 18 });
    if (s.discs) jointDiscs(b, knee, zone, [0, 0, 0], 0.42 * k, 0.48 * k);
    b.plate(knee, zone, guard, [0.85 * k, 0.85 * k, 0.5 * k], [0, 0.05, -0.55 * k], {
      rot: [-0.25, 0, 0],
      taper: [0.88, 1],
    });
    b.cyl(knee, zone, "glow", 0.08 * k, 0.04, [0, 0.12, -0.82 * k], "z");
    // Shin: armor, front guard, calf piston.
    b.plate(knee, zone, armor, [0.9 * k, L2 * 0.84, 1.05 * k], [0, -L2 * 0.5, 0.1 * k], {
      taper: [1.14, 1.12],
    });
    b.plate(knee, zone, guard, [0.8 * k, L2 * 0.68, 0.28 * k], [0, -L2 * 0.45, -0.5 * k], {
      taper: [1.1, 1],
      shear: -0.05,
    });
    b.plate(knee, zone, "dark", [0.98 * k, 0.12, 1.1 * k], [0, -L2 * 0.2, 0.1 * k]);
    b.piston(knee, zone, [0, -0.35, 0.55 * k], [0, -L2 + 0.45, 0.45 * k], 0.11 * k);

    const ankle = b.group(knee, [0, -L2, 0]);
    ankle.name = `ankle_${tag}`;
    b.sphere(ankle, zone, "metal", 0.32 * k, [0, 0, 0]);
    if (s.discs) jointDiscs(b, ankle, zone, [0, 0, 0], 0.3 * k, 0.4 * k);
    if (s.claws) {
      clawFoot(b, ankle, zone, k);
    } else {
      b.plate(ankle, zone, "dark", [1.15 * k, 0.42, 1.8 * k], [0, -0.22, -0.25 * k]);
      b.plate(ankle, zone, armor, [1.05 * k, 0.32, 0.75 * k], [0, -0.26, -1.2 * k], {
        taper: [0.88, 0.85],
      });
      b.plate(ankle, zone, "dark", [0.55 * k, 0.3, 0.55 * k], [0, -0.27, 0.75 * k]);
      b.plate(ankle, zone, guard, [0.95 * k, 0.32, 0.8 * k], [0, 0.02, -0.4 * k], {
        rot: [-0.3, 0, 0],
      });
      for (const t of [-1, 1])
        b.plate(ankle, zone, "metal", [0.18 * k, 0.14, 0.4 * k], [t * 0.32 * k, -0.38, -1.62 * k]);
    }

    hips.push(hip);
    knees.push(knee);
    ankles.push(ankle);
  }
  return {
    hips: hips as [THREE.Group, THREE.Group],
    knees: knees as [THREE.Group, THREE.Group],
    ankles: ankles as [THREE.Group, THREE.Group],
  };
}

export interface HeadSpec {
  c: V3;
  r: number;
  shell?: Tone;
  trim?: Tone;
  /** Visor half-width in radians. */
  visor?: number;
  antenna?: boolean;
  crest?: Tone | null;
}

/** Domed helmet with a wraparound visor slit, brow, cheeks and chin guard. */
export function domeHead(b: SuitBuilder, parent: THREE.Object3D, s: HeadSpec): void {
  const [x, y, z] = s.c;
  const r = s.r;
  const shell = s.shell ?? "secondary";
  const trim = s.trim ?? "primary";
  const half = s.visor ?? 0.85;
  b.sphere(parent, "head", shell, r, [x, y, z], [1, 0.84, 1.08]);
  b.sphere(parent, "head", "dark", r * 0.86, [x, y - 0.05 * r, z - 0.12 * r], [1, 0.8, 1.05]);
  b.cyl(parent, "head", "glow", r * 1.1, r * 0.24, [x, y + 0.02 * r, z], "y", {
    open: true,
    theta: [Math.PI - half, half * 2],
    seg: 24,
  });
  b.plate(parent, "head", trim, [1.35 * r, 0.22 * r, 0.55 * r], [x, y + 0.3 * r, z - 0.82 * r], {
    rot: [0.35, 0, 0],
  });
  for (const t of [-1, 1])
    b.plate(
      parent,
      "head",
      trim,
      [0.26 * r, 0.62 * r, 0.95 * r],
      [x + t * 0.88 * r, y - 0.12 * r, z - 0.15 * r],
      { rot: [0, t * 0.15, 0] },
    );
  b.plate(parent, "head", "dark", [0.9 * r, 0.32 * r, 0.6 * r], [x, y - 0.66 * r, z - 0.55 * r], {
    rot: [-0.3, 0, 0],
  });
  if (s.crest !== null)
    b.plate(
      parent,
      "head",
      s.crest ?? trim,
      [0.22 * r, 0.22 * r, 1.5 * r],
      [x, y + 0.8 * r, z + 0.05 * r],
    );
  if (s.antenna !== false) {
    b.cyl(parent, "head", "metal", 0.03, 1.3 * r, [x + 0.6 * r, y + 0.95 * r, z + 0.35 * r], "y", {
      seg: 6,
    });
    b.sphere(parent, "head", "dark", 0.07, [x + 0.6 * r, y + 0.3 * r, z + 0.35 * r]);
  }
}

export interface ArmSpec {
  side: Side;
  pivot: V3;
  k: number;
  pauldron?: Tone;
  /** Pauldron size multiplier (big round shoulders on heavies). */
  shoulder?: number;
  /** Bevel of the pauldron (0.14 sharp … 0.45 rounded). */
  round?: number;
  trim?: Tone;
}

/** Shoulder, pauldron, upper arm and elbow. Returns the arm pivot (pitches with the torso). */
export function armShell(b: SuitBuilder, parent: THREE.Object3D, s: ArmSpec): THREE.Group {
  const zone: ZoneId = s.side < 0 ? "left_arm" : "right_arm";
  const k = s.k;
  const sh = s.shoulder ?? 1;
  const side = s.side;
  const p = b.group(parent, s.pivot);
  p.name = side < 0 ? "arm_L" : "arm_R";
  b.sphere(p, zone, "metal", 0.46 * k, [-side * 0.45 * k, -0.1, 0]);
  b.plate(
    p,
    zone,
    s.pauldron ?? "primary",
    [1.45 * k * sh, 1.0 * k * sh, 1.9 * k * sh],
    [side * 0.1 * k, 0.3 * k, 0],
    {
      rot: [0, 0, -side * 0.18],
      taper: [0.85, 0.9],
      bevel: s.round ?? 0.16,
    },
  );
  b.plate(
    p,
    zone,
    s.trim ?? "accent",
    [1.3 * k * sh, 0.16, 1.78 * k * sh],
    [side * 0.1 * k, (0.3 - 0.48 * sh) * k, 0],
    { rot: [0, 0, -side * 0.18] },
  );
  b.plate(p, zone, "secondary", [0.72 * k, 1.35 * k, 0.82 * k], [0, -1.0 * k, 0], {
    taper: [1.1, 1.1],
  });
  b.piston(
    p,
    zone,
    [side * 0.3 * k, -0.6 * k, -0.35 * k],
    [side * 0.3 * k, -1.6 * k, -0.35 * k],
    0.07 * k,
  );
  b.cyl(p, zone, "metal", 0.34 * k, 0.78 * k, [0, -1.72 * k, 0], "x", { seg: 16 });
  b.cyl(p, zone, "glow", 0.1 * k, 0.04, [side * 0.4 * k, -1.72 * k, 0], "x");
  return p;
}

type Mount = { zone: ZoneId; k: number; y: number; side: Side };

/** Pulse laser forearm: armored housing, cooling fins, ringed emitter and lens. */
export function laserForearm(b: SuitBuilder, p: THREE.Object3D, m: Mount, length = 1): void {
  const { zone, k, y, side } = m;
  b.plate(p, zone, "primary", [1.0 * k, 0.95 * k, 2.2 * k * length], [0, y, -0.5 * k], {
    taper: [0.95, 1],
  });
  b.plate(p, zone, "secondary", [0.8 * k, 0.15, 1.6 * k * length], [0, y + 0.52 * k, -0.6 * k]);
  for (let i = 0; i < 3; i++)
    b.plate(
      p,
      zone,
      "dark",
      [0.12, 0.6 * k, 0.18 * k],
      [side * 0.55 * k, y, -0.1 * k - i * 0.3 * k],
    );
  const bz = -1.6 * k - 0.4 * k * length;
  b.cyl(p, zone, "dark", 0.2 * k, 1.0 * k * length, [0, y - 0.1 * k, bz], "z");
  for (let i = 0; i < 3; i++)
    b.cyl(
      p,
      zone,
      "metal",
      0.26 * k,
      0.07,
      [0, y - 0.1 * k, bz - 0.2 * k * length + i * 0.22 * k],
      "z",
    );
  b.cyl(p, zone, "lens", 0.13 * k, 0.06, [0, y - 0.1 * k, bz - 0.52 * k * length], "z");
  b.plate(
    p,
    zone,
    "glow",
    [0.06, 0.05, 1.1 * k * length],
    [side * -0.3 * k, y + 0.49 * k, -0.6 * k],
  );
  b.plate(p, zone, "dark", [0.7 * k, 0.6 * k, 0.7 * k], [0, y - 0.65 * k, 0.15 * k]);
}

/** Beam cannon arm: long barrel with glowing capacitor coils. */
export function beamForearm(b: SuitBuilder, p: THREE.Object3D, m: Mount): void {
  const { zone, k, y, side } = m;
  b.plate(p, zone, "primary", [1.25 * k, 1.2 * k, 2.4 * k], [0, y, -0.4 * k], { taper: [0.9, 1] });
  b.plate(p, zone, "accent", [0.12, 0.9 * k, 1.8 * k], [side * 0.63 * k, y, -0.4 * k]);
  b.cyl(p, zone, "dark", 0.42 * k, 0.9 * k, [0, y, 0.95 * k], "z");
  b.cyl(p, zone, "metal", 0.26 * k, 2.6 * k, [0, y - 0.05 * k, -2.6 * k], "z");
  for (let i = 0; i < 4; i++) {
    b.cyl(p, zone, "dark", 0.38 * k, 0.12, [0, y - 0.05 * k, -1.8 * k - i * 0.32 * k], "z");
    b.cyl(p, zone, "glow", 0.3 * k, 0.04, [0, y - 0.05 * k, -1.94 * k - i * 0.32 * k], "z", {
      open: true,
    });
  }
  b.cyl(p, zone, "dark", 0.36 * k, 0.45 * k, [0, y - 0.05 * k, -3.9 * k], "z", { rTop: 0.3 * k });
  b.cyl(p, zone, "lens", 0.13 * k, 0.05, [0, y - 0.05 * k, -4.13 * k], "z");
}

/** Rotary autocannon arm: six barrels in a spinning cluster. Returns the spinner. */
export function rotaryForearm(b: SuitBuilder, p: THREE.Object3D, m: Mount): THREE.Group {
  const { zone, k, y } = m;
  b.plate(p, zone, "primary", [1.15 * k, 1.1 * k, 1.7 * k], [0, y, -0.3 * k]);
  b.cyl(p, zone, "dark", 0.55 * k, 0.6 * k, [0, y, 0.75 * k], "x");
  b.cyl(p, zone, "dark", 0.42 * k, 0.35 * k, [0, y - 0.05 * k, -1.3 * k], "z");
  const spin = b.group(p, [0, y - 0.05 * k, -2.4 * k]);
  spin.name = "spin";
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    b.cyl(
      spin,
      zone,
      "metal",
      0.085 * k,
      2.0 * k,
      [Math.cos(a) * 0.24 * k, Math.sin(a) * 0.24 * k, 0],
      "z",
      { seg: 8 },
    );
  }
  b.cyl(spin, zone, "dark", 0.38 * k, 0.14, [0, 0, -0.55 * k], "z");
  b.cyl(spin, zone, "dark", 0.38 * k, 0.14, [0, 0, 0.6 * k], "z");
  b.cyl(spin, zone, "metal", 0.1 * k, 2.1 * k, [0, 0, 0], "z", { seg: 8 });
  return spin;
}

/** Autocannon (arm or torso): barrel, slotted muzzle brake and an ammo drum. */
export function autocannon(
  b: SuitBuilder,
  p: THREE.Object3D,
  zone: ZoneId,
  c: V3,
  k: number,
  drum = true,
): void {
  const [x, y, z] = c;
  b.plate(p, zone, "dark", [0.75 * k, 0.72 * k, 1.35 * k], [x, y, z]);
  b.plate(p, zone, "secondary", [0.6 * k, 0.12, 1.0 * k], [x, y + 0.42 * k, z]);
  b.cyl(p, zone, "metal", 0.15 * k, 1.6 * k, [x, y, z - 1.4 * k], "z");
  b.cyl(p, zone, "dark", 0.22 * k, 0.4 * k, [x, y, z - 2.25 * k], "z", { seg: 8 });
  b.cyl(p, zone, "metal", 0.2 * k, 0.12, [x, y, z - 1.0 * k], "z");
  if (drum)
    b.cyl(p, zone, "metal", 0.36 * k, 0.5 * k, [x, y - 0.1 * k, z + 0.75 * k], "x", { seg: 18 });
}

/** Scattergun: short, wide, flared barrel. */
export function scattergun(
  b: SuitBuilder,
  p: THREE.Object3D,
  zone: ZoneId,
  c: V3,
  k: number,
): void {
  const [x, y, z] = c;
  b.plate(p, zone, "dark", [0.9 * k, 0.75 * k, 0.9 * k], [x, y, z]);
  b.cyl(p, zone, "metal", 0.26 * k, 0.9 * k, [x, y, z - 0.85 * k], "z");
  b.cyl(p, zone, "dark", 0.3 * k, 0.4 * k, [x, y, z - 1.45 * k], "z", { rTop: 0.42 * k, seg: 12 });
}

/** Missile pod: armored box, dark face with tube grid, accent stripe, hinge. */
export function missilePod(
  b: SuitBuilder,
  p: THREE.Object3D,
  zone: ZoneId,
  c: V3,
  rows: number,
  cols: number,
  pitch: number,
  shell: Tone = "secondary",
): void {
  const [x, y, z] = c;
  const w = cols * pitch + 0.35;
  const h = rows * pitch + 0.3;
  const d = 1.75;
  b.plate(p, zone, shell, [w, h, d], [x, y, z], { bevel: 0.1 });
  b.plate(p, zone, "dark", [w - 0.15, h - 0.15, 0.12], [x, y, z - d / 2 - 0.02], { bevel: 0.3 });
  b.tubes(p, zone, rows, cols, [x, y, z - d / 2 - 0.08], pitch, pitch * 0.36);
  b.plate(p, zone, "accent", [w + 0.04, 0.12, d * 0.6], [x, y + h / 2 + 0.01, z + 0.1]);
  b.cyl(p, zone, "metal", 0.12, w * 0.8, [x, y - h / 2, z + d / 2 - 0.2], "x");
}

/** A clenched armored fist (hanging arm). Fingers curl forward; thumb on the inner side. */
export function fist(
  b: SuitBuilder,
  p: THREE.Object3D,
  zone: ZoneId,
  c: V3,
  k: number,
  side: Side,
): void {
  const [x, y, z] = c;
  b.plate(p, zone, "dark", [0.72 * k, 0.66 * k, 0.78 * k], [x, y, z]);
  b.plate(p, zone, "primary", [0.8 * k, 0.32 * k, 0.86 * k], [x, y + 0.42 * k, z], { bevel: 0.3 });
  for (let i = 0; i < 4; i++) {
    const fx = x - 0.27 * k + i * 0.18 * k;
    b.plate(p, zone, "metal", [0.16 * k, 0.32 * k, 0.24 * k], [fx, y - 0.42 * k, z - 0.3 * k], {
      rot: [0.6, 0, 0],
      bevel: 0.35,
    });
    b.plate(p, zone, "dark", [0.15 * k, 0.22 * k, 0.2 * k], [fx, y - 0.56 * k, z - 0.12 * k], {
      rot: [1.5, 0, 0],
      bevel: 0.35,
    });
  }
  b.plate(
    p,
    zone,
    "metal",
    [0.2 * k, 0.4 * k, 0.22 * k],
    [x - side * 0.42 * k, y - 0.18 * k, z - 0.2 * k],
    { rot: [0.3, 0, -side * 0.45], bevel: 0.35 },
  );
}

/** A hanging forearm ending in a fist, with a compact emitter riding on its outer side. Returns the emitter tip. */
export function fistForearm(
  b: SuitBuilder,
  p: THREE.Object3D,
  zone: ZoneId,
  y: number,
  k: number,
  side: Side,
): V3 {
  b.plate(p, zone, "primary", [0.95 * k, 1.5 * k, 1.0 * k], [0, y - 0.25 * k, 0.05 * k], {
    taper: [1.12, 1.08],
    bevel: 0.22,
  });
  b.plate(p, zone, "secondary", [0.8 * k, 0.9 * k, 0.2 * k], [0, y - 0.2 * k, -0.52 * k], {
    bevel: 0.3,
  });
  b.cyl(p, zone, "dark", 0.34 * k, 0.5 * k, [0, y - 1.1 * k, 0.05 * k], "y", { seg: 10 });
  fist(b, p, zone, [0, y - 1.62 * k, 0.05 * k], k, side);
  // Compact laser on the outer side, pointing forward.
  const ex = side * 0.6 * k;
  b.plate(p, zone, "dark", [0.3 * k, 0.34 * k, 1.1 * k], [ex, y - 0.1 * k, -0.3 * k], {
    bevel: 0.3,
  });
  b.cyl(p, zone, "metal", 0.11 * k, 0.5 * k, [ex, y - 0.1 * k, -1.0 * k], "z", { seg: 10 });
  b.cyl(p, zone, "lens", 0.08 * k, 0.05, [ex, y - 0.1 * k, -1.27 * k], "z");
  return [ex, y - 0.1 * k, -1.3 * k];
}

/** A long, boxy rifle held forward under the forearm (Corsair's and Gull's big guns). Returns the muzzle. */
export function rifleForearm(
  b: SuitBuilder,
  p: THREE.Object3D,
  zone: ZoneId,
  y: number,
  k: number,
  side: Side,
  length = 1,
): V3 {
  const L = 3.2 * k * length;
  b.plate(p, zone, "primary", [0.95 * k, 0.95 * k, 1.5 * k], [0, y + 0.1 * k, 0.05 * k], {
    bevel: 0.22,
  });
  b.plate(p, zone, "dark", [0.8 * k, 0.9 * k, L], [0, y - 0.45 * k, -L / 2 + 0.5 * k], {
    bevel: 0.16,
  });
  b.plate(
    p,
    zone,
    "secondary",
    [0.62 * k, 0.22 * k, L * 0.75],
    [0, y + 0.06 * k, -L * 0.4 + 0.5 * k],
    { bevel: 0.3 },
  );
  b.plate(p, zone, "accent", [0.06, 0.18 * k, L * 0.5], [side * 0.41 * k, y - 0.35 * k, -L * 0.35]);
  b.plate(p, zone, "dark", [0.32 * k, 0.32 * k, 0.7 * k], [0, y + 0.32 * k, -0.4 * k], {
    bevel: 0.3,
  }); // optic
  b.cyl(p, zone, "lens", 0.1 * k, 0.04, [0, y + 0.32 * k, -0.76 * k], "z");
  b.plate(p, zone, "dark", [0.3 * k, 0.75 * k, 0.4 * k], [0, y - 1.05 * k, -0.2 * k], {
    rot: [0.25, 0, 0],
    bevel: 0.3,
  }); // grip
  const bz = -L + 0.5 * k;
  b.cyl(p, zone, "metal", 0.17 * k, 1.0 * k, [0, y - 0.45 * k, bz - 0.45 * k], "z", { seg: 12 });
  b.cyl(p, zone, "dark", 0.25 * k, 0.4 * k, [0, y - 0.45 * k, bz - 0.95 * k], "z", { seg: 8 });
  b.cyl(p, zone, "lens", 0.12 * k, 0.04, [0, y - 0.45 * k, bz - 1.17 * k], "z");
  return [0, y - 0.45 * k, bz - 1.2 * k];
}

/** A huge cannon on the arm (Kraken), with glowing capacitor bands. Returns the muzzle. */
export function cannonForearm(
  b: SuitBuilder,
  p: THREE.Object3D,
  zone: ZoneId,
  y: number,
  k: number,
  side: Side,
): V3 {
  b.plate(p, zone, "primary", [1.3 * k, 1.35 * k, 2.6 * k], [0, y, -0.5 * k], { bevel: 0.2 });
  b.plate(p, zone, "accent", [0.1, 1.0 * k, 2.0 * k], [side * 0.67 * k, y, -0.5 * k]);
  b.plate(p, zone, "dark", [1.0 * k, 0.5 * k, 1.8 * k], [0, y + 0.75 * k, -0.6 * k], {
    bevel: 0.3,
  });
  b.cyl(p, zone, "dark", 0.46 * k, 3.0 * k, [0, y - 0.1 * k, -3.2 * k], "z", { seg: 12 });
  for (let i = 0; i < 4; i++)
    b.cyl(p, zone, "glow", 0.47 * k, 0.07, [0, y - 0.1 * k, -2.2 * k - i * 0.5 * k], "z", {
      open: true,
      seg: 16,
    });
  for (let i = 0; i < 3; i++)
    b.cyl(p, zone, "metal", 0.52 * k, 0.16, [0, y - 0.1 * k, -2.45 * k - i * 0.5 * k], "z", {
      seg: 12,
    });
  b.cyl(p, zone, "dark", 0.56 * k, 0.6 * k, [0, y - 0.1 * k, -4.9 * k], "z", {
    rTop: 0.48 * k,
    seg: 8,
  });
  b.cyl(p, zone, "lens", 0.24 * k, 0.05, [0, y - 0.1 * k, -5.22 * k], "z");
  return [0, y - 0.1 * k, -5.25 * k];
}

/** Round joint discs with a glowing ring, on both sides of a joint (knees, ankles, hips). */
export function jointDiscs(
  b: SuitBuilder,
  p: THREE.Object3D,
  zone: ZoneId,
  c: V3,
  r: number,
  span: number,
): void {
  for (const s of [-1, 1]) {
    b.cyl(p, zone, "dark", r, 0.18, [c[0] + s * span, c[1], c[2]], "x", { seg: 18 });
    b.cyl(p, zone, "glow", r * 0.55, 0.04, [c[0] + s * (span + 0.1), c[1], c[2]], "x", {
      open: true,
      seg: 18,
    });
    b.cyl(p, zone, "metal", r * 0.35, 0.22, [c[0] + s * span, c[1], c[2]], "x", { seg: 10 });
  }
}

/** Three forward claws and a heel spur under an ankle (Gull's feet). */
export function clawFoot(b: SuitBuilder, ankle: THREE.Object3D, zone: ZoneId, k: number): void {
  for (const x of [-0.42, 0, 0.42]) {
    b.plate(ankle, zone, "dark", [0.26 * k, 0.3, 1.25 * k], [x * k, -0.28, -0.85 * k], {
      rot: [0, x * 0.4, 0],
      taper: [0.7, 0.8],
      bevel: 0.3,
    });
    b.plate(ankle, zone, "secondary", [0.22 * k, 0.16, 0.5 * k], [x * k, -0.12, -1.25 * k], {
      rot: [0.25, x * 0.4, 0],
      taper: [0.5, 0.6],
      bevel: 0.3,
    });
  }
  b.plate(ankle, zone, "dark", [0.3 * k, 0.28, 0.9 * k], [0, -0.3, 0.55 * k], {
    taper: [0.7, 0.7],
    bevel: 0.3,
  });
}
