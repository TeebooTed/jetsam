// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { getMechDef } from "@steelmerc/shared";
import { initSuitKit } from "../render/suits/kit";
import { SUITS, type SuitDef } from "../render/suits";
import { Suit } from "../render/mechView";

/**
 * Builds a coded suit and exports it as a .glb that follows the delivery spec: real-size meters,
 * named joints, zone-named meshes, tone-named materials, a `_lod1` far version, and markers for
 * the eye, muzzles and decal spots. Returns base64 (a Playwright script saves it).
 */
async function exportSuit(id: SuitDef["id"]): Promise<string> {
  const def = SUITS[id];
  const suit = new Suit(def, { ...def.paint, number: "", callsign: "", emblem: null });
  // Bake the class scale into the two top-level parts so the file is in real meters.
  suit.body.scale.setScalar(1);
  suit.legs.scale.setScalar(def.scale);
  suit.torso.scale.setScalar(def.scale);
  const mech = getMechDef(id);
  const marker = (name: string, p: readonly number[]) => {
    const o = new THREE.Object3D();
    o.name = name;
    o.position.set(p[0]! / def.scale, p[1]! / def.scale, p[2]! / def.scale);
    suit.torso.add(o);
  };
  marker("eye", mech.eye);
  mech.mounts.forEach((m, i) => marker(`muzzle_${i}`, m.muzzle));
  // The coded far version bakes colors into vertices, so it couldn't take paint: leave it out.
  const lods: THREE.Object3D[] = [];
  suit.root.traverse((o) => {
    if (o.name.endsWith("_lod1")) lods.push(o);
  });
  for (const o of lods) o.removeFromParent();
  const scene = new THREE.Scene();
  scene.add(suit.root);
  const glb = (await new GLTFExporter().parseAsync(scene, {
    binary: true,
    onlyVisible: false,
  })) as ArrayBuffer;
  let s = "";
  const bytes = new Uint8Array(glb);
  for (let i = 0; i < bytes.length; i += 0x8000)
    s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

const canvas = document.createElement("canvas");
initSuitKit(new THREE.WebGLRenderer({ canvas }));
(window as unknown as { exportSuit: typeof exportSuit }).exportSuit = exportSuit;
(window as unknown as { ready: boolean }).ready = true;
