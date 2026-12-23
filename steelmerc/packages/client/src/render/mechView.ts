// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import {
  ZONE_IDS,
  getMechDef,
  heatCapacity,
  legsLost,
  type MechState,
  type ZoneId,
} from "@steelmerc/shared";
import { SuitBuilder, type SuitPaint } from "./suits/builder";
import { buildFromModel, hasSuitModel, type SuitParts } from "./suits/gltf";
import { SUITS, type SuitDef } from "./suits";
import type { SuitRig } from "./suits/parts";

/** Beyond this camera distance suits draw their merged far version, m. */
const FAR_LOD_DISTANCE = 90;

const lerpAngle = (a: number, b: number, t: number): number =>
  a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;

/** Pose inputs for a suit, so the showroom can animate suits without a simulation. */
export interface SuitPose {
  speed: number;
  grounded: boolean;
  legYaw: number;
  torsoYaw: number;
  pitch: number;
  heatFraction: number;
}

/** A built suit: geometry, materials and an animation rig. */
export class Suit {
  readonly root = new THREE.Group();
  readonly body = new THREE.Group();
  readonly legs = new THREE.Group();
  readonly torso = new THREE.Group();
  readonly rig: SuitRig;
  readonly zoneMaterials: Map<ZoneId, THREE.MeshStandardMaterial[]>;
  readonly meshCount: number;
  private vents: THREE.MeshStandardMaterial[];
  private near: THREE.Object3D[];
  private farMeshes: THREE.Object3D[];
  private decals: THREE.Mesh[];
  readonly farMaterial: THREE.MeshStandardMaterial | null;
  private isFar = false;
  private walkPhase = 0;
  private spin = 0;
  private spinSpeed = 0;
  /** Lowest sole height with straight legs, in body space; poses keep the feet there. */
  private restSole = 0;
  private tmp = new THREE.Vector3();
  /** True when this suit comes from an authored model rather than the coded build. */
  readonly fromModel: boolean;

  constructor(
    readonly def: SuitDef,
    paint: SuitPaint = def.paint,
  ) {
    this.root.add(this.body);
    this.body.add(this.legs, this.torso);
    this.body.scale.setScalar(def.scale);
    this.legs.name = "legs";
    this.torso.name = "torso";
    this.torso.rotation.order = "YXZ"; // yaw, then the rest-pose lean
    let parts: SuitParts;
    this.fromModel = hasSuitModel(def.id);
    if (this.fromModel) {
      this.body.scale.setScalar(1); // authored models are in real meters
      parts = buildFromModel(def.id, paint, this.legs, this.torso);
    } else {
      const b = new SuitBuilder(paint);
      const rig = def.build(b, this.legs, this.torso);
      const { meshCount, near, far, decals } = b.finish();
      parts = {
        rig,
        meshCount,
        near,
        far,
        decals,
        farMaterial: b.farMaterial,
        zoneMaterials: b.zoneMaterials,
        vents: b.ventMaterials,
      };
    }
    this.rig = parts.rig;
    this.meshCount = parts.meshCount;
    this.near = parts.near;
    this.farMeshes = parts.far;
    this.decals = parts.decals;
    this.farMaterial = parts.farMaterial;
    this.zoneMaterials = parts.zoneMaterials;
    this.vents = parts.vents;
    this.restSole = this.soleHeight();
  }

  /** Lowest ankle height in body space (feet hang the same distance below every ankle). */
  private soleHeight(): number {
    this.body.updateMatrixWorld(true);
    return Math.min(
      ...this.rig.ankles.map((a) => {
        a.getWorldPosition(this.tmp);
        return this.body.worldToLocal(this.tmp).y;
      }),
    );
  }

  fired(): void {
    this.spinSpeed = 28;
  }

  /** Sole height for the current joint angles, ignoring any drop already applied. */
  private soleHeightWith(..._joints: THREE.Object3D[]): number {
    const y = this.legs.position.y;
    this.legs.position.y = 0;
    const h = this.soleHeight();
    this.legs.position.y = y;
    return h;
  }

  /** Switch between the detailed suit and the merged far version. */
  setFar(far: boolean): void {
    if (this.farMeshes.length === 0) far = false; // no far version: always draw the detailed suit
    if (far === this.isFar) return;
    this.isFar = far;
    for (const m of this.near) m.visible = !far;
    for (const m of this.decals) m.visible = !far;
    for (const m of this.farMeshes) m.visible = far;
  }

