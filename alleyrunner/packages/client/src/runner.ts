// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { applyPose, makeFigure, type Build, type Palette } from "./figure";
import { Motion, type MotionInput } from "./motion";
import { Kit, at, ball, limb, rbox, ring, shade, tube, type V3 } from "./toon";

/**
 * The people, built in code after the owner's drawings (docs/art/), in a cel-shaded cartoon style
 * with bold outlines (toon.ts). Bodies, clothes and faces are sculpted in one piece and bend at the
 * joints (figure.ts); the colours, caps, chains and props are added here:
 * - "cargo": short messy black hair, a black cap worn backwards, a white ribbed tank top, wide navy
 *   cargo pants with side pockets and a silver wallet chain, chunky white sneakers, a friendly grin;
 * - "joggers" (also the thug): a short textured fade and goatee, shirtless with an athletic build,
 *   a gold link chain, a small abstract neck mark, dark grey joggers bunched at the cuffs, high-top
 *   sneakers in white, black and red (original, no brand marks), a cool half-lidded look;
 * - the mugger: all black, a knitted balaclava with angry eyes, a hoodie, gloves, cargo pants,
 *   black sneakers with white soles.
 * About 1.95 m tall, feet at y = 0, facing +z. One rig and set of moves.
 */

export type RunnerId = "cargo" | "joggers";
/** Everyone built on this rig: the two runners, and the thug and mugger. */
export type CharacterId = RunnerId | "thug" | "mugger";
export const RUNNERS: { id: RunnerId; name: string }[] = [
  { id: "cargo", name: "Cap & cargos" },
  { id: "joggers", name: "Chain & joggers" },
];

interface Look {
  skin: number;
  pants: number;
  shoe: number;
  shoeTrim: number;
  sole: number;
}
const LOOKS: Record<RunnerId | "mugger", Look> = {
  mugger: {
    skin: 0xc8915f,
    pants: 0x2e2e36,
    shoe: 0x26262c,
    shoeTrim: 0x26262c,
    sole: 0xe8e8e8,
  },
  cargo: {
    skin: 0xd09a68,
    pants: 0x22356a,
    shoe: 0xf5f5f0,
    shoeTrim: 0xf5f5f0,
    sole: 0x24262c,
  },
  joggers: {
    skin: 0x7a4a2c,
    pants: 0x45474e,
    shoe: 0xf5f5f0,
    shoeTrim: 0x18191d,
    sole: 0xb8262e,
  },
};

const HAIR = 0x17130f;
const CAP = 0x2c2d36;
const TANK = 0xf4f2ec;
const CHAIN = 0xc9ced4;
const GOLD = 0xf0bd3a;
const KNIT = 0x34343e;
const EYE_WHITE = 0xfbf8f0;
const IRIS = 0x2a1a10;

/** Ribs on the tank top: fine vertical lines (one texture for everyone). */
let ribMap: THREE.Texture | undefined;
function ribs(): THREE.Texture {
  if (ribMap) return ribMap;
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 8;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 64, 8);
  ctx.fillStyle = "#d6d2c8";
  for (let x = 0; x < 64; x += 4) ctx.fillRect(x, 0, 1.3, 8);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(7, 1);
  return (ribMap = t);
}

export interface RunnerModel {
  root: THREE.Group;
  /** Move the body on by one frame (how it moves: motion.ts). */
  pose(p: MotionInput): void;
  /** The motion behind the pose: footfalls, and how hard a landing is pressing down. */
  motion: Motion;
}

/** Outfits bought with caps (cosmetic): colours for the top, pants and shoes. */
export const OUTFIT_COLORS: Record<
  string,
  { top?: number; pants?: number; shoe?: number; sole?: number }
> = {
  standard: {},
  "harbor-blues": { top: 0x9fc3d8, pants: 0x26445e, shoe: 0xe8eef2 },
  dockworker: { top: 0xff8a2a, pants: 0x4a3f2f, shoe: 0x3a2e24, sole: 0x1a1512 },
  "neon-night": { top: 0xff3d9a, pants: 0x1a1a2e, shoe: 0x3df2ff },
  "gold-rush": { top: 0xffd23d, pants: 0x2b2b2b, shoe: 0xffd23d, sole: 0x2b2b2b },
};

/** A strike style's prop, held in the right hand (look only). */
function addProp(kit: Kit, g: THREE.Object3D, style: string): boolean {
  if (style === "newspaper") {
    kit.add(g, at(limb(0.05, 0.05, 0.56, 10), [0, -0.0, 0]), 0xebe6d8);
    for (let i = 0; i < 4; i++)
      kit.add(
        g,
        at(ring(0.051, 0.006, 12), [0, -0.12 - i * 0.1, 0], [Math.PI / 2, 0, 0]),
        0x8a8678,
        false,
      );
  } else if (style === "foam-bat") {
    kit.add(g, at(limb(0.045, 0.045, 0.16), [0, 0.06, 0]), 0x2a6aff);
    kit.add(g, at(limb(0.05, 0.095, 0.62), [0, -0.08, 0]), 0xff7a2a);
  } else if (style === "rubber-chicken") {
    const yellow = 0xffe14a;
    kit.add(g, at(limb(0.03, 0.04, 0.3), [0, 0.04, 0]), yellow);
    kit.add(g, at(ball(0.1), [0, -0.34, 0], [0, 0, 0], [0.85, 1.4, 0.8]), yellow);
    kit.add(g, at(ball(0.035), [0, 0.06, 0.03], [0, 0, 0], [0.5, 1, 1.2]), 0xe0302a);
    kit.add(
      g,
      at(new THREE.ConeGeometry(0.025, 0.06, 8), [0, 0.03, 0.05], [Math.PI / 2, 0, 0]),
      0xff9a2a,
    );
    for (const s of [-1, 1])
      kit.add(g, at(limb(0.012, 0.01, 0.14), [s * 0.04, -0.5, 0]), 0xff9a2a, false);
  } else return false;
  return true;
}

