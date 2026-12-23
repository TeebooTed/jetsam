// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type * as THREE from "three";
import type { SuitBuilder } from "./builder";
import {
  armShell,
  domeHead,
  fistForearm,
  legs,
  missilePod,
  rifleForearm,
  type SuitRig,
} from "./parts";

/**
 * Gull (light), after the concept sheet: a slim scout crouched low and leaning forward on
 * clawed feet; dark gunmetal frame with white plates and yellow stripes; a dark domed helmet
 * with yellow stripes and a blue visor; two tall fins swept back from the shoulders; a long
 * rifle on the left arm. Weapons follow game-design.md: pulse lasers in the rifle and on the right
 * forearm, and a small missile rack behind the right shoulder.
 */
export function buildGull(b: SuitBuilder, legRoot: THREE.Group, torso: THREE.Group): SuitRig {
  const k = 0.72;
  const leg = legs(b, legRoot, {
    hipX: 1.0,
    hipY: 4.9,
    k,
    thighShare: 0.48,
    armorTone: "secondary",
    guardTone: "primary",
    discs: true,
    claws: true,
  });

  b.cyl(torso, "center_torso", "dark", 0.55, 0.8, [0, 5.4, 0.1], "y");
  for (let i = 0; i < 4; i++)
    b.plate(torso, "center_torso", "metal", [1.05, 0.13, 0.9], [0, 5.12 + i * 0.2, 0.1]);
  // Slim raked chest: dark core, white plate, yellow stripes.
  b.plate(torso, "center_torso", "primary", [1.75, 2.0, 1.7], [0, 6.45, 0.1], {
    taper: [1.18, 1.05],
    shear: -0.25,
    bevel: 0.22,
  });
  b.plate(torso, "center_torso", "secondary", [1.4, 1.15, 0.3], [0, 6.75, -0.95], {
    rot: [0.28, 0, 0],
    taper: [1.1, 1],
    bevel: 0.3,
  });
  for (const t of [-1, 1])
    b.plate(torso, "center_torso", "accent", [0.12, 1.0, 0.06], [t * 0.48, 6.75, -1.13], {
      rot: [0.28, 0, 0],
    });
  b.plate(torso, "center_torso", "dark", [1.3, 0.4, 1.2], [0, 7.6, 0.1]);
  b.plate(torso, "center_torso", "dark", [1.3, 1.4, 0.7], [0, 6.6, 1.2], { bevel: 0.2 });
  b.vent(torso, "center_torso", [0.9, 0.8], [0, 6.6, 1.57], "back", 4);
  // Two tall fins swept back from the shoulders, white with yellow tips.
  for (const t of [-1, 1]) {
    b.plate(torso, "center_torso", "secondary", [0.12, 2.8, 0.9], [t * 0.75, 8.6, 1.35], {
      rot: [-0.45, 0, t * 0.16],
      taper: [1, 0.35],
    });
    b.plate(torso, "center_torso", "accent", [0.13, 0.7, 0.42], [t * 0.86, 9.75, 1.95], {
      rot: [-0.45, 0, t * 0.16],
      taper: [1, 0.5],
    });
    b.plate(torso, "center_torso", "dark", [0.3, 0.5, 0.5], [t * 0.7, 7.35, 1.0]);
  }
  // Slim side torsos with yellow edge stripes.
  for (const side of [-1, 1] as const) {
    const zone = side < 0 ? "left_torso" : "right_torso";
    b.plate(torso, zone, "secondary", [1.1, 1.8, 1.5], [side * 1.6, 6.4, 0.1], {
      taper: [1.1, 1],
      shear: -0.15,
      bevel: 0.25,
    });
    b.plate(torso, zone, "accent", [0.1, 1.3, 1.2], [side * 2.16, 6.4, 0.05]);
    b.plate(torso, zone, "dark", [1.0, 0.12, 1.55], [side * 1.6, 5.6, 0.1]);
  }
  missilePod(b, torso, "right_torso", [1.65, 7.8, 0.6], 1, 3, 0.36, "primary");
  b.marker(torso, "muzzle_2", [1.65, 7.8, -0.4]);

  domeHead(b, torso, {
    c: [0, 8.2, -0.55],
    r: 0.68,
    shell: "primary",
    trim: "secondary",
    crest: "accent",
    visor: 0.7,
  });
  for (const t of [-0.22, 0.22])
    b.plate(torso, "head", "accent", [0.1, 0.12, 1.25], [t, 8.72, -0.5], { rot: [-0.15, 0, 0] });

  // Left arm: the long rifle. Right arm: hanging forearm and hand with a compact laser.
  const left = armShell(b, torso, {
    side: -1,
    pivot: [-2.75, 7.0, -0.1],
    k,
    shoulder: 1.05,
    round: 0.3,
  });
  b.marker(left, "muzzle_0", rifleForearm(b, left, "left_arm", -2.35 * k, k, -1, 1.35));
  const right = armShell(b, torso, {
    side: 1,
    pivot: [2.75, 7.0, -0.1],
    k,
    shoulder: 1.05,
    round: 0.3,
  });
  b.marker(right, "muzzle_1", fistForearm(b, right, "right_arm", -2.0 * k, k, 1));

  b.markings(torso, {
    callsign: { pos: [0, 5.62, -0.92], width: 1.2, rot: [0, Math.PI, 0] },
    emblem: { pos: [-2.17, 6.4, 0.05], size: 0.7, rot: [0, -Math.PI / 2, 0] },
  });
  // Crouched, leaning stance from the sheet.
  return {
    ...leg,
    arms: { left_arm: left, right_arm: right },
    spinners: [],
    rest: { hip: 0.42, knee: -0.85, lean: -0.14 },
  };
}
