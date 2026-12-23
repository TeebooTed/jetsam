// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type * as THREE from "three";
import type { SuitBuilder } from "./builder";
import {
  armShell,
  autocannon,
  beamForearm,
  domeHead,
  legs,
  missilePod,
  rotaryForearm,
  scattergun,
  type SuitRig,
} from "./parts";

/**
 * Breakwater (heavy), after the concept sheet: a bulky brawler in olive armor with orange
 * hazard stripes; huge rounded shoulders; a small green domed helmet set low between them; twin
 * racks standing on the shoulders; "03" on the chest; heavy legs with round knee discs; a rotary
 * cannon arm. Weapons follow game-design.md: beam cannon on the right arm, rotary autocannon on
 * the left arm and another on the left torso, a rack on each shoulder, a scattergun in the chest.
 */
export function buildBreakwater(b: SuitBuilder, legRoot: THREE.Group, torso: THREE.Group): SuitRig {
  const k = 1.28;
  const leg = legs(b, legRoot, {
    hipX: 1.45,
    hipY: 4.7,
    k,
    thighShare: 0.5,
    skirts: true,
    discs: true,
  });

  b.cyl(torso, "center_torso", "dark", 0.95, 0.8, [0, 5.3, 0.05], "y", { seg: 18 });
  b.plate(torso, "center_torso", "primary", [2.8, 2.5, 2.4], [0, 6.45, 0.1], {
    taper: [1.12, 1.05],
    bevel: 0.26,
  });
  b.plate(torso, "center_torso", "secondary", [2.2, 1.4, 0.4], [0, 6.75, -1.2], {
    rot: [0.1, 0, 0],
    bevel: 0.26,
  });
  for (const x of [-0.7, -0.25])
    b.plate(torso, "center_torso", "accent", [0.3, 1.1, 0.06], [x, 6.75, -1.42], {
      rot: [0.1, 0, 0],
    });
  scattergun(b, torso, "center_torso", [0, 5.6, -1.15], 1);
  b.marker(torso, "muzzle_5", [0, 5.6, -2.8]);
  b.plate(torso, "center_torso", "dark", [2.2, 0.6, 1.9], [0, 7.8, 0.1], { bevel: 0.2 });
  b.plate(torso, "center_torso", "dark", [2.4, 2.2, 1.1], [0, 6.6, 1.65], { bevel: 0.22 });
  b.vent(torso, "center_torso", [1.8, 1.2], [0, 6.6, 2.22], "back", 6);

  for (const side of [-1, 1] as const) {
    const zone = side < 0 ? "left_torso" : "right_torso";
    b.plate(torso, zone, "primary", [1.6, 2.3, 2.1], [side * 2.15, 6.3, 0.15], {
      taper: [1.06, 1],
      bevel: 0.26,
    });
    b.plate(torso, zone, "secondary", [1.35, 1.2, 0.32], [side * 2.15, 6.45, -0.98], {
      rot: [0.1, 0, 0],
      bevel: 0.3,
    });
    // Racks standing on the shoulders, like the sheet's twin stacks.
    missilePod(b, torso, zone, [side * 2.0, 8.25, 0.45], 2, 2, 0.46, "primary");
    b.plate(torso, zone, "accent", [0.12, 1.0, 1.5], [side * 2.55, 8.25, 0.45]);
  }
  b.marker(torso, "muzzle_3", [2.0, 8.25, -0.55]);
  b.marker(torso, "muzzle_4", [-2.0, 8.25, -0.55]);
  autocannon(b, torso, "left_torso", [-2.15, 5.7, -1.0], 1);
  b.marker(torso, "muzzle_2", [-2.15, 5.7, -3.45]);
  b.decal(torso, [0.55, 6.85, -1.42], 0.8, [0.1, Math.PI, 0]);

  // Small helmet sunk between the shoulders.
  domeHead(b, torso, {
    c: [0, 8.05, -0.55],
    r: 0.74,
    shell: "primary",
    trim: "secondary",
    visor: 0.75,
    crest: null,
  });
  b.plate(torso, "center_torso", "primary", [2.0, 0.55, 1.3], [0, 7.95, 0.25], {
    taper: [0.9, 0.9],
    bevel: 0.3,
  });

  // Huge rounded shoulders.
  const left = armShell(b, torso, {
    side: -1,
    pivot: [-3.55, 7.2, -0.1],
    k: 1.15,
    shoulder: 1.38,
    round: 0.46,
  });
  const spin = rotaryForearm(b, left, { zone: "left_arm", k: 1.15, y: -2.6, side: -1 });
  b.marker(left, "muzzle_1", [0, -2.66, -3.9]);
  const right = armShell(b, torso, {
    side: 1,
    pivot: [3.55, 7.2, -0.1],
    k: 1.15,
    shoulder: 1.38,
    round: 0.46,
  });
  beamForearm(b, right, { zone: "right_arm", k: 1.05, y: -2.6, side: 1 });
  b.marker(right, "muzzle_0", [0, -2.65, -4.34]);
  b.decal(left, [-1.38, 0.38, 0], 0.7, [0, -Math.PI / 2, 0.18]);

  b.markings(torso, {
    callsign: { pos: [0.05, 6.12, -1.43], width: 1.5, rot: [0.1, Math.PI, 0] },
    emblem: { pos: [2.15, 6.45, -1.17], size: 0.85, rot: [0.1, Math.PI, 0] },
  });
  return { ...leg, arms: { left_arm: left, right_arm: right }, spinners: [spin] };
}
