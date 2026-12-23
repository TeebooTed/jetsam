// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { makePanelMaps, type PanelMaps } from "./textures";

/**
 * Shared, load-once resources for mech suits: panel maps and a studio reflection map.
 * The reflection map is set per suit material, not on the scene, so the environment's
 * look is unchanged.
 */
export interface SuitKit {
  maps: PanelMaps;
  envMap: THREE.Texture;
}

let kit: SuitKit | null = null;

export function initSuitKit(renderer: THREE.WebGLRenderer): SuitKit {
  if (kit) return kit;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  kit = { maps: makePanelMaps(), envMap };
  return kit;
}

export function getSuitKit(): SuitKit {
  if (!kit) throw new Error("initSuitKit(renderer) must run before building suits");
  return kit;
}
