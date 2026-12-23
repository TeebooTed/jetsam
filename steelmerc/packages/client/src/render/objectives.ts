// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { OBJECTIVE_RADIUS, type MapDef, type ObjectiveState } from "@steelmerc/shared";

const COLORS = {
  friend: new THREE.Color("#3aa6ff"),
  foe: new THREE.Color("#ff5a3c"),
  neutral: new THREE.Color("#e8e2cc"),
};

/** Team battle capture points: a ground ring and a beacon colored by who holds it. */
export class ObjectiveViews {
  private items: { ring: THREE.Mesh; fill: THREE.Mesh; beacon: THREE.Mesh; light: THREE.Mesh }[] =
    [];

  constructor(scene: THREE.Scene, map: MapDef) {
    for (const o of map.objectives) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(OBJECTIVE_RADIUS - 1.2, OBJECTIVE_RADIUS, 72),
        new THREE.MeshBasicMaterial({ color: COLORS.neutral, transparent: true, opacity: 0.8 }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(o.x, 0.08, o.z);
      const fill = new THREE.Mesh(
        new THREE.CircleGeometry(OBJECTIVE_RADIUS - 1.2, 72),
        new THREE.MeshBasicMaterial({
          color: COLORS.neutral,
          transparent: true,
          opacity: 0.08,
          depthWrite: false,
        }),
      );
      fill.rotation.x = -Math.PI / 2;
      fill.position.set(o.x, 0.07, o.z);
      const beacon = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.9, 22, 8),
        new THREE.MeshStandardMaterial({ color: "#2b2e33", metalness: 0.7, roughness: 0.4 }),
      );
      beacon.position.set(o.x, 11, o.z);
      const light = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.8),
        new THREE.MeshBasicMaterial({ color: COLORS.neutral }),
      );
      light.position.set(o.x, 24, o.z);
      scene.add(ring, fill, beacon, light);
      this.items.push({ ring, fill, beacon, light });
    }
  }

  update(states: readonly ObjectiveState[], myTeam: 0 | 1 | null, time: number): void {
    states.forEach((s, i) => {
      const it = this.items[i];
      if (!it) return;
      const side = (t: 0 | 1 | null) => (t === null ? "neutral" : t === myTeam ? "friend" : "foe");
      const owner = side(s.owner);
      const leaning = s.progress === 0 ? "neutral" : side(s.progress > 0 ? 0 : 1);
      (it.ring.material as THREE.MeshBasicMaterial).color.copy(COLORS[owner]);
      (it.light.material as THREE.MeshBasicMaterial).color.copy(COLORS[owner]);
      const fm = it.fill.material as THREE.MeshBasicMaterial;
      fm.color.copy(COLORS[leaning]);
      fm.opacity = 0.05 + Math.abs(s.progress) * 0.15;
      it.light.rotation.y = time * 1.5;
      it.light.position.y = 24 + Math.sin(time * 2 + i) * 0.6;
    });
  }
}
