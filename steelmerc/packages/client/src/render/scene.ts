// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { blockTopAt, type Block, type MapDef } from "@steelmerc/shared";
import { buildScatter } from "./env/scatter";
import { buildSky, buildSkyline, type SkyLook } from "./env/sky";
import { buildWreck, type WreckView } from "./env/wrecks";
import {
  GROUND_TILE,
  basaltTexture,
  concreteTexture,
  containerTexture,
  fbm,
  groundTexture,
  hullTexture,
  paintedSteelTexture,
  rockTexture,
  superstructureTexture,
  waterNormals,
} from "./env/textures";

/** Small deterministic noise so the map looks the same every load. Render-only. */
function hash(x: number, z: number): number {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Per-map look. Everything here is render-only; the sim's map is unchanged. */
interface Look {
  sky: SkyLook;
  ground: "sand" | "gravel" | "ash";
  /** Large-scale ground tint patches (multiplied over the texture). */
  patches: [string, string];
  wet: string;
  rock: string;
  hemiSky: string;
  hemiGround: string;
  sun: string;
  sunDir: [number, number, number];
  water: string;
  shallow: string;
  fog: [number, number];
  /** Dirt or rubble heaped by a wreck's impact. */
  debris: string;
}

const LOOK: Record<string, Look> = {
  tide_flats: {
    sky: {
      zenith: "#7fa6c4",
      horizon: "#d4dcda",
      clouds: 0.45,
      cloudColor: "#f4f2ec",
      horizonKind: "dunes",
      farColor: "#9a9686",
    },
    ground: "sand",
    patches: ["#ffffff", "#c9c0a8"],
    wet: "#8c7a58",
    rock: "#8a8178",
    hemiSky: "#e8f2ff",
    hemiGround: "#a08a64",
    sun: "#fff1d6",
    sunDir: [-0.55, 0.62, 0.36],
    water: "#2f7f8c",
    shallow: "#6fb3ad",
    fog: [160, 1000],
    debris: "#c4ad80",
  },
  wreck_yard: {
    sky: {
      zenith: "#8796a3",
      horizon: "#c4c8c6",
      clouds: 0.75,
      cloudColor: "#c9ccce",
      horizonKind: "industry",
      farColor: "#5c636a",
    },
    ground: "gravel",
    patches: ["#ffffff", "#c2b49a"],
    wet: "#55524a",
    rock: "#6a665e",
    hemiSky: "#dfe6ee",
    hemiGround: "#6d6658",
    sun: "#ffe8c8",
    sunDir: [0.45, 0.55, -0.5],
    water: "#2c5359",
    shallow: "#4f7470",
    fog: [130, 900],
    debris: "#857e6e",
  },
  basalt_ridge: {
    sky: {
      zenith: "#9a8f86",
      horizon: "#d8c8b2",
      clouds: 0.35,
      cloudColor: "#e8dccb",
      horizonKind: "peaks",
      farColor: "#6a5e58",
    },
    ground: "ash",
    patches: ["#ffffff", "#b49a86"],
    wet: "#3a3836",
    rock: "#4a4950",
    hemiSky: "#f2e4d4",
    hemiGround: "#4a4038",
    sun: "#ffd9a8",
    sunDir: [-0.3, 0.45, -0.6],
    water: "#2d5f63",
    shallow: "#5c8c86",
    fog: [150, 950],
    debris: "#3c3a3c",
  },
};

const CONTAINER_COLORS = [
  "#a8432f",
  "#2f5f8a",
  "#c48a2a",
  "#3f6b45",
  "#7d7d7d",
  "#8a3a5a",
  "#d4d0c4",
];

/** Block skins: side and top texture, tile size in meters, and base tint. */
interface Skin {
  side: () => THREE.Texture;
  top: () => THREE.Texture;
  tile: number;
  topTile: number;
  tint: string;
  topTint?: string;
  metal?: number;
}
const SKINS: Record<string, Skin> = {
  hull: {
    side: hullTexture,
    top: hullTexture,
    tile: 12,
    topTile: 12,
    tint: "#ffffff",
    metal: 0.35,
  },
  hull_top: {
    side: superstructureTexture,
    top: paintedSteelTexture,
    tile: 12,
    topTile: 8,
    tint: "#d4cfc0",
    topTint: "#8a8478",
    metal: 0.2,
  },
  crane: {
    side: paintedSteelTexture,
    top: paintedSteelTexture,
    tile: 6,
    topTile: 6,
    tint: "#d8a227",
    metal: 0.3,
  },
  crane_span: {
    side: paintedSteelTexture,
    top: paintedSteelTexture,
    tile: 6,
    topTile: 6,
    tint: "#d8a227",
    metal: 0.3,
  },
  basalt: {
    side: basaltTexture,
    top: () => groundTexture("ash"),
    tile: 14,
    topTile: 6,
    tint: "#8a8690",
    topTint: "#d0ccc6",
  },
  ramp: { side: concreteTexture, top: concreteTexture, tile: 8, topTile: 8, tint: "#8a8580" },
  roof: {
    side: basaltTexture,
    top: () => groundTexture("ash"),
    tile: 14,
    topTile: 6,
    tint: "#7a7680",
    topTint: "#d0ccc6",
  },
  wall: { side: concreteTexture, top: concreteTexture, tile: 8, topTile: 8, tint: "#8a8680" },
};

export interface MapView {
  water: THREE.Mesh[];
  /** Color of the dust mechs kick up. */
  dust: string;
  update(time: number): void;
  /** Real-time sun shadows on or off (the adaptive quality step turns them off on slow machines). */
  setShadows(on: boolean): void;
  dispose(): void;
}

/** Sun shadows cover this many meters around the camera's focus. */
const SHADOW_SPAN = 260;
const SHADOW_MAP = 2048;

/**
 * A block as geometry: a box whose top follows the block's (possibly sloped) surface, with
 * world-scale UVs (so textures keep their size on every block), split into side and top groups,
 * and vertex colors: the block's tint, darker near the ground.
 */
function blockGeometry(
  b: Block,
  y0: number,
  y1: number | null,
  skin: Skin,
  tint: THREE.Color,
  container = false,
): THREE.BufferGeometry {
  const height = (y1 ?? b.h) - y0;
  const hSeg = height > 8 ? 3 : 1;
  const geo = new THREE.BoxGeometry(b.w, 1, b.d, 1, hSeg, Math.max(1, Math.round(b.d / 20)));
  const p = geo.getAttribute("position");
  for (let i = 0; i < p.count; i++) {
    const top = Math.max(y1 ?? blockTopAt(b, p.getZ(i)), y0 + 0.05);
    p.setY(i, y0 + (p.getY(i) + 0.5) * (top - y0));
  }
  geo.computeVertexNormals();
  const n = geo.getAttribute("normal");
  const uv = geo.getAttribute("uv");
  const colors = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const ax = Math.abs(n.getX(i));
    const ay = Math.abs(n.getY(i));
    const s = ay > 0.5 ? skin.topTile : skin.tile;
    if (ay > 0.5) uv.setXY(i, x / s, z / s);
    else if (container) uv.setXY(i, (ax > 0.5 ? z : x) / 6, (y - y0) / Math.max(0.1, height));
    else uv.setXY(i, (ax > 0.5 ? z : x) / s, y / s);
    // Grime near the ground and on the lower third.
    const grime =
      ay > 0.5 ? 1 : 0.72 + 0.28 * Math.min(1, Math.max(0, (y - 0.2) / Math.max(4, height / 3)));
    c.copy(
      ay > 0.5 && skin.topTint && !container ? new THREE.Color(skin.topTint) : tint,
    ).multiplyScalar(grime);
    colors.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  // BoxGeometry groups: +x, −x, +y, −y, +z, −z. Material 1 is the top skin.
  for (const g of geo.groups) g.materialIndex = g.materialIndex === 2 ? 1 : 0;
  return geo;
}

/** Ground material: the texture sampled at two scales and blended, so it doesn't visibly repeat. */
function groundMaterial(tex: THREE.Texture): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ map: tex, vertexColors: true, roughness: 0.97 });
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      /* glsl */ `
      #ifdef USE_MAP
        vec4 tA = texture2D(map, vMapUv);
        vec4 tB = texture2D(map, vMapUv * 0.29 + vec2(0.37, 0.71));
        vec4 tC = texture2D(map, vMapUv * 0.071 + vec2(0.13, 0.52));
        diffuseColor *= tA * 0.45 + tB * 0.35 + tC * 0.2;
      #endif`,
    );
  };
  return m;
}

