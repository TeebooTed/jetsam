// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type * as THREE from "three";
import type { SuitBuilder } from "./builder";
import {
  armShell,
  autocannon,
  domeHead,
  fistForearm,
  legs,
  missilePod,
  rifleForearm,
  type SuitRig,
} from "./parts";

/**
 * Corsair (medium), after the concept sheet: upright all-rounder in light-grey armor with blue
 * shoulders, chest and shins and orange stripes; a blue domed helmet with a glowing visor and
 * antenna; "07" on the right pauldron; a big boxy rifle on the right arm and a fist on the left.
 * Weapons follow game-design.md: pulse lasers in the rifle and on the left forearm, an autocannon
 * on the right chest and a missile pod on the left shoulder. Fits the shared Corsair hit boxes.
 */
export function buildCorsair(b: SuitBuilder, legRoot: THREE.Group, torso: THREE.Group): SuitRig {
  const leg = legs(b, legRoot, {
    hipX: 1.25,
    hipY: 4.9,
    k: 1,
    armorTone: "secondary",
    guardTone: "primary",
    discs: true,
  });

  // Waist and abdomen ribs.
  b.cyl(torso, "center_torso", "dark", 0.75, 0.75, [0, 5.4, 0.05], "y", { seg: 16 });
  for (let i = 0; i < 3; i++)
    b.plate(torso, "center_torso", "metal", [1.45, 0.16, 1.15], [0, 5.18 + i * 0.24, 0.05]);
  // Chest: blue barrel with a light chest plate, orange stripes and a vent grille.
  b.plate(torso, "center_torso", "primary", [2.3, 2.3, 2.1], [0, 6.45, 0.05], {
    taper: [1.14, 1.05],
    bevel: 0.2,
  });
  b.plate(torso, "center_torso", "secondary", [1.6, 1.25, 0.32], [0, 6.85, -1.1], {
    rot: [0.14, 0, 0],
    taper: [1.1, 1],
    bevel: 0.25,
  });
  for (const t of [-1, 1])
    b.plate(torso, "center_torso", "accent", [0.16, 1.0, 0.06], [t * 0.62, 6.85, -1.28], {
      rot: [0.14, 0, 0],
    });
  b.plate(torso, "center_torso", "dark", [1.0, 0.45, 0.12], [0, 6.1, -1.12], { rot: [0.05, 0, 0] });
  for (let i = 0; i < 3; i++)
    b.plate(torso, "center_torso", "metal", [0.95, 0.06, 0.1], [0, 5.96 + i * 0.13, -1.18]);
  b.plate(torso, "center_torso", "primary", [1.6, 0.6, 0.3], [0, 5.65, -1.0], {
    rot: [-0.2, 0, 0],
    bevel: 0.3,
  });
  // Collar, neck, backpack with heat vents.
  b.plate(torso, "center_torso", "dark", [1.8, 0.45, 1.5], [0, 7.72, 0.05]);
  b.cyl(torso, "center_torso", "metal", 0.4, 0.45, [0, 7.98, -0.2], "y");
  b.plate(torso, "center_torso", "dark", [1.9, 1.9, 0.9], [0, 6.6, 1.45], { bevel: 0.2 });
  b.plate(torso, "center_torso", "primary", [2.0, 0.3, 1.0], [0, 7.62, 1.45]);
  b.vent(torso, "center_torso", [1.4, 1.0], [0, 6.65, 1.93], "back", 5);

  // Side torsos.
  for (const side of [-1, 1] as const) {
    const zone = side < 0 ? "left_torso" : "right_torso";
    b.plate(torso, zone, "primary", [1.55, 2.2, 1.9], [side * 1.95, 6.3, 0.1], {
      taper: [1.08, 1],
      bevel: 0.2,
    });
    b.plate(torso, zone, "secondary", [1.25, 1.1, 0.3], [side * 1.95, 6.5, -0.92], {
      rot: [0.1, 0, 0],
      bevel: 0.3,
    });
    b.plate(torso, zone, "dark", [1.35, 0.14, 1.95], [side * 1.95, 5.55, 0.1]);
    b.vent(torso, zone, [0.9, 0.7], [side * 1.95, 6.4, 1.07], "back", 3);
  }
  missilePod(b, torso, "left_torso", [-1.95, 8.2, 0.05], 2, 3, 0.42);
  b.marker(torso, "muzzle_3", [-1.95, 8.2, -0.95]);
  autocannon(b, torso, "right_torso", [1.95, 6.95, -0.85], 1, false);
  b.marker(torso, "muzzle_2", [1.95, 6.95, -3.3]);

  domeHead(b, torso, { c: [0, 8.45, -0.4], r: 0.85, shell: "primary", trim: "secondary" });

  // Left arm: armored forearm and fist, with a compact laser on the outside.
  const left = armShell(b, torso, {
    side: -1,
    pivot: [-3.35, 7.1, -0.2],
    k: 1,
    shoulder: 1.08,
    round: 0.24,
  });
  b.marker(left, "muzzle_0", fistForearm(b, left, "left_arm", -2.0, 1, -1));
  // Right arm: the big rifle (pulse laser), "07" on the pauldron.
  const right = armShell(b, torso, {
    side: 1,
    pivot: [3.35, 7.1, -0.2],
    k: 1,
    shoulder: 1.12,
    round: 0.24,
  });
  b.marker(right, "muzzle_1", rifleForearm(b, right, "right_arm", -2.35, 1, 1));
  b.decal(right, [1.0, 0.36, 0], 0.8, [0, Math.PI / 2, -0.18]);

  b.markings(torso, {
    callsign: { pos: [0, 5.68, -1.17], width: 1.3, rot: [-0.2, Math.PI, 0] },
    emblem: { pos: [-1.95, 6.5, -1.09], size: 0.75, rot: [0.1, Math.PI, 0] },
  });
  return { ...leg, arms: { left_arm: left, right_arm: right }, spinners: [] };
}