  dispose(): void {
    this.root.removeFromParent();
    this.root.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) m.dispose();
      }
    });
  }

  /** Apply a pose. `dt` drives the walk cycle and barrel spin. */
  pose(p: SuitPose, dt: number, legsGone = 0): void {
    const r = this.rig;
    this.legs.rotation.y = p.legYaw;
    this.torso.rotation.y = p.torsoYaw;
    r.arms.left_arm.rotation.x = p.pitch;
    r.arms.right_arm.rotation.x = p.pitch;

    const stride = 5.5 * this.def.scale;
    this.walkPhase += (p.speed * dt * Math.PI * 2) / stride;
    const amount = p.grounded ? Math.min(1, Math.abs(p.speed) / 8) : 0;
    const ph = this.walkPhase;
    const swing = Math.sin(ph) * 0.42 * amount;
    const [hl, hr] = r.hips;
    const [kl, kr] = r.knees;
    const [al, ar] = r.ankles;
    const rest = r.rest ?? { hip: 0, knee: 0, lean: 0 };
    if (p.grounded) {
      hl.rotation.x = rest.hip + swing;
      hr.rotation.x = rest.hip - swing;
      kl.rotation.x = rest.knee - Math.max(0, Math.sin(ph + 1.2)) * 0.65 * amount;
      kr.rotation.x = rest.knee - Math.max(0, -Math.sin(ph + 1.2)) * 0.65 * amount;
    } else {
      hl.rotation.x = hr.rotation.x = rest.hip - 0.3;
      kl.rotation.x = kr.rotation.x = rest.knee - 0.55;
    }
    // Plates that ride over a joint move only part of the way with it.
    if (r.kneecaps) {
      r.kneecaps[0].rotation.x = kl.rotation.x * 0.5;
      r.kneecaps[1].rotation.x = kr.rotation.x * 0.5;
    }
    for (const s of r.pauldrons ?? []) s.rotation.x = -p.pitch * 0.6;
    this.torso.rotation.x = rest.lean;
    // Keep the soles flat.
    al.rotation.x = -(hl.rotation.x + kl.rotation.x);
    ar.rotation.x = -(hr.rotation.x + kr.rotation.x);

    const bob = Math.abs(Math.cos(ph)) * 0.16 * amount;
    // Bent legs lower the hips: drop the whole suit so the lower foot stays on the ground.
    const drop = p.grounded ? this.restSole - this.soleHeightWith(hl, hr, kl, kr) : 0;
    this.legs.position.y = drop;
    this.torso.position.y = drop - bob - (legsGone === 1 ? 0.4 : 0);
    this.torso.rotation.z = Math.sin(ph) * 0.015 * amount;

    // Heat vents glow from 40% heat up.
    const glow = Math.max(0, Math.min(1.6, (p.heatFraction - 0.4) / 0.6));
    for (const v of this.vents) v.emissiveIntensity = glow * 2.2;

    this.spin += this.spinSpeed * dt;
    this.spinSpeed = Math.max(0, this.spinSpeed - 20 * dt);
    for (const s of r.spinners) s.rotation.z = this.spin;
  }
}

/** In-game view of one mech: suit + blob shadow + damage, hit flashes and wreck state. */
export class MechView {
  readonly root: THREE.Group;
  private suit: Suit;
  private flash = new Map<ZoneId, number>();
  private destroyedZones = new Set<ZoneId>();
  private wreckT = 0;
  private shadow: THREE.Mesh;
  private marker: THREE.Mesh;
  private team: "friend" | "foe" | null = null;

