// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import type { Projectile, SimEvent, Vec3, WeaponId } from "@steelmerc/shared";

interface Beam {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
}
interface Flash {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  grow: number;
}

const BEAM_STYLE: Partial<Record<WeaponId, { color: string; width: number; life: number }>> = {
  pulse_laser: { color: "#7dffcf", width: 0.18, life: 0.09 },
  beam_cannon: { color: "#7fb8ff", width: 0.5, life: 0.25 },
  scattergun: { color: "#ffd27a", width: 0.06, life: 0.06 },
};

/** Tracers, projectile meshes, muzzle flashes and impacts. Purely visual. */
export class Effects {
  private beams: Beam[] = [];
  private flashes: Flash[] = [];
  private projectiles = new Map<number, THREE.Object3D>();
  private beamGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true)
    .rotateX(Math.PI / 2)
    .translate(0, 0, 0.5);
  private flashGeo = new THREE.IcosahedronGeometry(1, 0);
  private shellGeo = new THREE.BoxGeometry(0.25, 0.25, 2.5);
  private missileGeo = new THREE.ConeGeometry(0.22, 1.4, 6).rotateX(Math.PI / 2);
  private trailGeo = new THREE.BoxGeometry(0.25, 0.25, 3).translate(0, 0, -2);
  private shellMat = new THREE.MeshBasicMaterial({ color: "#ffe27a" });
  private missileMat = new THREE.MeshBasicMaterial({ color: "#d9d9d9" });
  private trailMat = new THREE.MeshBasicMaterial({
    color: "#ff9a3c",
    transparent: true,
    opacity: 0.9,
  });

  constructor(private scene: THREE.Scene) {}

  private additive(color: string): THREE.MeshBasicMaterial {
    return new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }

  beam(from: Vec3, to: Vec3, weapon: WeaponId): void {
    const style = BEAM_STYLE[weapon];
    if (!style) return;
    const a = new THREE.Vector3(from.x, from.y, from.z);
    const b = new THREE.Vector3(to.x, to.y, to.z);
    const mesh = new THREE.Mesh(this.beamGeo, this.additive(style.color));
    mesh.position.copy(a);
    mesh.lookAt(b);
    mesh.scale.set(style.width, style.width, a.distanceTo(b));
    this.scene.add(mesh);
    this.beams.push({ mesh, life: style.life, maxLife: style.life });
  }

  flash(p: Vec3, color: string, size: number, life: number, grow = 2): void {
    const mesh = new THREE.Mesh(this.flashGeo, this.additive(color));
    mesh.position.set(p.x, p.y, p.z);
    mesh.scale.setScalar(size);
    this.scene.add(mesh);
    this.flashes.push({ mesh, life, maxLife: life, grow });
  }

  onEvents(events: readonly SimEvent[], positionOf: (mechId: string) => Vec3 | null): void {
    for (const e of events) {
      switch (e.type) {
        case "shot":
          this.beam(e.from, e.to, e.weapon);
          this.flash(e.from, e.weapon === "missile_rack" ? "#ffb060" : "#fff3c0", 0.5, 0.06, 1.5);
          break;
        case "charge":
          {
            const p = positionOf(e.mechId);
            if (p) this.flash({ x: p.x, y: p.y + 5, z: p.z }, "#6fa8ff", 0.3, 1.0, 3);
          }
          break;
        case "hit":
          this.flash(
            e.point,
            e.weapon === "missile_rack" ? "#ff8a3c" : "#ffd080",
            e.weapon === "missile_rack" ? 1.4 : 0.7,
            0.18,
            2.5,
          );
          break;
        case "impact":
          this.flash(e.point, "#e8d3a0", e.weapon === "missile_rack" ? 1.6 : 0.6, 0.25, 2);
          break;
        case "mech_destroyed": {
          const p = positionOf(e.mechId);
          if (p) {
            this.flash({ x: p.x, y: p.y + 6, z: p.z }, "#ffb050", 4, 0.9, 3);
            this.flash({ x: p.x, y: p.y + 4, z: p.z }, "#ff6a2a", 3, 1.4, 2);
          }
          break;
        }
        default:
          break;
      }
    }
  }

  syncProjectiles(list: readonly Projectile[]): void {
    const seen = new Set<number>();
    for (const p of list) {
      seen.add(p.id);
      let obj = this.projectiles.get(p.id);
      if (!obj) {
        if (p.weapon === "missile_rack") {
          obj = new THREE.Group();
          obj.add(new THREE.Mesh(this.missileGeo, this.missileMat));
          const trail = new THREE.Mesh(this.trailGeo, this.trailMat);
          obj.add(trail);
        } else {
          obj = new THREE.Mesh(this.shellGeo, this.shellMat);
        }
        this.scene.add(obj);
        this.projectiles.set(p.id, obj);
      }
      obj.position.set(p.pos.x, p.pos.y, p.pos.z);
      obj.lookAt(p.pos.x + p.dir.x, p.pos.y + p.dir.y, p.pos.z + p.dir.z);
    }
    for (const [id, obj] of this.projectiles) {
      if (!seen.has(id)) {
        this.scene.remove(obj);
        this.projectiles.delete(id);
      }
    }
  }

  update(dt: number): void {
    this.beams = this.beams.filter((b) => {
      b.life -= dt;
      const mat = b.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, b.life / b.maxLife);
      if (b.life <= 0) {
        this.scene.remove(b.mesh);
        mat.dispose();
        return false;
      }
      return true;
    });
    this.flashes = this.flashes.filter((f) => {
      f.life -= dt;
      const k = Math.max(0, f.life / f.maxLife);
      const mat = f.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = k;
      f.mesh.scale.multiplyScalar(1 + f.grow * dt);
      if (f.life <= 0) {
        this.scene.remove(f.mesh);
        mat.dispose();
        return false;
      }
      return true;
    });
  }
}
