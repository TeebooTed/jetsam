// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type * as THREE from "three";
import type { SuitBuilder } from "./builder";
import {
  armShell,
  autocannon,
  cannonForearm,
  fistForearm,
  legs,
  missilePod,
  scattergun,
  type SuitRig,
} from "./parts";

/**
 * Kraken (assault), after the concept sheet: a hulking front-line anchor in dark gunmetal with
 * red-painted plates; a small domed head with a red stripe sunk low between massive layered
 * shoulders; a huge cannon with glowing bands on the right arm and a fist on the left; a tall
 * missile box with red warheads over the left shoulder; "01" on the left chest. Weapons follow
 * game-design.md: beam cannons on both arms (the left one compact, over the fist), autocannons on
 * both torsos, racks on both shoulders, a scattergun in the chest.
 */
export function buildKraken(b: SuitBuilder, legRoot: THREE.Group, torso: THREE.Group): SuitRig {
  const k = 1.42;
  const leg = legs(b, legRoot, {
    hipX: 1.55,
    hipY: 4.6,
    k,
    thighShare: 0.5,
    skirts: true,
    guardTone: "accent",
    discs: true,
  });

  b.cyl(torso, "center_torso", "dark", 1.05, 0.8, [0, 5.25, 0.1], "y", { seg: 18 });
  // Hunched chest with red panels.
  b.plate(torso, "center_torso", "primary", [3.0, 2.6, 2.6], [0, 6.4, 0.15], {
    taper: [1.15, 1.05],
    shear: -0.2,
    bevel: 0.2,
  });
  b.plate(torso, "center_torso", "secondary", [2.4, 1.3, 0.45], [0, 6.55, -1.25], {
    rot: [0.2, 0, 0],
    taper: [1.1, 1],
    bevel: 0.22,
  });
  for (const t of [-1, 1])
    b.plate(torso, "center_torso", "accent", [0.22, 1.2, 0.06], [t * 0.9, 6.55, -1.5], {
      rot: [0.2, 0, 0],
    });
  scattergun(b, torso, "center_torso", [0, 5.55, -1.25], 1.1);
  b.marker(torso, "muzzle_6", [0, 5.55, -3.05]);
  b.plate(torso, "center_torso", "dark", [2.6, 2.3, 1.2], [0, 6.6, 1.8], { bevel: 0.18 });
  b.vent(torso, "center_torso", [2.0, 1.3], [0, 6.6, 2.42], "back", 6);
  b.vent(torso, "center_torso", [1.4, 0.8], [0, 7.75, 1.3], "up", 4);

  // Low head inside a high armored collar, red stripe over the dome.
  b.plate(torso, "center_torso", "primary", [2.3, 1.0, 1.7], [0, 7.8, -0.1], {
    taper: [0.85, 0.9],
    bevel: 0.2,
  });
  b.sphere(torso, "head", "secondary", 0.62, [0, 8.1, -0.6], [1, 0.82, 1.05]);
  b.sphere(torso, "head", "dark", 0.5, [0, 8.0, -0.78], [1.1, 0.8, 1]);
  b.cyl(torso, "head", "glow", 0.67, 0.14, [0, 8.07, -0.6], "y", {
    open: true,
    theta: [Math.PI - 0.7, 1.4],
    seg: 20,
  });
  b.plate(torso, "head", "accent", [0.2, 0.16, 1.25], [0, 8.6, -0.55], { rot: [-0.1, 0, 0] });
  b.plate(torso, "head", "primary", [1.2, 0.18, 0.6], [0, 8.42, -1.0], { rot: [0.3, 0, 0] });

  for (const side of [-1, 1] as const) {
    const zone = side < 0 ? "left_torso" : "right_torso";
    b.plate(torso, zone, "primary", [1.8, 2.5, 2.3], [side * 2.35, 6.4, 0.2], {
      taper: [1.1, 1],
      bevel: 0.2,
    });
    b.plate(torso, zone, "accent", [0.14, 1.8, 1.6], [side * 3.25, 6.4, 0.2]);
    b.plate(torso, zone, "secondary", [1.5, 1.3, 0.35], [side * 2.35, 6.5, -1.0], {
      rot: [0.12, 0, 0],
      bevel: 0.24,
    });
    autocannon(b, torso, zone, [side * 2.35, 5.65, -1.1], 1.05);
  }
  b.marker(torso, "muzzle_2", [-2.35, 5.65, -3.66]);
  b.marker(torso, "muzzle_3", [2.35, 5.65, -3.66]);
  // Tall red-tipped missile box over the left shoulder; a smaller one on the right.
  missilePod(b, torso, "left_torso", [-2.3, 8.55, 0.5], 3, 3, 0.44, "secondary");
  b.plate(torso, "left_torso", "accent", [0.14, 1.45, 1.6], [-3.05, 8.55, 0.5]);
  b.marker(torso, "muzzle_4", [-2.3, 8.55, -0.5]);
  missilePod(b, torso, "right_torso", [2.3, 8.1, 0.6], 2, 2, 0.42, "secondary");
  b.marker(torso, "muzzle_5", [2.3, 8.1, -0.4]);
  b.decal(torso, [-2.35, 6.5, -1.2], 0.9, [0.12, Math.PI, 0]);

  // Massive layered shoulders with red panels.
  const left = armShell(b, torso, {
    side: -1,
    pivot: [-4.0, 7.25, -0.05],
    k: 1.3,
    shoulder: 1.2,
    round: 0.3,
    trim: "accent",
  });
  b.marker(left, "muzzle_0", fistForearm(b, left, "left_arm", -2.6, 1.25, -1));
  const right = armShell(b, torso, {
    side: 1,
    pivot: [4.0, 7.25, -0.05],
    k: 1.3,
    shoulder: 1.2,
    round: 0.3,
    trim: "accent",
  });
  b.marker(right, "muzzle_1", cannonForearm(b, right, "right_arm", -2.9, 1.1, 1));

  b.markings(torso, {
    callsign: { pos: [0, 6.12, -1.5], width: 1.6, rot: [0.2, Math.PI, 0] },
    emblem: { pos: [2.35, 6.5, -1.2], size: 0.9, rot: [0.12, Math.PI, 0] },
  });
  return { ...leg, arms: { left_arm: left, right_arm: right }, spinners: [] };
}