  constructor(
    readonly defId: string,
    paint: SuitPaint | null,
    scene: THREE.Scene,
  ) {
    const def = SUITS[defId as SuitDef["id"]];
    if (!def) throw new Error(`No suit for ${defId}`);
    this.suit = new Suit(def, paint ?? def.paint);
    this.root = this.suit.root;
    this.root.traverse((o) => {
      if (o instanceof THREE.Mesh) o.castShadow = true; // the sun's shadow; suits don't receive it
    });
    scene.add(this.root);

    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.2, // a soft contact shadow under the real sun shadow
      depthWrite: false,
    });
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(3.4 * def.scale, 24), shadowMat);
    this.shadow.rotation.x = -Math.PI / 2;
    scene.add(this.shadow);

    // Team marker: a chevron over the suit. Team membership never shows through paint.
    const chevron = new THREE.Shape();
    chevron.moveTo(-1.1, 0.9);
    chevron.lineTo(0, -0.3);
    chevron.lineTo(1.1, 0.9);
    chevron.lineTo(1.1, 0.3);
    chevron.lineTo(0, -0.9);
    chevron.lineTo(-1.1, 0.3);
    chevron.closePath();
    this.marker = new THREE.Mesh(
      new THREE.ShapeGeometry(chevron),
      new THREE.MeshBasicMaterial({
        color: "#3aa6ff",
        side: THREE.DoubleSide,
        depthTest: false,
        transparent: true,
        opacity: 0.85,
      }),
    );
    this.marker.renderOrder = 10;
    this.marker.visible = false;
    scene.add(this.marker);
  }

  /** Teammates get a blue chevron, opponents red; null hides it. */
  setTeam(team: "friend" | "foe" | null): void {
    if (team === this.team) return;
    this.team = team;
    this.marker.visible = team !== null;
    (this.marker.material as THREE.MeshBasicMaterial).color.set(
      team === "foe" ? "#ff5a3c" : "#3aa6ff",
    );
  }

  hit(zone: ZoneId): void {
    this.flash.set(zone, 0.12);
  }

  fired(): void {
    this.suit.fired();
  }

  setVisible(v: boolean): void {
    this.suit.body.visible = v;
  }

  /** Detailed up close, merged far away. */
  setLod(distance: number): void {
    this.suit.setFar(distance > FAR_LOD_DISTANCE);
  }

  dispose(): void {
    this.suit.dispose();
    this.marker.removeFromParent();
    this.marker.geometry.dispose();
    this.shadow.removeFromParent();
    this.shadow.geometry.dispose();
    (this.shadow.material as THREE.Material).dispose();
  }

  update(prev: MechState, curr: MechState, alpha: number, frameDt: number, groundY: number): void {
    const x = prev.pos.x + (curr.pos.x - prev.pos.x) * alpha;
    const y = prev.pos.y + (curr.pos.y - prev.pos.y) * alpha;
    const z = prev.pos.z + (curr.pos.z - prev.pos.z) * alpha;
    const def = getMechDef(curr.defId);
    const lost = legsLost(curr);

    this.root.position.set(x, lost >= 2 ? y - 2.2 : y, z);
    if (!curr.destroyed) {
      this.suit.pose(
        {
          speed: curr.speed,
          grounded: curr.grounded,
          legYaw: lerpAngle(prev.legYaw, curr.legYaw, alpha),
          torsoYaw: lerpAngle(prev.legYaw + prev.torsoTwist, curr.legYaw + curr.torsoTwist, alpha),
          pitch: prev.torsoPitch + (curr.torsoPitch - prev.torsoPitch) * alpha,
          heatFraction: curr.heat / heatCapacity(def.heatSinks),
        },
        frameDt,
        lost,
      );
      if (lost === 1)
        this.suit.torso.rotation.z = curr.zones.left_leg.structure <= 0 ? 0.08 : -0.08;
    }

    this.shadow.position.set(x, groundY + 0.06, z);
    this.marker.position.set(x, y + 13 * this.suit.def.scale, z);
    this.marker.rotation.y = performance.now() / 600;
    if (curr.destroyed) this.marker.visible = false;
    const air = Math.max(0, y - groundY);
    (this.shadow.material as THREE.MeshBasicMaterial).opacity = 0.32 / (1 + air * 0.08);
    this.shadow.scale.setScalar(1 + air * 0.02);

    for (const zone of ZONE_IDS) {
      const dead = curr.zones[zone].structure <= 0;
      if (dead && !this.destroyedZones.has(zone)) {
        this.destroyedZones.add(zone);
        if (zone === "left_arm" || zone === "right_arm") this.suit.rig.arms[zone].visible = false;
        else this.scorch(zone);
      }
      const f = this.flash.get(zone);
      if (f !== undefined && !dead) {
        const k = Math.max(0, f / 0.12);
        for (const m of this.suit.zoneMaterials.get(zone) ?? []) {
          const base = m.userData.baseEmissive as THREE.Color;
          if (
            m.userData.tone === "glow" ||
            m.userData.tone === "lens" ||
            m.userData.tone === "vent"
          )
            continue;
          m.emissive.setRGB(base.r + 1.0 * k, base.g + 0.45 * k, base.b + 0.1 * k);
          m.emissiveIntensity = 1;
        }
        if (f <= 0) this.flash.delete(zone);
        else this.flash.set(zone, f - frameDt);
      }
    }

    if (curr.destroyed) {
      if (this.wreckT === 0) {
        for (const zone of ZONE_IDS) this.scorch(zone);
        this.suit.farMaterial?.color.setScalar(0.2);
      }
      this.wreckT = Math.min(1, this.wreckT + frameDt * 0.9);
      const e = 1 - (1 - this.wreckT) ** 3;
      const t = this.suit.torso;
      t.rotation.x = e * 1.25;
      t.position.y = -e * 3.2 * this.suit.def.scale;
      t.position.z = e * 1.5;
      this.suit.rig.hips[0].rotation.x = this.suit.rig.hips[1].rotation.x = 0;
    }
  }

  /** Burned-out zone: dark, rough, lights off. */
  private scorch(zone: ZoneId): void {
    for (const m of this.suit.zoneMaterials.get(zone) ?? []) {
      m.color.multiplyScalar(0.18);
      m.roughness = 0.95;
      m.metalness = 0.2;
      m.emissive.set("#000000");
      m.emissiveIntensity = 0;
    }
  }
}
