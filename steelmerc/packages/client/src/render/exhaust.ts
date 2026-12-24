// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";

/** Jump jet flames: a white-hot core inside a longer colored plume, one pair per nozzle. */
export class Exhaust {
  readonly root = new THREE.Group();
  private plumes: THREE.Group[] = [];
  private power = 0;
  private time = 0;

  constructor(nozzles: readonly (readonly [number, number, number])[], color: string) {
    const plume = flame(0.26, 0.4, 3.6, color, 0.6, THREE.NormalBlending);
    const core = flame(0.15, 0.2, 1.9, "#d8f0ff", 0.9, THREE.AdditiveBlending);
    for (const [x, y, z] of nozzles) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.rotation.x = -0.3; // down and a little back
      for (const f of [plume, core]) {
        const mesh = new THREE.Mesh(f.geo, f.mat);
        mesh.name = "flame";
        g.add(mesh);
      }
      this.plumes.push(g);
      this.root.add(g);
    }
    this.root.visible = false;
  }

  update(on: boolean, dt: number): void {
    this.time += dt;
    // Jets light fast and die away a little slower.
    this.power += ((on ? 1 : 0) - this.power) * (1 - Math.exp(-dt / (on ? 0.05 : 0.12)));
    this.root.visible = this.power > 0.02;
    this.plumes.forEach((g, i) => {
      const flicker = 0.9 + 0.1 * Math.sin(this.time * 71 + i * 2.1) * Math.sin(this.time * 43 + i);
      g.scale.set(0.6 + 0.4 * this.power, this.power * flicker, 0.6 + 0.4 * this.power);
    });
  }
}

/** A cone pointing down from the nozzle that fades out along its length. */
function flame(
  top: number,
  belly: number,
  length: number,
  color: string,
  opacity: number,
  blending: THREE.Blending,
) {
  const points = [
    [top, 0],
    [belly, -0.18],
    [belly * 0.7, -0.5],
    [belly * 0.3, -0.8],
    [0.01, -1],
  ].map(([r, y]) => new THREE.Vector2(r, y! * length));
  const geo = new THREE.LatheGeometry(points, 14);
  const pos = geo.getAttribute("position");
  const c = new THREE.Color(color);
  const colors = new Float32Array(pos.count * 4);
  for (let i = 0; i < pos.count; i++) {
    const k = Math.max(0, 1 + pos.getY(i) / length) ** 1.6;
    colors.set([c.r, c.g, c.b, k], i * 4);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 4));
  const mat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity,
    blending,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
  });
  return { geo, mat };
}
