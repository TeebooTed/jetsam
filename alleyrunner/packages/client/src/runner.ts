// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { Kit, at, ball, lathe, limb, rbox, ring, shade, toonWith, tube, type V3 } from "./toon";

/**
 * The people, built in code after the owner's drawings (docs/art/), in a cel-shaded cartoon style
 * with bold outlines (toon.ts):
 * - "cargo": short messy black hair, a black cap worn backwards, a white ribbed tank top, wide navy
 *   cargo pants with side pockets and a silver wallet chain, chunky white sneakers, a friendly grin;
 * - "joggers" (also the thug): a short textured fade and goatee, shirtless with an athletic build,
 *   a gold link chain, a small abstract neck mark, dark grey joggers bunched at the cuffs, high-top
 *   sneakers in white, black and red (original, no brand marks), a cool half-lidded look;
 * - the mugger: all black, a knitted balaclava with angry eyes, a hoodie, gloves, cargo pants,
 *   black sneakers with white soles.
 * About 1.9 m tall with a big cartoon head, feet at y = 0, facing +z. One rig and set of moves.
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
  /** Shoulder and arm width (the athletic build is broader). */
  build: number;
}
const LOOKS: Record<RunnerId | "mugger", Look> = {
  mugger: {
    skin: 0xc8915f,
    pants: 0x2e2e36,
    shoe: 0x26262c,
    shoeTrim: 0x26262c,
    sole: 0xe8e8e8,
    build: 1.05,
  },
  cargo: {
    skin: 0xd09a68,
    pants: 0x22356a,
    shoe: 0xf5f5f0,
    shoeTrim: 0xf5f5f0,
    sole: 0x24262c,
    build: 1,
  },
  joggers: {
    skin: 0x7a4a2c,
    pants: 0x45474e,
    shoe: 0xf5f5f0,
    shoeTrim: 0x18191d,
    sole: 0xb8262e,
    build: 1.14,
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

/** Ribs on the tank top: fine vertical lines. */
function ribTexture(): THREE.Texture {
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
  t.repeat.set(5, 1);
  return t;
}

export interface RunnerModel {
  root: THREE.Group;
  /** Pose the runner for this frame. */
  pose(p: {
    time: number;
    speed: number;
    airborne: boolean;
    vy: number;
    sliding: boolean;
    stumble: number;
    lean: number;
    /** A strike in progress: 0 punch, 1 kick, 2 spinning kick, and its age in seconds. */
    strike?: { combo: number; age: number } | null;
    /** Rocked back by a strike, 1 → 0. */
    flinch?: number;
    /** A slower walking gait (enemies). */
    walk?: boolean;
  }): void;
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
  const style = id === "thug" ? "joggers" : id;
  const fit = OUTFIT_COLORS[opts.outfit ?? "standard"] ?? {};
  const look = {
    ...LOOKS[style],
    skin: opts.skin ?? LOOKS[style].skin,
    pants: fit.pants ?? LOOKS[style].pants,
    shoe: fit.shoe ?? LOOKS[style].shoe,
    sole: fit.sole ?? LOOKS[style].sole,
  };
  const cargo = style === "cargo";
  const mugger = style === "mugger";
  const joggers = style === "joggers";
  const b = look.build;
  const skin = look.skin;
  const skinDark = shade(skin, -0.14);
  const pants = look.pants;
  const fold = shade(pants, -0.22);
  const sleeve = mugger ? KNIT : skin;
  const kit = new Kit();

  const root = new THREE.Group();
  /** Everything above the feet bobs and leans with the stride. */
  const body = new THREE.Group();
  root.add(body);

  // --- Hips and legs ------------------------------------------------------------------------
  const hips = new THREE.Group();
  hips.position.y = 0.98;
  body.add(hips);
  kit.add(hips, at(ball(0.2), [0, 0.0, 0], [0, 0, 0], [1.05, 0.62, 0.74]), pants);
  if (joggers) {
    // Elastic waistband and the drawstring.
    kit.add(
      hips,
      at(ring(0.2, 0.028, 18), [0, 0.08, 0], [Math.PI / 2, 0, 0], [1.02, 0.74, 1]),
      shade(pants, -0.1),
    );
    for (const s of [-1, 1]) {
      kit.add(
        hips,
        tube(
          [
            [s * 0.01, 0.07, 0.15],
            [s * 0.035, 0.0, 0.158],
            [s * 0.04, -0.09, 0.155],
          ],
          0.007,
          8,
          4,
        ),
        0x111114,
        false,
      );
      kit.add(hips, at(ball(0.012, 6, 4), [s * 0.04, -0.1, 0.155]), 0xd0d0d0, false);
    }
  } else {
    // A belt line and the fly.
    kit.add(
      hips,
      at(ring(0.2, 0.018, 18), [0, 0.08, 0], [Math.PI / 2, 0, 0], [1.02, 0.74, 1]),
      fold,
      false,
    );
    kit.add(hips, at(rbox(0.012, 0.14, 0.01, 0.004), [0.02, -0.02, 0.15]), fold, false);
  }
  if (cargo) {
    // Silver wallet chain looping from the front belt loop to the right hip pocket.
    const pts: V3[] = [
      [0.1, 0.07, 0.15],
      [0.16, -0.07, 0.14],
      [0.22, -0.14, 0.07],
      [0.23, -0.04, -0.02],
    ];
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    for (let i = 0; i <= 12; i++) {
      const p = curve.getPoint(i / 12);
      kit.add(
        hips,
        at(ring(0.014, 0.0045, 8), [p.x, p.y, p.z], [i % 2 ? Math.PI / 2 : 0, 0, i * 0.4]),
        CHAIN,
        false,
      );
    }
  }

  const legs: THREE.Group[] = [];
  const shins: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(side * 0.11, 0, 0);
    hips.add(leg);
    const thigh = cargo
      ? limb(0.135, 0.14, 0.52)
      : joggers
        ? limb(0.13, 0.112, 0.5)
        : limb(0.122, 0.112, 0.5);
    kit.add(leg, thigh, pants);
    if (cargo || (mugger && side > 0)) {
      // Cargo pocket with a flap on the outside of the thigh.
      kit.add(
        leg,
        at(rbox(0.05, 0.17, 0.16, 0.02), [side * 0.125, -0.3, 0.0]),
        shade(pants, -0.06),
      );
      kit.add(
        leg,
        at(rbox(0.056, 0.045, 0.165, 0.015), [side * 0.13, -0.215, 0.0]),
        shade(pants, -0.1),
        false,
      );
    }
    // A crease or two where the cloth bunches.
    kit.add(
      leg,
      at(rbox(0.01, 0.16, 0.006, 0.003), [side * 0.03, -0.2, 0.13], [0, 0, side * 0.3]),
      fold,
      false,
    );
    const knee = new THREE.Group();
    knee.position.y = -0.46;
    leg.add(knee);
    if (cargo) {
      // Wide legs flaring over the shoe, with folds.
      kit.add(knee, limb(0.14, 0.17, 0.48), pants);
      for (const y of [-0.2, -0.36])
        kit.add(
          knee,
          at(ring(0.152 + -y * 0.04, 0.012, 14), [0, y, 0], [Math.PI / 2 + 0.15, 0, 0]),
          fold,
          false,
        );
    } else if (joggers) {
      // Tapered, bunching into an elastic cuff at the ankle.
      kit.add(knee, limb(0.112, 0.088, 0.42), pants);
      for (const y of [-0.26, -0.33])
        kit.add(
          knee,
          at(ring(0.1, 0.018, 14), [0, y, 0], [Math.PI / 2 + (y + 0.3) * 2, 0, 0]),
          shade(pants, -0.08),
        );
      kit.add(
        knee,
        at(ring(0.085, 0.026, 14), [0, -0.4, 0], [Math.PI / 2, 0, 0]),
        shade(pants, -0.12),
      );
    } else kit.add(knee, limb(0.114, 0.108, 0.47), pants);

    // Chunky sneakers.
    const foot = new THREE.Group();
    foot.position.set(0, -0.46, 0.04);
    knee.add(foot);
    const shoe = look.shoe;
    kit.add(
      foot,
      at(rbox(0.175, 0.06, 0.34, 0.028), [0, -0.033, 0.04]),
      cargo || joggers ? 0xf2f2ee : look.sole,
    );
    kit.add(foot, at(rbox(0.178, 0.022, 0.345, 0.01), [0, -0.058, 0.04]), look.sole, false);
    kit.add(foot, at(rbox(0.158, 0.12, 0.27, 0.055), [0, 0.035, 0.0]), shoe);
    kit.add(
      foot,
      at(ball(0.078), [0, 0.0, 0.13], [0, 0, 0], [1, 0.7, 1.05]),
      joggers ? look.shoeTrim : shoe,
    );
    for (let i = 0; i < 3; i++)
      kit.add(
        foot,
        at(
          rbox(0.085, 0.012, 0.018, 0.005),
          [0, 0.098 - i * 0.012, 0.03 + i * 0.04],
          [-0.35, 0, 0],
        ),
        shade(shoe, -0.12),
        false,
      );
    if (joggers) {
      // High-top: red ankle collar, black heel and side panel (original, no marks).
      kit.add(foot, at(rbox(0.165, 0.14, 0.17, 0.06), [0, 0.12, -0.05]), 0xb8262e);
      kit.add(foot, at(rbox(0.164, 0.1, 0.09, 0.04), [0, 0.04, -0.1]), look.shoeTrim);
      kit.add(
        foot,
        at(rbox(0.162, 0.05, 0.14, 0.02), [0, 0.04, 0.03], [0, 0, 0]),
        look.shoeTrim,
        false,
      );
    }
    legs.push(leg);
    shins.push(knee);
  }

  // --- Torso ----------------------------------------------------------------------------------
  const chest = new THREE.Group();
  chest.position.y = 1.0;
  body.add(chest);
  const torsoProfile: [number, number][] = mugger
    ? [
        [0.215, -0.06],
        [0.226, 0.05],
        [0.232, 0.2],
        [0.236, 0.38],
        [0.228, 0.48],
        [0.19, 0.56],
        [0.1, 0.62],
      ]
    : joggers
      ? [
          [0.152, -0.02],
          [0.158, 0.1],
          [0.19, 0.26],
          [0.225, 0.4],
          [0.232, 0.48],
          [0.19, 0.55],
          [0.09, 0.6],
        ]
      : [
          [0.165, -0.02],
          [0.168, 0.08],
          [0.178, 0.22],
          [0.192, 0.36],
          [0.198, 0.46],
          [0.17, 0.54],
          [0.09, 0.6],
        ];
  const depth = mugger ? 0.78 : 0.68;
  kit.add(
    chest,
    at(lathe(torsoProfile, 16), [0, 0, 0], [0, 0, 0], [1.1 * b, 1, depth]),
    mugger ? KNIT : skin,
  );
  if (cargo) {
    // The ribbed tank top over the torso (its own texture), with straps over the shoulders.
    const top = fit.top ?? TANK;
    const tank = new THREE.LatheGeometry(
      [
        [0.172, -0.035],
        [0.176, 0.08],
        [0.186, 0.22],
        [0.2, 0.36],
        [0.206, 0.44],
        [0.2, 0.475],
      ].map(([r, y]) => new THREE.Vector2(r!, y!)),
      16,
    );
    at(tank, [0, 0, 0], [0, 0, 0], [1.1 * b, 1, depth]);
    kit.addMesh(chest, tank, toonWith(ribTexture(), top));
    // Wide straps up over the shoulders, either side of the neck.
    for (const s of [-1, 1])
      for (const z of [-1, 1])
        kit.add(
          chest,
          at(
            rbox(0.06, 0.12, 0.028, 0.012),
            [s * 0.115, 0.52, z * 0.095],
            [z * -0.55, 0, s * 0.12],
          ),
          top,
        );
    // Collarbones.
    for (const s of [-1, 1])
      kit.add(
        chest,
        at(rbox(0.08, 0.008, 0.01, 0.004), [s * 0.05, 0.5, 0.118], [0, 0, s * 0.25]),
        skinDark,
        false,
      );
  } else if (joggers) {
    // Pecs, abs and a centre line: the drawing's athletic build.
    for (const s of [-1, 1])
      kit.add(chest, at(ball(0.095), [s * 0.08, 0.41, 0.075], [0, 0, 0], [1.1, 0.62, 0.62]), skin);
    for (let r = 0; r < 3; r++)
      for (const s of [-1, 1])
        kit.add(
          chest,
          at(
            ball(0.038, 10, 8),
            [s * 0.038, 0.11 + r * 0.075, 0.088 + r * 0.008],
            [0, 0, 0],
            [1, 0.8, 0.45],
          ),
          skinDark,
          false,
        );
    // A heavy gold link chain resting on the chest, following its surface.
    const surfZ = (x: number, y: number) => {
      let r = torsoProfile[0]![0];
      for (let k = 1; k < torsoProfile.length; k++) {
        const [r1, y1] = torsoProfile[k - 1]!;
        const [r2, y2] = torsoProfile[k]!;
        if (y >= y1 && y <= y2) r = r1 + ((r2 - r1) * (y - y1)) / (y2 - y1);
      }
      const rx = r * 1.1 * b;
      return depth * r * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2)) + 0.014;
    };
    for (let i = 0; i < 17; i++) {
      const a = (i / 16) * Math.PI;
      const x = Math.cos(a) * 0.12;
      const y = 0.56 - Math.sin(a) * 0.15;
      kit.add(
        chest,
        at(
          ring(0.026, 0.011, 8),
          [x, y, surfZ(x, y)],
          [0, i % 2 ? Math.PI / 2 : 0, a + Math.PI / 2],
        ),
        GOLD,
        false,
      );
    }
  } else {
    // The hoodie: hem band, front pocket, drawstrings and the hood bunched round the neck.
    kit.add(
      chest,
      at(ring(0.218, 0.035, 18), [0, -0.05, 0], [Math.PI / 2, 0, 0], [1.1 * b, depth, 1]),
      shade(KNIT, -0.2),
    );
    kit.add(chest, at(rbox(0.28, 0.14, 0.04, 0.02), [0, 0.12, 0.165]), shade(KNIT, 0.05));
    for (const s of [-1, 1]) {
      kit.add(
        chest,
        tube(
          [
            [s * 0.04, 0.53, 0.16],
            [s * 0.044, 0.45, 0.18],
            [s * 0.046, 0.37, 0.182],
          ],
          0.007,
          8,
          4,
        ),
        0x0c0c0e,
        false,
      );
      kit.add(chest, at(ball(0.011, 6, 4), [s * 0.046, 0.36, 0.182]), 0x6a6a70, false);
    }
    kit.add(
      chest,
      at(ring(0.115, 0.055, 16), [0, 0.6, -0.01], [Math.PI / 2 - 0.25, 0, 0], [1.2, 1, 1]),
      KNIT,
    );
    kit.add(chest, at(ball(0.13), [0, 0.64, -0.14], [0, 0, 0], [1.15, 0.85, 0.6]), KNIT);
  }
  // Neck (and the thug's small abstract neck mark).
  kit.add(
    chest,
    at(limb(joggers ? 0.074 : 0.066, joggers ? 0.08 : 0.07, 0.16), [0, 0.7, 0]),
    mugger ? KNIT : skin,
  );
  if (joggers)
    kit.add(
      chest,
      at(rbox(0.02, 0.035, 0.01, 0.004), [0.055, 0.63, 0.05], [0, 0.7, 0.3]),
      0x1a120c,
      false,
    );

  // Arms, swinging from the shoulders.
  const arms: THREE.Group[] = [];
  const forearms: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * 0.25 * b, 0.5, 0);
    chest.add(arm);
    kit.add(arm, at(ball(mugger ? 0.09 : 0.072 * b), [0, -0.02, 0]), sleeve);
    kit.add(
      arm,
      mugger
        ? limb(0.082, 0.076, 0.31)
        : limb((joggers ? 0.07 : 0.062) * b, (joggers ? 0.056 : 0.052) * b, 0.31),
      sleeve,
    );
    if (joggers)
      kit.add(arm, at(ball(0.054 * b), [0, -0.14, 0.018], [0, 0, 0], [1, 1.45, 1]), sleeve);
    const elbow = new THREE.Group();
    elbow.position.y = -0.29;
    arm.add(elbow);
    kit.add(
      elbow,
      mugger ? limb(0.076, 0.066, 0.26) : limb((joggers ? 0.062 : 0.055) * b, 0.046 * b, 0.27),
      sleeve,
    );
    if (mugger)
      kit.add(
        elbow,
        at(ring(0.06, 0.02, 12), [0, -0.24, 0], [Math.PI / 2, 0, 0]),
        shade(KNIT, -0.2),
      );
    // A fist (gloved for the mugger) with a thumb.
    const hand = mugger ? 0x111114 : skin;
    kit.add(elbow, at(ball(0.06), [0, -0.31, 0.005], [0, 0, 0], [0.88, 1.05, 1]), hand);
    kit.add(
      elbow,
      at(ball(0.024), [-side * 0.03, -0.3, 0.05], [0, 0, 0], [0.9, 1.3, 0.9]),
      hand,
      false,
    );
    arms.push(arm);
    forearms.push(elbow);
    // The strike style's prop, in the right hand.
    if (side > 0 && opts.style) {
      const prop = new THREE.Group();
      prop.position.y = -0.3;
      prop.rotation.x = -1.2;
      if (addProp(kit, prop, opts.style)) elbow.add(prop);
    }
  }

  // --- Head: big and expressive, as in the drawings ------------------------------------------
  const head = new THREE.Group();
  head.position.y = 1.79;
  body.add(head);
  const face = mugger ? KNIT : skin;
  kit.add(head, at(ball(0.16, 18, 14), [0, 0.01, 0], [0, 0, 0], [1, 1.06, 1.02]), face);
  // Cheeks and chin (a stronger jaw for the joggers build).
  kit.add(
    head,
    at(
      ball(joggers ? 0.13 : 0.124, 16, 12),
      [0, -0.065, 0.025],
      [0, 0, 0],
      [joggers ? 1.04 : 1, 0.9, 1],
    ),
    face,
  );
  if (!mugger) {
    kit.add(
      head,
      at(ball(0.026, 10, 8), [0, -0.025, 0.163], [0, 0, 0], [0.85, 1, 1.15]),
      shade(skin, -0.04),
      false,
    );
    for (const s of [-1, 1]) {
      kit.add(head, at(ball(0.042), [s * 0.158, -0.01, -0.005], [0, 0, 0], [0.5, 1, 0.75]), skin);
      kit.add(
        head,
        at(ball(0.02, 8, 6), [s * 0.17, -0.01, 0.0], [0, 0, 0], [0.4, 0.8, 0.6]),
        skinDark,
        false,
      );
    }
  } else {
    // The balaclava's eye band and mouth hole (skin showing through).
    kit.add(
      head,
      at(ball(0.052, 16, 10), [0, 0.014, 0.128], [0, 0, 0], [2.4, 1.05, 0.62]),
      skin,
      false,
    );
    kit.add(
      head,
      at(ball(0.036, 12, 8), [0, -0.085, 0.13], [0, 0, 0], [1.35, 0.7, 0.55]),
      skin,
      false,
    );
    kit.add(
      head,
      at(rbox(0.04, 0.008, 0.01, 0.004), [0.005, -0.087, 0.15], [0, 0, -0.18]),
      0x3a1a12,
      false,
    );
  }
  // Eyes: whites, dark irises with a highlight, lids and thick brows.
  const lookX = cargo ? 0.008 : mugger ? 0.01 : 0;
  /** The mugger's eyes are bigger: they're all you see of his face. */
  const es = mugger ? 1.22 : 1;
  for (const s of [-1, 1]) {
    const ex = s * 0.058;
    const ey = 0.012;
    kit.add(
      head,
      at(ball(0.033 * es, 12, 10), [ex, ey, 0.14], [0, 0, 0], [1, 1.18, 0.6]),
      EYE_WHITE,
      false,
    );
    kit.add(
      head,
      at(ball(0.02 * es, 10, 8), [ex + lookX, ey - 0.002, 0.156], [0, 0, 0], [1, 1.15, 0.5]),
      IRIS,
      false,
    );
    kit.add(head, at(ball(0.007, 6, 4), [ex + lookX + 0.006, ey + 0.009, 0.164]), 0xffffff, false);
    if (joggers) {
      // Heavy lids: the drawing's cool, half-closed look.
      kit.add(
        head,
        at(
          new THREE.SphereGeometry(0.036, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2),
          [ex, ey + 0.002, 0.142],
          [0.55, 0, 0],
          [1.05, 1.15, 0.66],
        ),
        skin,
        false,
      );
      kit.add(
        head,
        at(rbox(0.07, 0.009, 0.012, 0.004), [ex, ey + 0.004, 0.162], [0, 0, s * 0.05]),
        0x140d08,
        false,
      );
    }
    if (mugger) {
      // Angry: the knit comes down over the top of the eyes in a V.
      kit.add(
        head,
        at(rbox(0.1, 0.034, 0.034, 0.014), [s * 0.06, ey + 0.046, 0.152], [0, 0, s * 0.42]),
        KNIT,
      );
    } else {
      // Inner ends up a little for the friendly look, down for the cool one.
      const browTilt = cargo ? -s * 0.1 : s * 0.14;
      kit.add(
        head,
        at(
          rbox(0.07, 0.019, 0.022, 0.008),
          [s * 0.06, cargo ? 0.07 : 0.058, 0.146],
          [0, 0, browTilt],
        ),
        HAIR,
        false,
      );
    }
  }
  // Mouth.
  if (cargo) {
    // A friendly grin.
    kit.add(
      head,
      at(
        new THREE.TorusGeometry(0.045, 0.007, 6, 12, Math.PI * 0.75),
        [0.006, -0.06, 0.142],
        [0.15, 0, Math.PI + Math.PI * 0.125],
      ),
      0x3a1a12,
      false,
    );
  } else if (joggers) {
    // A flat, unimpressed mouth under a thin moustache; a goatee.
    kit.add(
      head,
      at(rbox(0.05, 0.009, 0.012, 0.004), [0, -0.095, 0.146], [0, 0, 0.04]),
      0x2a140c,
      false,
    );
    kit.add(head, at(rbox(0.07, 0.014, 0.02, 0.006), [0, -0.068, 0.152]), HAIR, false);
    kit.add(head, at(ball(0.04, 12, 8), [0, -0.142, 0.105], [0.3, 0, 0], [1, 1.15, 0.7]), HAIR);
  }
  // Hair.
  if (cargo) {
    // Messy black hair poking out under a cap worn backwards: a spiky fringe over the forehead,
    // tufts over the ears.
    for (let i = 0; i < 11; i++) {
      const a = -1.15 + (i / 10) * 2.3;
      const len = 0.075 + (i % 3) * 0.018;
      const g = new THREE.ConeGeometry(0.03, len, 6).translate(0, len / 2, 0);
      g.rotateX(2.35 + (i % 2) * 0.2).rotateY(a);
      g.translate(Math.sin(a) * 0.145, 0.095, Math.cos(a) * 0.135);
      kit.add(head, g, HAIR);
    }
    for (const s of [-1, 1]) {
      const g = new THREE.ConeGeometry(0.03, 0.08, 6).translate(0, 0.04, 0);
      g.rotateX(Math.PI)
        .rotateZ(s * 0.3)
        .translate(s * 0.15, 0.04, 0.02);
      kit.add(head, g, HAIR);
    }
    kit.add(head, at(ball(0.13), [0, -0.0, -0.075], [0, 0, 0], [1.12, 1, 0.82]), HAIR);
    // The cap: a crown tipped back, a band round its rim, the peak at the back with the snap strap.
    const capTilt: V3 = [-0.28, 0, 0];
    kit.add(
      head,
      at(
        new THREE.SphereGeometry(0.172, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2),
        [0, 0.07, -0.015],
        capTilt,
        [1.02, 0.95, 1.06],
      ),
      CAP,
    );
    kit.add(
      head,
      at(ring(0.172, 0.014, 22), [0, 0.07, -0.015], [Math.PI / 2 - 0.28, 0, 0], [1.03, 1.08, 1]),
      0x2c2d34,
      false,
    );
    kit.add(head, at(ball(0.012, 8, 6), [0, 0.245, -0.06]), 0x2c2d34, false);
    kit.add(head, at(rbox(0.21, 0.026, 0.15, 0.012), [0, 0.04, -0.235], [0.42, 0, 0]), CAP);
    kit.add(head, at(rbox(0.1, 0.04, 0.03, 0.012), [0, 0.105, -0.175], [0.3, 0, 0]), HAIR, false);
    kit.add(
      head,
      at(rbox(0.11, 0.016, 0.014, 0.006), [0, 0.085, -0.182], [0.3, 0, 0]),
      0x101014,
      false,
    );
    for (let i = 0; i < 5; i++)
      kit.add(head, at(ball(0.006, 6, 4), [-0.032 + i * 0.016, 0.087, -0.19]), 0x8a8c94, false);
  } else if (joggers) {
    // A short textured fade: tight curls on top, fading down the sides.
    kit.add(
      head,
      at(
        new THREE.SphereGeometry(0.168, 18, 8, 0, Math.PI * 2, 0, 1.12),
        [0, 0.02, 0],
        [-0.42, 0, 0],
        [1, 1.06, 1.03],
      ),
      HAIR,
    );
    kit.add(
      head,
      at(
        new THREE.SphereGeometry(0.163, 18, 6, 0, Math.PI * 2, 1.12, 0.4),
        [0, 0.012, 0],
        [-0.42, 0, 0],
        [1, 1.06, 1.03],
      ),
      shade(skin, -0.45),
      false,
    );
    for (let i = 0; i < 22; i++) {
      const a = i * 2.4;
      const r = 0.03 + (i % 4) * 0.025;
      kit.add(
        head,
        at(ball(0.02, 6, 4), [Math.cos(a) * r, 0.18 - r * 0.25, Math.sin(a) * r]),
        shade(HAIR, 0.05),
        false,
      );
    }
  }

  kit.build();

  return {
    root,
    pose({ time, speed, airborne, vy, sliding, stumble, lean, strike, flinch, walk }) {
      // Stride frequency rises with speed.
      const phase = time * (walk ? 6 : 5.2 + speed * 0.22);
      const s = Math.sin(phase);
      const c = Math.cos(phase);
      body.rotation.set(0, 0, 0);
      body.position.set(0, 0, 0);
      hips.position.y = 0.98;
      chest.rotation.set(0.18, 0, 0);
      head.rotation.set(-0.1, 0, 0);
      const idle = speed === 0 && !walk && !airborne && !sliding;
      if (idle) {
        // Standing easy: arms loose, a slow breath, a little sway.
        const br = Math.sin(time * 2.2);
        for (const l of legs) l.rotation.set(0, 0, 0);
        legs[0]!.rotation.z = -0.05;
        legs[1]!.rotation.z = 0.05;
        for (const k of shins) k.rotation.set(0.04, 0, 0);
        arms[0]!.rotation.set(0.05, 0, -0.14 - br * 0.02);
        arms[1]!.rotation.set(0.05, 0, 0.14 + br * 0.02);
        forearms[0]!.rotation.x = -0.25;
        forearms[1]!.rotation.x = -0.25;
        chest.rotation.set(0.03 + br * 0.015, 0, 0);
        head.rotation.set(-0.02, Math.sin(time * 0.7) * 0.15, 0);
        body.position.y = br * 0.004;
      } else if (sliding) {
        // Lean back, legs out in front, one arm trailing.
        body.position.y = -0.35;
        body.rotation.x = -0.9;
        legs[0]!.rotation.set(-1.2, 0, 0);
        legs[1]!.rotation.set(-1.05, 0, 0);
        shins[0]!.rotation.x = 0.4;
        shins[1]!.rotation.x = 0.1;
        arms[0]!.rotation.set(-0.4, 0, -0.5);
        arms[1]!.rotation.set(0.6, 0, 0.5);
        forearms[0]!.rotation.x = -0.6;
        forearms[1]!.rotation.x = -0.3;
        head.rotation.x = 0.7;
      } else if (airborne) {
        // Tuck on the way up, reach for the ground on the way down.
        const up = vy > 0 ? 1 : 0;
        legs[0]!.rotation.set(-0.9 * up - 0.3, 0, 0);
        legs[1]!.rotation.set(-0.2 * up + 0.3, 0, 0);
        shins[0]!.rotation.x = 1.2 * up + 0.4;
        shins[1]!.rotation.x = 0.9;
        arms[0]!.rotation.set(0.9, 0, -0.25);
        arms[1]!.rotation.set(-1.1, 0, 0.25);
        forearms[0]!.rotation.x = -0.8;
        forearms[1]!.rotation.x = -0.9;
      } else {
        // Run cycle: legs and arms swing opposite, knees bend on the back swing, body bobs.
        legs[0]!.rotation.set(s * 0.85, 0, 0);
        legs[1]!.rotation.set(-s * 0.85, 0, 0);
        shins[0]!.rotation.x = Math.max(0, c) * 1.3 + 0.15;
        shins[1]!.rotation.x = Math.max(0, -c) * 1.3 + 0.15;
        arms[0]!.rotation.set(-s * 0.9, 0, -0.12);
        arms[1]!.rotation.set(s * 0.9, 0, 0.12);
        forearms[0]!.rotation.x = -1.2 + s * 0.2;
        forearms[1]!.rotation.x = -1.2 - s * 0.2;
        body.position.y = Math.abs(Math.cos(phase)) * 0.06;
        chest.rotation.y = s * 0.12;
      }
      if (walk && !airborne && !sliding) {
        // A swaggering walk: smaller steps, arms low.
        legs[0]!.rotation.set(s * 0.45, 0, 0);
        legs[1]!.rotation.set(-s * 0.45, 0, 0);
        shins[0]!.rotation.x = Math.max(0, c) * 0.5;
        shins[1]!.rotation.x = Math.max(0, -c) * 0.5;
        arms[0]!.rotation.set(-s * 0.35, 0, -0.15);
        arms[1]!.rotation.set(s * 0.35, 0, 0.15);
        forearms[0]!.rotation.x = -0.3;
        forearms[1]!.rotation.x = -0.3;
        chest.rotation.set(0.05, s * 0.15, 0);
        body.position.y = Math.abs(c) * 0.03;
      }
      // Strikes: punch (right arm out), kick (right leg up), spinning kick (a full turn, leg out).
      if (strike && strike.age < 0.25) {
        const k = strike.age / 0.25;
        const out = Math.sin(k * Math.PI);
        if (strike.combo === 0) {
          arms[1]!.rotation.set(-1.6 * out, 0, 0.1);
          forearms[1]!.rotation.x = -0.2;
          chest.rotation.y = -0.4 * out;
        } else if (strike.combo === 1) {
          legs[1]!.rotation.set(-1.6 * out, 0, 0);
          shins[1]!.rotation.x = 0.15;
          body.rotation.x = -0.25 * out;
        } else {
          body.rotation.y = k * Math.PI * 2;
          legs[1]!.rotation.set(-1.4, 0, 0.6);
          shins[1]!.rotation.x = 0.1;
        }
      }
      if (flinch) body.rotation.x -= 0.5 * flinch;
      // Leaning into a lane change, and a wobble while stumbling.
      body.rotation.z = -lean * 0.25 + (stumble > 0 ? Math.sin(time * 40) * 0.18 * stumble : 0);
      if (stumble > 0) body.rotation.x += 0.35 * stumble;
    },
  };
}
