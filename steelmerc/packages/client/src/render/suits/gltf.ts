// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { ZONE_IDS, type ZoneId } from "@steelmerc/shared";
import type { SuitPaint } from "./builder";
import { getSuitKit } from "./kit";
import { callsignTexture, emblemTexture } from "./markings";
import { makeNumberDecal } from "./textures";
import type { SuitRig } from "./parts";

/**
 * Authored suit models (docs/art-direction.md › Delivering suit models). A model listed in
 * /suits/manifest.json replaces that suit's coded build; anything missing or invalid falls back
 * to the coded suit, with the problems logged.
 */
const models = new Map<string, GLTF>();
const problems = new Map<string, string[]>();

export const REQUIRED_NODES = [
  "legs",
  "torso",
  "hip_L",
  "hip_R",
  "knee_L",
  "knee_R",
  "ankle_L",
  "ankle_R",
  "arm_L",
  "arm_R",
] as const;
export const REQUIRED_MATERIALS = ["primary", "secondary", "accent"] as const;

/** Check a loaded model against the delivery spec. Returns a list of problems (empty = usable). */
export function validateModel(gltf: GLTF): string[] {
  const out: string[] = [];
  const names = new Set<string>();
  const mats = new Set<string>();
  gltf.scene.traverse((o) => {
    names.add(o.name);
    if (o instanceof THREE.Mesh)
      for (const m of [o.material].flat()) mats.add((m as THREE.Material).name);
  });
  for (const n of REQUIRED_NODES) if (!names.has(n)) out.push(`missing node "${n}"`);
  for (const m of REQUIRED_MATERIALS) if (!mats.has(m)) out.push(`missing material "${m}"`);
  const box = new THREE.Box3().setFromObject(gltf.scene);
  const h = box.max.y - box.min.y;
  if (h < 4 || h > 16) out.push(`height ${h.toFixed(1)} m is outside 4–16 m (check units)`);
  let zoned = 0;
  gltf.scene.traverse((o) => {
    if (o instanceof THREE.Mesh && zoneOf(o)) zoned++;
  });
  if (zoned === 0) out.push("no meshes tagged with a damage zone");
  return out;
}

/** Load every model listed in /suits/manifest.json. Call once at startup; never throws. */
export async function preloadSuitModels(base = `${import.meta.env.BASE_URL}suits/`): Promise<void> {
  let list: string[] = [];
  try {
    const res = await fetch(`${base}manifest.json`);
    if (!res.ok) return;
    list = (await res.json()) as string[];
  } catch {
    return;
  }
  const loader = new GLTFLoader();
  await Promise.all(
    list.map(async (id) => {
      try {
        const gltf = await loader.loadAsync(`${base}${id}.glb`);
        const issues = validateModel(gltf);
        if (issues.length) {
          problems.set(id, issues);
          console.warn(`Suit model ${id}.glb not used: ${issues.join("; ")}`);
        } else models.set(id, gltf);
      } catch (e) {
        problems.set(id, [(e as Error).message]);
        console.warn(`Suit model ${id}.glb failed to load: ${(e as Error).message}`);
      }
    }),
  );
}

export function hasSuitModel(id: string): boolean {
  return models.has(id);
}

export function suitModelProblems(): Record<string, string[]> {
  return Object.fromEntries(problems);
}

/** A mesh's damage zone: extras.zone, else a zone name at the start of its or an ancestor's name. */
function zoneOf(o: THREE.Object3D): ZoneId | null {
  for (let n: THREE.Object3D | null = o; n; n = n.parent) {
    const z = (n.userData as { zone?: string }).zone;
    if (z && (ZONE_IDS as readonly string[]).includes(z)) return z as ZoneId;
    const hit = [...ZONE_IDS]
      .sort((a, b) => b.length - a.length)
      .find((id) => n!.name === id || n!.name.startsWith(`${id}_`));
    if (hit) return hit;
  }
  return null;
}

export interface SuitParts {
  rig: SuitRig;
  zoneMaterials: Map<ZoneId, THREE.MeshStandardMaterial[]>;
  near: THREE.Object3D[];
  far: THREE.Object3D[];
  decals: THREE.Mesh[];
  vents: THREE.MeshStandardMaterial[];
  farMaterial: THREE.MeshStandardMaterial | null;
  meshCount: number;
}