export function buildRunner(
  id: CharacterId = "cargo",
  opts: { skin?: number; outfit?: string; style?: string } = {},
): RunnerModel {
  const style: Build = id === "thug" ? "joggers" : id;
  const fit = OUTFIT_COLORS[opts.outfit ?? "standard"] ?? {};
  const skin = opts.skin ?? LOOKS[style].skin;
  const pants = fit.pants ?? LOOKS[style].pants;
  const shoe = fit.shoe ?? LOOKS[style].shoe;
  const sole = fit.sole ?? LOOKS[style].sole;
  const cargo = style === "cargo";
  const mugger = style === "mugger";
  const joggers = style === "joggers";
  const fold = shade(pants, -0.22);
  const top = mugger ? KNIT : (fit.top ?? TANK);
  const colors: Palette = {
    skin,
    skinDark: shade(skin, -0.42),
    top,
    topDark: shade(top, -0.2),
    pants,
    fold: shade(pants, -0.14),
    shoe,
    trim: LOOKS[style].shoeTrim,
    accent: joggers ? 0xb8262e : shade(shoe, -0.16),
    midsole: mugger ? sole : 0xf2f2ee,
    sole,
    hair: HAIR,
    fade: shade(skin, -0.5),
    hand: 0x1b1b20,
    white: EYE_WHITE,
    iris: IRIS,
    ink: 0x1a0f0b,
    lip: shade(skin, -0.24),
    gold: GOLD,
  };
  const { root, rig } = makeFigure(style, colors, ribs());
  const { hips, chest, head, legs, forearms } = rig;
  const kit = new Kit();

  if (joggers) {
    // The drawstring.
    for (const s of [-1, 1]) {
      kit.add(
        hips,
        tube(
          [
            [s * 0.008, 0.055, 0.118],
            [s * 0.03, -0.01, 0.13],
            [s * 0.034, -0.09, 0.132],
          ],
          0.006,
          8,
          5,
        ),
        0x111114,
        false,
      );
      kit.add(hips, at(ball(0.01, 8, 6), [s * 0.034, -0.095, 0.132]), 0xd0d0d0, false);
    }
  }
  if (cargo) {
    // Silver wallet chain looping from the front belt loop to the hip pocket.
    const pts: V3[] = [
      [0.09, -0.03, 0.118],
      [0.125, -0.15, 0.13],
      [0.19, -0.18, 0.085],
      [0.215, -0.07, 0.0],
    ];
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    for (let i = 0; i <= 18; i++) {
      const p = curve.getPoint(i / 18);
      kit.add(
        hips,
        at(ring(0.0115, 0.0038, 8), [p.x, p.y, p.z], [i % 2 ? Math.PI / 2 : 0, 0, i * 0.4]),
        CHAIN,
        false,
      );
    }
  }
  [-1, 1].forEach((side, i) => {
    if (!(cargo || (mugger && side > 0))) return;
    // Cargo pocket with a flap on the outside of the thigh.
    const x = side * (cargo ? 0.1 : 0.092);
    kit.add(
      legs[i]!,
      at(rbox(0.034, 0.17, 0.13, 0.016), [x, -0.3, 0.005], [0, 0, side * -0.03]),
      shade(pants, -0.05),
    );
    kit.add(
      legs[i]!,
      at(rbox(0.04, 0.05, 0.138, 0.014), [x, -0.225, 0.005], [0, 0, side * -0.03]),
      fold,
    );
  });

  if (mugger)
    for (const s of [-1, 1]) {
      // Drawstrings.
      kit.add(
        chest,
        tube(
          [
            [s * 0.04, 0.5, 0.155],
            [s * 0.044, 0.43, 0.15],
            [s * 0.046, 0.35, 0.152],
          ],
          0.006,
          8,
          5,
        ),
        0x0c0c0e,
        false,
      );
      kit.add(chest, at(ball(0.01, 8, 6), [s * 0.046, 0.345, 0.152]), 0x8a8a90, false);
    }
  if (cargo) capAndFringe(kit, head);

  // The strike style's prop, in the right hand.
  if (opts.style) {
    const prop = new THREE.Group();
    prop.position.set(-0.018, -0.345, 0);
    prop.rotation.x = -1.2;
    if (addProp(kit, prop, opts.style)) forearms[1]!.add(prop);
  }
  kit.build();

  const motion = new Motion();
  return {
    root,
    motion,
    pose(input) {
      motion.update(input);
      applyPose(rig, motion.pose);
    },
  };
}

