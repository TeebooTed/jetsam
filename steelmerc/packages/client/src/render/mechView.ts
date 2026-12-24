// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { ZONE_IDS, getMechDef, heatCapacity, type MechState, type ZoneId } from "@steelmerc/shared";
import { SuitBuilder, type SuitPaint } from "./suits/builder";
import { buildFromModel, hasSuitModel, type SuitParts } from "./suits/gltf";
import { SUITS, type SuitDef } from "./suits";
import type { SuitRig } from "./suits/parts";
import { Exhaust } from "./exhaust";
import { Gait, type Footfall, type LegGeometry, type Vec } from "./gait";

/** Beyond this camera distance suits draw their merged far version, m. */
const FAR_LOD_DISTANCE = 90;

/** How far a kneecap slides in toward the knee per radian of bend, m. */
const KNEECAP_PULL = 0.32;

const lerpAngle = (a: number, b: number, t: number): number =>
  a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;

/** Where the simulation has a suit and what it is doing. */
export interface SuitPose {
  pos: Vec;
  grounded: boolean;
  jetting: boolean;
  /** Ground height near the suit at a point. */
  groundAt: (x: number, z: number) => number;
  /** Destroyed legs: [left, right]. */
  lost: readonly [boolean, boolean];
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
  private spin = 0;
  private spinSpeed = 0;
  readonly gait: Gait;
  private exhaust: Exhaust | null = null;
  /** How far a crouched standing pose lowers the hips, m. */
  private standDrop = 0;
  /** Distance covered on the showroom's treadmill, m. */
  private treadmill = 0;
  private qLean = new THREE.Quaternion();
  private qYaw = new THREE.Quaternion();
  private qLegs = new THREE.Quaternion();
  private euler = new THREE.Euler();
  private pivot = new THREE.Vector3();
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
    this.legs.rotation.order = "YXZ";
    for (const h of this.rig.hips) h.rotation.order = "ZXY"; // sideways, then the swing
    this.gait = new Gait(this.measureLegs(), getMechDef(def.id).tons);
    if (def.jets) {
      this.exhaust = new Exhaust(def.jets, def.paint.glow);
      this.exhaust.root.scale.setScalar(1 / this.body.scale.x);
      this.torso.add(this.exhaust.root);
    }
  }

  /** Leg proportions in meters, read from the model in its standing pose. */
  private measureLegs(): [LegGeometry, LegGeometry] {
    const k = this.body.scale.x;
    const r = this.rig;
    const rest = r.rest ?? { hip: 0, knee: 0, lean: 0 };
    const at = (o: THREE.Object3D) => o.getWorldPosition(new THREE.Vector3());
    this.root.updateMatrixWorld(true);
    const legs = r.hips.map((hip, i) => {
      const ankle = at(r.ankles[i]!);
      const foot = new THREE.Box3().setFromObject(r.ankles[i]!);
      const p = r.knees[i]!.position;
      const q = r.ankles[i]!.position;
      const h = at(hip);
      return {
        hip: { x: h.x, y: h.y, z: h.z },
        knee: { x: p.x * k, y: p.y * k, z: p.z * k },
        ankle: { x: q.x * k, y: q.y * k, z: q.z * k },
        home: { x: ankle.x, z: ankle.z },
        ankleHeight: ankle.y - foot.min.y,
        toe: (ankle.z - foot.min.z) * 0.92,
        heel: (foot.max.z - ankle.z) * 0.9,
        straight: ankle.y,
      };
    });
    if (r.rest) {
      for (const h of r.hips) h.rotation.x = rest.hip;
      for (const n of r.knees) n.rotation.x = rest.knee;
      this.root.updateMatrixWorld(true);
      legs.forEach((l, i) => {
        const a = at(r.ankles[i]!);
        l.home = { x: a.x, z: a.z };
        this.standDrop = Math.min(this.standDrop, l.straight - a.y);
      });
      for (const l of legs) l.hip.y += this.standDrop;
    }
    return legs as [LegGeometry & { straight: number }, LegGeometry & { straight: number }];
  }

  fired(): void {
    this.spinSpeed = 28;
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

  /** Showroom: walk on the spot, facing the way the suit's root does. */
  walkInPlace(
    p: { speed: number; torsoYaw: number; pitch: number; heatFraction: number },
    dt: number,
  ): void {
    this.treadmill += p.speed * dt;
    this.pose(
      {
        ...p,
        pos: { x: 0, y: 0, z: -this.treadmill },
        legYaw: 0,
        grounded: true,
        jetting: false,
        groundAt: () => 0,
        lost: [false, false],
      },
      dt,
    );
  }

  /** Apply a pose. `dt` drives the steps, the suspension and the barrel spin. */
  pose(p: SuitPose, dt: number): void {
    const r = this.rig;
    const k = this.body.scale.x;
    const g = this.gait;
    g.update({ ...p, yaw: p.legYaw }, dt);

    // Hips, turning about their own center.
    const c = g.hipCenter;
    const up = this.tmp.set(0, 1, 0);
    this.legs.rotation.set(g.hips.pitch, p.legYaw + g.hips.yaw, g.hips.roll);
    this.qLegs.copy(this.legs.quaternion);
    this.pivot.set(0, c.y - this.standDrop, c.z).applyQuaternion(this.qLegs);
    this.legs.position
      .set(g.hips.x, c.y + g.hips.y, c.z)
      .applyAxisAngle(up, p.legYaw)
      .sub(this.pivot)
      .divideScalar(k);

    // Upper body: leans at the waist with the legs' motion while the torso aims on its own.
    this.qYaw.setFromAxisAngle(up, p.legYaw);
    this.qLean
      .copy(this.qYaw)
      .multiply(
        this.torso.quaternion.setFromEuler(this.euler.set(g.lean.pitch, 0, g.lean.roll, "YXZ")),
      )
      .multiply(this.qYaw.invert());
    const waist = (c.y - this.standDrop) * 1.04;
    this.pivot.set(0, waist, c.z).applyAxisAngle(up, p.legYaw);
    this.torso.position
      .set(g.hips.x * 0.7, g.hips.y + this.standDrop, 0)
      .applyAxisAngle(up, p.legYaw)
      .add(this.pivot)
      .sub(this.pivot.applyQuaternion(this.qLean))
      .divideScalar(k);
    this.torso.quaternion
      .setFromEuler(this.euler.set(r.rest?.lean ?? 0, p.torsoYaw, 0, "YXZ"))
      .premultiply(this.qLean);

    // The arms hold their aim while the body moves under them.
    this.tmp.set(-Math.sin(p.torsoYaw), 0, -Math.cos(p.torsoYaw)).applyQuaternion(this.qLean);
    const aim = p.pitch - Math.asin(THREE.MathUtils.clamp(this.tmp.y, -1, 1));
    r.arms.left_arm.rotation.x = aim;
    r.arms.right_arm.rotation.x = aim;
    for (const s of r.pauldrons ?? []) s.rotation.x = -p.pitch * 0.6;

    g.legs.forEach((l, i) => {
      const [hip, knee, ankle] = [r.hips[i]!, r.knees[i]!, r.ankles[i]!];
      hip.rotation.set(l.hipX, 0, l.hipZ);
      knee.rotation.x = l.kneeX;
      // Soles keep their own angle to the ground, whatever the leg above does.
      ankle.quaternion
        .copy(this.qLegs)
        .multiply(hip.quaternion)
        .multiply(knee.quaternion)
        .invert()
        .multiply(this.qYaw.setFromEuler(this.euler.set(l.footPitch, l.footYaw, 0, "YXZ")));
      // Plates that ride over a joint move only part of the way with it.
      const cap = r.kneecaps?.[i];
      if (cap) {
        // They also slide in toward the joint, or a deep bend leaves them hanging in front of it.
        const half = l.kneeX * 0.5;
        const pull = Math.min(1.2, Math.max(0, -l.kneeX)) * KNEECAP_PULL;
        cap.rotation.x = half;
        cap.position.set(0, -pull * Math.sin(half), pull * Math.cos(half)).add(knee.position);
      }
    });

    this.exhaust?.update(p.jetting, dt);

    // Heat vents glow from 40% heat up.
    const glow = Math.max(0, Math.min(1.6, (p.heatFraction - 0.4) / 0.6));
    for (const v of this.vents) v.emissiveIntensity = glow * 2.2;

    this.spin += this.spinSpeed * dt;
    this.spinSpeed = Math.max(0, this.spinSpeed - 20 * dt);
    for (const s of r.spinners) s.rotation.z = this.spin;
  }

  /** Ease the legs from wherever they were into the standing pose; `t` is this frame's share. */
  settleLegs(t: number): void {
    const r = this.rig;
    const joints = [...r.hips, ...r.knees, ...r.ankles, ...(r.kneecaps ?? [])];
    for (const j of joints) j.quaternion.slerp(this.qYaw.identity(), t);
    this.legs.position.lerp(this.pivot.set(0, 0, 0), t);
    this.legs.rotation.x *= 1 - t;
    this.legs.rotation.z *= 1 - t;
    this.torso.position.x *= 1 - t;
    this.exhaust?.update(false, t);
  }

  /** A point given relative to the upright suit, moved to where the drawn upper body has it. */
  asDrawn(p: Vec, torsoYaw: number): Vec {
    this.root.updateMatrixWorld(true);
    this.tmp.set(p.x, p.y, p.z).sub(this.root.position).divideScalar(this.body.scale.x);
    this.tmp.applyAxisAngle(this.pivot.set(0, 1, 0), -torsoYaw);
    if (this.rig.rest) this.tmp.applyAxisAngle(this.pivot.set(1, 0, 0), -this.rig.rest.lean);
    const w = this.torso.localToWorld(this.tmp);
    return { x: w.x, y: w.y, z: w.z };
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
      // The sun's shadow; suits don't receive it, and flames don't cast one.
      if (o instanceof THREE.Mesh) o.castShadow = o.name !== "flame";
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

  /** Feet that came down in the last update, for sound and dust. */
  get footfalls(): readonly Footfall[] {
    return this.suit.gait.footfalls;
  }

  /** How far the suit's own motion lifts or drops the pilot right now, m. */
  get bob(): number {
    return this.suit.gait.bob;
  }

  /** A muzzle position from the simulation, moved to the barrel as drawn. */
  asDrawn(p: Vec, torsoYaw: number): Vec {
    return this.suit.asDrawn(p, torsoYaw);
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

  update(
    prev: MechState,
    curr: MechState,
    alpha: number,
    frameDt: number,
    groundAt: (x: number, z: number) => number,
  ): void {
    const x = prev.pos.x + (curr.pos.x - prev.pos.x) * alpha;
    const y = prev.pos.y + (curr.pos.y - prev.pos.y) * alpha;
    const z = prev.pos.z + (curr.pos.z - prev.pos.z) * alpha;
    const def = getMechDef(curr.defId);
    const groundY = groundAt(x, z);

    this.root.position.set(x, y, z);
    if (!curr.destroyed) {
      this.suit.pose(
        {
          pos: { x, y, z },
          grounded: curr.grounded,
          jetting: curr.jetting,
          groundAt,
          lost: [curr.zones.left_leg.structure <= 0, curr.zones.right_leg.structure <= 0],
          legYaw: lerpAngle(prev.legYaw, curr.legYaw, alpha),
          torsoYaw: lerpAngle(prev.legYaw + prev.torsoTwist, curr.legYaw + curr.torsoTwist, alpha),
          pitch: prev.torsoPitch + (curr.torsoPitch - prev.torsoPitch) * alpha,
          heatFraction: curr.heat / heatCapacity(def.heatSinks),
        },
        frameDt,
      );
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
      this.suit.settleLegs(Math.min(1, frameDt * 6));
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
