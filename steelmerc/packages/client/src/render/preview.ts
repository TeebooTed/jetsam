// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import type { MechId, PaintScheme } from "@steelmerc/shared";
import { Suit } from "./mechView";
import { SUITS, type SuitPaint } from "./suits";

/** A saved paint scheme as suit paint (glow, tips and number stay the suit's own). */
export function paintFromScheme(mech: MechId, s: PaintScheme): SuitPaint {
  return {
    ...SUITS[mech].paint,
    primary: s.primary,
    secondary: s.secondary,
    accent: s.accent,
    pattern: s.pattern,
    callsign: s.callsign,
    emblem: s.emblem,
  };
}

const WALK_SPEED = 5; // m/s

/** Hangar preview: one suit on a turntable in a small studio. Rendered on the main canvas. */
export class HangarPreview {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(32, 1, 0.5, 300);
  private suit: Suit | null = null;
  private key = "";
  private yaw = 0.5;
  private walk = false;

  constructor() {
    this.scene.background = new THREE.Color("#0f1418");
    this.scene.fog = new THREE.Fog("#0f1418", 45, 110);
    this.scene.add(new THREE.HemisphereLight("#dfe8f5", "#2a2520", 0.9));
    const key = new THREE.DirectionalLight("#fff2dc", 2.2);
    key.position.set(-20, 30, -25);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight("#9cc8ff", 1.3);
    rim.position.set(25, 15, 30);
    this.scene.add(rim);
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(9, 48),
      new THREE.MeshStandardMaterial({ color: "#1d242a", roughness: 0.85, metalness: 0.3 }),
    );
    floor.rotation.x = -Math.PI / 2;
    this.scene.add(floor);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(8.6, 9, 64),
      new THREE.MeshBasicMaterial({ color: "#3aa6ff" }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    this.scene.add(ring);
  }

  show(mech: MechId, paint: SuitPaint): void {
    const key = JSON.stringify([mech, paint]);
    if (key === this.key) return;
    this.key = key;
    this.suit?.dispose();
    this.suit = new Suit(SUITS[mech], paint);
    this.scene.add(this.suit.root);
  }

  setWalk(on: boolean): void {
    this.walk = on;
  }

  render(renderer: THREE.WebGLRenderer, dt: number): void {
    if (!this.suit) return;
    this.yaw += dt * 0.35;
    const s = this.suit.def.scale;
    this.suit.root.rotation.y = this.yaw; // the turntable carries the feet round with it
    this.suit.walkInPlace(
      { speed: this.walk ? WALK_SPEED : 0, torsoYaw: 0, pitch: 0, heatFraction: 0 },
      dt,
    );
    // Frame the suit on the right two-thirds of the screen (the panel covers the left).
    const aspect = renderer.domElement.clientWidth / renderer.domElement.clientHeight;
    this.camera.aspect = aspect;
    this.camera.setViewOffset(1000 * aspect, 1000, -170 * aspect, 0, 1000 * aspect, 1000);
    this.camera.position.set(0, 7.5 * s, -27 * s);
    this.camera.lookAt(0, 5.2 * s, 0);
    this.camera.updateProjectionMatrix();
    renderer.render(this.scene, this.camera);
  }
}