/** A lock of hair: a flat, curved taper from its root to a point. */
function lock(from: V3, via: V3, to: V3, width: number): THREE.BufferGeometry {
  const c = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(...from),
    new THREE.Vector3(...via),
    new THREE.Vector3(...to),
  );
  const N = 7;
  const R = 7;
  const g = new THREE.TubeGeometry(c, N, 1, R);
  const pos = g.attributes.position!;
  const p = new THREE.Vector3();
  for (let i = 0; i <= N; i++) {
    const mid = c.getPointAt(i / N);
    const w = width * Math.max(0.03, 1 - (i / N) ** 1.6);
    for (let j = 0; j <= R; j++) {
      const k = i * (R + 1) + j;
      p.fromBufferAttribute(pos, k).sub(mid).multiplyScalar(w).add(mid);
      pos.setXYZ(k, p.x, p.y, p.z);
    }
  }
  return g;
}

/** The cap worn backwards, and the messy fringe under it. */
function capAndFringe(kit: Kit, head: THREE.Object3D): void {
  for (let i = 0; i < 9; i++) {
    const a = -1.0 + (i / 8) * 2.0;
    const len = 0.034 + ((i * 5) % 3) * 0.011;
    const sweep = 0.13 + (i % 2) * 0.1;
    const rim = (b: number, out: number, y: number): V3 => [
      Math.sin(b) * (0.13 + out),
      y,
      Math.cos(b) * (0.141 + out) - 0.008,
    ];
    kit.add(
      head,
      lock(
        rim(a, -0.024, 0.1),
        rim(a + sweep / 2, 0.012, 0.09),
        rim(a + sweep, 0.006, 0.09 - len),
        0.022,
      ),
      HAIR,
    );
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++)
      kit.add(
        head,
        lock(
          [s * 0.118, 0.068, 0.045 - i * 0.03],
          [s * 0.148, 0.03, 0.045 - i * 0.032],
          [s * (0.143 + i * 0.008), -0.012 - i * 0.008, 0.036 - i * 0.042],
          0.02,
        ),
        HAIR,
      );
  // The crown, tipped back, with its seams and button.
  const tilt = -0.2;
  const crown = new THREE.Group();
  crown.position.set(0, 0.068, -0.014);
  crown.rotation.x = tilt;
  const dome = (r: number, from = 0, sweep = Math.PI * 2) =>
    at(
      new THREE.SphereGeometry(r, 28, 14, from, sweep, 0, Math.PI / 2),
      [0, 0, 0],
      [0, 0, 0],
      [0.94, 0.84, 1.03],
    );
  kit.add(crown, dome(0.158), CAP);
  kit.add(
    crown,
    at(ring(0.156, 0.0085, 32), [0, 0.002, 0], [Math.PI / 2, 0, 0], [0.945, 1.035, 1]),
    0x23242c,
  );
  for (let i = 0; i < 3; i++)
    kit.add(
      crown,
      at(
        new THREE.TorusGeometry(0.1585, 0.0018, 4, 28, Math.PI),
        [0, 0, 0],
        [0, (i * Math.PI) / 3, 0],
        [0.95, 0.845, 1.03],
      ),
      0x1c1d24,
      false,
    );
  kit.add(crown, at(ball(0.011, 10, 8), [0, 0.134, 0], [0, 0, 0], [1, 0.6, 1]), 0x23242c, false);
  // The opening over the forehead, with hair showing and the snap strap across it.
  const patch = new THREE.SphereGeometry(0.1595, 16, 8, Math.PI / 2 - 0.36, 0.72, 1.12, 0.42);
  kit.add(crown, at(patch, [0, 0, 0], [0, 0, 0], [0.94, 0.84, 1.03]), HAIR, false);
  kit.add(
    crown,
    at(
      new THREE.TorusGeometry(0.1595, 0.0065, 6, 12, 0.72),
      [0, 0.018, 0],
      [Math.PI / 2, 0, Math.PI / 2 - 0.36],
      [0.94, 1.03, 1.5],
    ),
    0x14151a,
    false,
  );
  for (let i = 0; i < 5; i++) {
    const a = (i - 2) * 0.1;
    kit.add(
      crown,
      at(ball(0.0042, 6, 5), [Math.sin(a) * 0.156, 0.018, Math.cos(a) * 0.171]),
      0x9a9ca4,
      false,
    );
  }
  // The peak, curved, down the back of the neck.
  const peak = new THREE.SphereGeometry(1, 20, 10);
  const pos = peak.attributes.position!;
  for (let i = 0; i < pos.count; i++) {
    const [x, y, z] = [pos.getX(i) * 0.112, pos.getY(i) * 0.011, pos.getZ(i) * 0.105];
    pos.setXYZ(i, x, y - x * x * 3.4, z);
  }
  peak.computeVertexNormals();
  kit.add(crown, at(peak, [0, 0.004, -0.19], [-0.3, 0, 0]), CAP);
  head.add(crown);
}