export function buildMap(scene: THREE.Scene, map: MapDef): MapView {
  const look = LOOK[map.id] ?? LOOK.tide_flats!;
  const group = new THREE.Group();
  scene.add(group);
  const horizon = new THREE.Color(look.sky.horizon);
  scene.background = horizon;
  scene.fog = new THREE.Fog(horizon, look.fog[0], look.fog[1]);

  // Lights: sky fill, and a sun whose shadow box follows the camera.
  group.add(new THREE.HemisphereLight(look.hemiSky, look.hemiGround, 1.05));
  const sunDir = new THREE.Vector3(...look.sunDir).normalize();
  const sun = new THREE.DirectionalLight(look.sun, 2.1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(SHADOW_MAP, SHADOW_MAP);
  const sc = sun.shadow.camera;
  sc.left = sc.bottom = -SHADOW_SPAN / 2;
  sc.right = sc.top = SHADOW_SPAN / 2;
  sc.near = 10;
  sc.far = 900;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.6;
  group.add(sun, sun.target);

  // Sky dome, clouds and a distant skyline.
  const sky = buildSky(look.sky, sunDir);
  const skyline = buildSkyline(look.sky, map.id.length * 31 + 5);
  group.add(sky, skyline);

  // Ground: flat (the sim is flat), textured, with large tint patches and wet sand near water.
  const groundSize = map.size + 1600;
  const seg = 220;
  const groundGeo = new THREE.PlaneGeometry(groundSize, groundSize, seg, seg);
  groundGeo.rotateX(-Math.PI / 2);
  const tile = GROUND_TILE[look.ground]!;
  const guv = groundGeo.getAttribute("uv");
  const pos = groundGeo.getAttribute("position");
  for (let i = 0; i < guv.count; i++) guv.setXY(i, pos.getX(i) / tile, pos.getZ(i) / tile);
  const colors = new Float32Array(pos.count * 3);
  const patchA = new THREE.Color(look.patches[0]);
  const patchB = new THREE.Color(look.patches[1]);
  const wet = new THREE.Color(look.wet);
  const macro = fbm(900 + map.id.length, 4, 4);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const u = (x / groundSize + 0.5) % 1;
    const v = (z / groundSize + 0.5) % 1;
    c.copy(patchA).lerp(patchB, Math.min(1, Math.max(0, (macro(u, v) - 0.4) * 2.2)));
    let near = 0;
    for (const w of map.water) {
      const d = Math.hypot(x - w.x, z - w.z) - w.radius;
      near = Math.max(near, 1 - Math.min(1, Math.max(0, d / 22)));
    }
    c.lerp(wet, near * 0.55);
    const outside = Math.max(Math.abs(x), Math.abs(z)) > map.size / 2 ? 0.88 : 1;
    c.multiplyScalar(outside * (0.96 + hash(Math.round(x), Math.round(z)) * 0.06));
    colors.set([c.r, c.g, c.b], i * 3);
  }
  groundGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const ground = new THREE.Mesh(groundGeo, groundMaterial(groundTexture(look.ground)));
  ground.receiveShadow = true;
  group.add(ground);

  // Map edge marker posts: striped hazard buoys.
  const postGeo = new THREE.CylinderGeometry(0.6, 0.8, 8, 8);
  const postMat = new THREE.MeshStandardMaterial({
    color: "#b8452c",
    roughness: 0.6,
    metalness: 0.2,
  });
  const half = map.size / 2;
  const postSpots: [number, number][] = [];
  for (let t = -half; t <= half; t += 50)
    postSpots.push([t, -half], [t, half], [-half, t], [half, t]);
  const posts = new THREE.InstancedMesh(postGeo, postMat, postSpots.length);
  const m4 = new THREE.Matrix4();
  postSpots.forEach(([x, z], i) => posts.setMatrixAt(i, m4.makeTranslation(x, 4, z)));
  posts.castShadow = true;
  group.add(posts);

  // Water: rippling normals, deeper color toward the middle, a foam line at the shore.
  const water: THREE.Mesh[] = [];
  const normals = waterNormals();
  const deep = new THREE.Color(look.water);
  const shallow = new THREE.Color(look.shallow);
  for (const [k, w] of map.water.entries()) {
    const geo = new THREE.RingGeometry(0, w.radius, 64, 6);
    const wp = geo.getAttribute("position");
    const wc = new Float32Array(wp.count * 3);
    for (let i = 0; i < wp.count; i++) {
      const t = Math.hypot(wp.getX(i), wp.getY(i)) / w.radius;
      c.copy(deep).lerp(shallow, Math.pow(t, 3));
      wc.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(wc, 3));
    const nTex = normals.clone();
    nTex.repeat.set(w.radius / 9, w.radius / 9);
    nTex.offset.set(k * 0.37, k * 0.21);
    const m = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.86,
        roughness: 0.08,
        metalness: 0.15,
        normalMap: nTex,
        normalScale: new THREE.Vector2(0.6, 0.6),
      }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(w.x, 0.05, w.z);
    m.receiveShadow = true;
    group.add(m);
    water.push(m);

    // Foam: a thin, broken ring at the waterline.
    const fg = new THREE.RingGeometry(w.radius - 1.6, w.radius + 0.8, 96, 2);
    const fp = fg.getAttribute("position");
    const fc = new Float32Array(fp.count * 4);
    for (let i = 0; i < fp.count; i++) {
      const r = Math.hypot(fp.getX(i), fp.getY(i));
      const a = Math.atan2(fp.getY(i), fp.getX(i));
      const edge = r > w.radius + 0.4 || r < w.radius - 1.2 ? 0 : 1;
      const broken = 0.45 + 0.55 * Math.max(0, Math.sin(a * 23 + k) * Math.sin(a * 7.3 + k * 2));
      fc.set([1, 1, 1, edge * broken * 0.75], i * 4);
    }
    fg.setAttribute("color", new THREE.BufferAttribute(fc, 4));
    const foam = new THREE.Mesh(
      fg,
      new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, depthWrite: false }),
    );
    foam.rotation.x = -Math.PI / 2;
    foam.position.set(w.x, 0.07, w.z);
    group.add(foam);
  }

  // Rocks: weathered columns that fill the cylinder colliders, with world-scale texture,
  // strata, and (on the coast) a dark wet band and weed at the base.
  const rockMat = new THREE.MeshStandardMaterial({
    color: look.rock,
    map: rockTexture(),
    vertexColors: true,
    flatShading: true,
    roughness: 0.95,
  });
  const coastal = map.id === "tide_flats";
  const algae = new THREE.Color("#4a5a3a");
  map.rocks.forEach((r, i) => {
    const segs = 9 + Math.floor(hash(i, 1) * 5);
    const geo = new THREE.CylinderGeometry(r.radius * 0.8, r.radius, r.height, segs, 6);
    const rn = fbm(300 + i, 4, 3);
    const p = geo.getAttribute("position");
    const uv = geo.getAttribute("uv");
    const ruv = new Float32Array(p.count * 2);
    const rc = new Float32Array(p.count * 3);
    const tint = 0.9 + hash(i, 2) * 0.2;
    // The cylinder's caps: index ranges in groups 1 and 2.
    const cap = new Set<number>();
    const idx = geo.getIndex()!;
    for (const g of geo.groups.slice(1))
      for (let k = g.start; k < g.start + g.count; k++) cap.add(idx.getX(k));
    for (let k = 0; k < p.count; k++) {
      const x = p.getX(k);
      const y = p.getY(k);
      const z = p.getZ(k);
      const a = Math.atan2(z, x) / (Math.PI * 2) + 0.5;
      const t = (y + r.height / 2) / r.height;
      const f = 0.82 + rn(a, t * 0.5) * 0.3;
      p.setX(k, x * f);
      p.setZ(k, z * f);
      if (t > 0.99)
        p.setY(k, y - (rn(a, 0.9) * Math.min(2, r.height * 0.15) * Math.hypot(x, z)) / r.radius);
      if (cap.has(k)) ruv.set([x / 6, z / 6], k * 2);
      else ruv.set([(uv.getX(k) * Math.PI * 2 * r.radius) / 8, (y + r.height / 2) / 8], k * 2);
      c.setScalar(tint);
      if (coastal && y + r.height / 2 < 1.6) c.lerp(algae, 0.7);
      else if (coastal && y + r.height / 2 < 2.6) c.multiplyScalar(0.75);
      rc.set([c.r, c.g, c.b], k * 3);
    }
    geo.setAttribute("uv", new THREE.BufferAttribute(ruv, 2));
    geo.setAttribute("color", new THREE.BufferAttribute(rc, 3));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, rockMat);
    m.position.set(r.x, r.height / 2, r.z);
    m.rotation.y = hash(i, 3) * Math.PI * 2;
    m.castShadow = m.receiveShadow = true;
    group.add(m);
  });

  // Blocks: hulls, containers, cranes, basalt cliffs, ramps, tunnel roofs, each with its skin.
  const mats = new Map<string, THREE.MeshStandardMaterial[]>();
  const skinMats = (style: string, skin: Skin) => {
    let m = mats.get(style);
    if (!m) {
      const make = (tex: THREE.Texture) =>
        new THREE.MeshStandardMaterial({
          map: tex,
          vertexColors: true,
          roughness: 0.85,
          metalness: skin.metal ?? 0.05,
        });
      m = [make(skin.side()), make(skin.top())];
      mats.set(style, m);
    }
    return m;
  };
  const containerSkin: Skin = {
    side: containerTexture,
    top: containerTexture,
    tile: 6,
    topTile: 6,
    tint: "#ffffff",
    metal: 0.3,
  };
  map.blocks.forEach((b, i) => {
    if (b.style === "wreck") return; // drawn by the wreck model below
    const place = (geo: THREE.BufferGeometry, style: string, skin: Skin) => {
      const m = new THREE.Mesh(geo, skinMats(style, skin));
      m.position.set(b.x, 0, b.z);
      m.rotation.y = b.yaw;
      m.castShadow = m.receiveShadow = true;
      group.add(m);
    };
    if (b.style === "container") {
      // One box per level so stacks read as stacked containers, each its own color.
      const levels = Math.max(1, Math.round(b.h / 6.5));
      for (let l = 0; l < levels; l++) {
        const tint = new THREE.Color(
          CONTAINER_COLORS[Math.floor(hash(i, l) * CONTAINER_COLORS.length)]!,
        ).offsetHSL(0, (hash(l, i) - 0.5) * 0.1, (hash(i + 7, l) - 0.5) * 0.08);
        const y0 = l * (b.h / levels) + 0.15;
        const y1 = (l + 1) * (b.h / levels) - 0.15;
        place(blockGeometry(b, y0, y1, containerSkin, tint, true), "container", containerSkin);
      }
      return;
    }
    const skin = SKINS[b.style] ?? SKINS.wall!;
    const tint = new THREE.Color(skin.tint).multiplyScalar(0.92 + hash(i, 9) * 0.16);
    place(blockGeometry(b, b.y0 ?? 0, null, skin, tint), b.style, skin);
  });

  // The crashed ship near the middle of the map.
  let wreck: WreckView | null = null;
  if (map.wreck) {
    wreck = buildWreck(map.wreck, look.debris);
    group.add(wreck.group);
  }

  // Set dressing.
  group.add(buildScatter(map, true));

  // Each frame (before the shadow pass): keep the sky around the camera and the sun's shadow
  // box on the ground in front of it, snapped to shadow texels so edges don't shimmer.
  const fwd = new THREE.Vector3();
  const focus = new THREE.Vector3();
  const texel = SHADOW_SPAN / SHADOW_MAP;
  const prevHook = scene.onBeforeRender;
  scene.onBeforeRender = (_r, _s, camera) => {
    sky.position.copy(camera.position);
    skyline.position.set(camera.position.x, 0, camera.position.z);
    camera.getWorldDirection(fwd);
    fwd.y = 0;
    if (fwd.lengthSq() > 1e-6) fwd.normalize();
    focus.copy(camera.position).addScaledVector(fwd, SHADOW_SPAN * 0.3);
    focus.set(Math.round(focus.x / texel) * texel, 0, Math.round(focus.z / texel) * texel);
    sun.target.position.copy(focus);
    sun.position.copy(focus).addScaledVector(sunDir, 500);
    sun.target.updateMatrixWorld();
  };

  return {
    water,
    dust: look.debris,
    update(time: number) {
      wreck?.update(time);
      (sky.material as THREE.ShaderMaterial).uniforms.time!.value = time;
      for (const [i, m] of water.entries()) {
        const mat = m.material as THREE.MeshStandardMaterial;
        mat.normalMap!.offset.set(i * 0.37 + time * 0.011, i * 0.21 + time * 0.007);
      }
    },
    setShadows(on: boolean) {
      sun.castShadow = on;
    },
    dispose() {
      scene.onBeforeRender = prevHook;
      group.removeFromParent();
      group.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.InstancedMesh) {
          o.geometry.dispose();
          const ms = Array.isArray(o.material) ? o.material : [o.material];
          // Textures are cached across maps; only clones (water normals) are freed here.
          for (const mat of ms) {
            if (mat instanceof THREE.MeshStandardMaterial && water.includes(o as THREE.Mesh))
              mat.normalMap?.dispose();
            mat.dispose();
          }
        }
      });
    },
  };
}