/** Build a suit from its authored model into the given legs/torso groups. */
export function buildFromModel(
  id: string,
  paint: SuitPaint,
  legs: THREE.Group,
  torso: THREE.Group,
): SuitParts {
  const gltf = models.get(id)!;
  const scene = gltf.scene.clone(true);
  // Index named nodes before the legs and torso are moved out of the scene.
  const byName = new Map<string, THREE.Object3D>();
  scene.traverse((o) => {
    if (o.name && !byName.has(o.name)) byName.set(o.name, o);
  });
  const find = (name: string) => byName.get(name)!;
  const legNode = find("legs");
  const torsoNode = find("torso");
  legs.add(legNode);
  torso.add(torsoNode);
  const { envMap } = getSuitKit();

  const zoneMaterials = new Map<ZoneId, THREE.MeshStandardMaterial[]>();
  const vents: THREE.MeshStandardMaterial[] = [];
  const near: THREE.Object3D[] = [];
  const far: THREE.Object3D[] = [];
  let meshCount = 0;
  const TONES = new Set([
    "primary",
    "secondary",
    "accent",
    "metal",
    "dark",
    "glow",
    "lens",
    "vent",
    "tip",
  ]);
  const paintColor: Record<string, string> = {
    primary: paint.primary,
    secondary: paint.pattern === "solid" ? paint.primary : paint.secondary,
    accent: paint.accent,
    glow: paint.glow,
    tip: paint.tip,
  };
  for (const root of [legNode, torsoNode]) {
    const all: THREE.Object3D[] = [];
    root.traverse((o) => all.push(o));
    all.forEach((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const zone = zoneOf(o) ?? "center_torso";
      const isFar = /_lod1$/.test(o.name) || /_lod1$/.test(o.parent?.name ?? "");
      if (isFar && !TONES.has((o.material as THREE.Material).name)) {
        // A far version without named tone materials can't take paint: keep the detailed suit instead.
        o.removeFromParent();
        return;
      }
      (isFar ? far : near).push(o);
      if (isFar) o.visible = false;
      meshCount++;
      const src = o.material as THREE.MeshStandardMaterial;
      const mat = (
        src.isMeshStandardMaterial
          ? src
          : new THREE.MeshStandardMaterial({
              color: (src as unknown as THREE.MeshBasicMaterial).color,
            })
      ).clone();
      mat.name = src.name;
      const tint = paintColor[src.name];
      if (tint) mat.color.set(tint);
      if (src.name === "glow") {
        mat.emissive.set(paint.glow);
        mat.emissiveIntensity = 2.2;
      }
      mat.envMap = envMap;
      mat.envMapIntensity = 0.65;
      mat.userData = {
        tone: src.name || "primary",
        baseColor: mat.color.clone(),
        baseEmissive: mat.emissive.clone(),
        baseEI: mat.emissiveIntensity,
      };
      if (src.name === "vent") {
        mat.emissive.set("#ff5a12");
        mat.emissiveIntensity = 0;
        vents.push(mat);
      }
      o.material = mat;
      const list = zoneMaterials.get(zone) ?? [];
      list.push(mat);
      zoneMaterials.set(zone, list);
    });
  }

  // Decals at the model's marker nodes (plane faces the marker's +z).
  const decals: THREE.Mesh[] = [];
  const decalAt = (marker: string, map: THREE.Texture | null, w: number, h: number) => {
    const node = byName.get(marker);
    if (!node || !map) return;
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({
        map,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        roughness: 0.7,
      }),
    );
    node.add(m);
    decals.push(m);
  };
  decalAt("decal_number", paint.number ? makeNumberDecal(paint.number) : null, 0.8, 0.8);
  decalAt("decal_callsign", paint.callsign ? callsignTexture(paint.callsign) : null, 1.4, 0.35);
  decalAt(
    "decal_emblem",
    paint.emblem ? emblemTexture(paint.emblem, paint.accent) : null,
    0.8,
    0.8,
  );

  const spinners: THREE.Group[] = [];
  for (const [name, o] of byName)
    if (name.startsWith("spin") && o instanceof THREE.Group) spinners.push(o);
  const g = (n: string) => find(n) as THREE.Group;
  const pair = (n: string): [THREE.Object3D, THREE.Object3D] | undefined => {
    const [l, r] = [byName.get(`${n}_L`), byName.get(`${n}_R`)];
    return l && r ? [l, r] : undefined;
  };
  return {
    rig: {
      hips: [g("hip_L"), g("hip_R")],
      knees: [g("knee_L"), g("knee_R")],
      ankles: [g("ankle_L"), g("ankle_R")],
      arms: { left_arm: g("arm_L"), right_arm: g("arm_R") },
      spinners,
      kneecaps: pair("kneecap"),
      pauldrons: pair("pauldron"),
    },
    zoneMaterials,
    near,
    far,
    decals,
    vents,
    farMaterial: null,
    meshCount,
  };
}
