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

interface Puff {
  sprite: THREE.Sprite;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  opacity: number;
}

/** Most dust puffs in the air at once; the oldest go first. */
const MAX_PUFFS = 90;

const BEAM_STYLE: Partial<Record<WeaponId, { color: string; width: number; life: number }>> = {
  pulse_laser: { color: "#7dffcf", width: 0.18, life: 0.09 },
  beam_cannon: { color: "#7fb8ff", width: 0.5, life: 0.25 },
  scattergun: { color: "#ffd27a", width: 0.06, life: 0.06 },
};

/** Tracers, projectile meshes, muzzle flashes and impacts. Purely visual. */
export class Effects {
  private beams: Beam[] = [];
  private flashes: Flash[] = [];
  private puffs: Puff[] = [];
  private puffMap = puffTexture();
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

  /** Dust thrown out around a foot that comes down; `force` runs from 0 to 1. */
  dust(p: Vec3, force: number, color: string): void {
    if (force < 0.12) return;
    const count = Math.round(3 + force * 9);
    for (let i = 0; i < count; i++) {
      const a = ((i + Math.random()) / count) * Math.PI * 2;
      const mat = new THREE.SpriteMaterial({
        map: this.puffMap,
        color,
        transparent: true,
        depthWrite: false,
        rotation: Math.random() * Math.PI * 2,
      });
      const sprite = new THREE.Sprite(mat);
      const out = 0.8 + force * 0.7;
      sprite.position.set(p.x + Math.cos(a) * out, p.y + 0.35, p.z + Math.sin(a) * out);
      sprite.scale.setScalar(0.9 + force * 1.3);
      this.scene.add(sprite);
      const speed = (1.5 + force * 6) * (0.7 + Math.random() * 0.6);
      const maxLife = 0.45 + force * 0.75;
      this.puffs.push({
        sprite,
        vel: new THREE.Vector3(Math.cos(a) * speed, 0.5 + force * 1.5, Math.sin(a) * speed),
        life: maxLife,
        maxLife,
        opacity: 0.25 + force * 0.35,
      });
    }
    while (this.puffs.length > MAX_PUFFS) this.dropPuff(this.puffs.shift()!);
  }

  private dropPuff(p: Puff): void {
    this.scene.remove(p.sprite);
    p.sprite.material.dispose();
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
    this.puffs = this.puffs.filter((p) => {
      p.life -= dt;
      if (p.life <= 0) {
        this.dropPuff(p);
        return false;
      }
      p.vel.multiplyScalar(Math.exp(-dt * 3.5)); // dust stops quickly in the air
      p.sprite.position.addScaledVector(p.vel, dt);
      p.sprite.scale.addScalar(dt * 2.2);
      p.sprite.material.opacity = p.opacity * (p.life / p.maxLife);
      return true;
    });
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

/** A soft round smudge. */
function puffTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,0.9)");
  grad.addColorStop(0.5, "rgba(255,255,255,0.45)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
