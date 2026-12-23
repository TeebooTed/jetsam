// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { ZoneId } from "@steelmerc/shared";
import { getSuitKit } from "./kit";
import { makeNumberDecal } from "./textures";
import type { Emblem } from "@steelmerc/shared";
import { applyPattern, callsignTexture, emblemTexture } from "./markings";

export type Tone =
  "primary" | "secondary" | "accent" | "metal" | "dark" | "glow" | "lens" | "vent" | "tip";

export interface SuitPaint {
  primary: string;
  secondary: string;
  accent: string;
  /** solid | split | stripes | camo (default split = as authored). */
  pattern?: "solid" | "split" | "stripes" | "camo";
  /** Painted on the torso; "" for none. */
  callsign?: string;
  emblem?: Emblem | null;
  /** Visor and joint lights. */
  glow: string;
  /** Missile warhead tips. */
  tip: string;
  /** Unit number painted on the armor, or "" for none. */
  number: string;
}

type V3 = [number, number, number];

export interface PlateOpts {
  rot?: V3;
  /** Width/depth scale at the top relative to the bottom: [x, z]. */
  taper?: [number, number];
  /** Shift the top forward/back along z (m). */
  shear?: number;
  /** Bevel radius as a fraction of the smallest side (default 0.14). */
  bevel?: number;
}

/** Meters covered by one repeat of the panel texture. */
const UV_METERS = 5;

/** Box-project UVs in part space so the panel texture keeps a constant scale on every part. */
function projectUVs(geo: THREE.BufferGeometry): void {
  const pos = geo.getAttribute("position");
  const nor = geo.getAttribute("normal");
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(nor.getX(i));
    const ny = Math.abs(nor.getY(i));
    const nz = Math.abs(nor.getZ(i));
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    let u: number;
    let v: number;
    if (nx >= ny && nx >= nz) [u, v] = [z, y];
    else if (ny >= nz) [u, v] = [x, z];
    else [u, v] = [x, y];
    uv[i * 2] = u / UV_METERS;
    uv[i * 2 + 1] = v / UV_METERS;
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
}

function clean(geo: THREE.BufferGeometry): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo;
  for (const name of Object.keys(g.attributes)) {
    if (name !== "position" && name !== "normal" && name !== "uv") g.deleteAttribute(name);
  }
  return g;
}

function placed(geo: THREE.BufferGeometry, pos: V3, rot?: V3): THREE.BufferGeometry {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(...pos),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...(rot ?? [0, 0, 0]))),
    new THREE.Vector3(1, 1, 1),
  );
  geo.applyMatrix4(m);
  return geo;
}

/**
 * Collects suit parts per (parent group, zone, tone), then merges each bucket into one mesh
 * so a detailed suit still costs only a few dozen draw calls.
 */
export class SuitBuilder {
  private buckets = new Map<THREE.Object3D, Map<string, THREE.BufferGeometry[]>>();
  private materials = new Map<string, THREE.MeshStandardMaterial>();
  readonly zoneMaterials = new Map<ZoneId, THREE.MeshStandardMaterial[]>();
  readonly ventMaterials: THREE.MeshStandardMaterial[] = [];
  readonly glowMaterials: THREE.MeshStandardMaterial[] = [];
  private decals: THREE.Mesh[] = [];

  constructor(readonly paint: SuitPaint) {}

  group(parent: THREE.Object3D, pos: V3 = [0, 0, 0]): THREE.Group {
    const g = new THREE.Group();
    g.position.set(...pos);
    parent.add(g);
    return g;
  }

  private add(parent: THREE.Object3D, zone: ZoneId, tone: Tone, geo: THREE.BufferGeometry): void {
    projectUVs(geo);
    const key = `${zone}|${tone}`;
    let byKey = this.buckets.get(parent);
    if (!byKey) {
      byKey = new Map();
      this.buckets.set(parent, byKey);
    }
    const list = byKey.get(key) ?? [];
    list.push(clean(geo));
    byKey.set(key, list);
  }

  /** Beveled armor plate, optionally tapered and sheared. */
  plate(
    parent: THREE.Object3D,
    zone: ZoneId,
    tone: Tone,
    size: V3,
    pos: V3,
    o: PlateOpts = {},
  ): void {
    const [w, h, d] = size;
    const r = Math.min(w, h, d) * (o.bevel ?? 0.14);
    const geo: THREE.BufferGeometry = new RoundedBoxGeometry(w, h, d, 1, r);
    if (o.taper || o.shear) {
      const [tx, tz] = o.taper ?? [1, 1];
      const p = geo.getAttribute("position");
      for (let i = 0; i < p.count; i++) {
        const t = p.getY(i) / h + 0.5; // 0 bottom … 1 top
        p.setX(i, p.getX(i) * (1 + (tx - 1) * t));
        p.setZ(i, p.getZ(i) * (1 + (tz - 1) * t) + (o.shear ?? 0) * t);
      }
      geo.computeVertexNormals();
    }
    this.add(parent, zone, tone, placed(geo, pos, o.rot));
  }

  /** Cylinder along an axis. */
  cyl(
    parent: THREE.Object3D,
    zone: ZoneId,
    tone: Tone,
    r: number,
    len: number,
    pos: V3,
    axis: "x" | "y" | "z" = "z",
    o: { rTop?: number; seg?: number; open?: boolean; theta?: [number, number] } = {},
  ): void {
    const geo = new THREE.CylinderGeometry(
      o.rTop ?? r,
      r,
      len,
      o.seg ?? 12,
      1,
      o.open ?? false,
      o.theta?.[0] ?? 0,
      o.theta?.[1] ?? Math.PI * 2,
    );
    const rot: V3 =
      axis === "x" ? [0, 0, Math.PI / 2] : axis === "z" ? [Math.PI / 2, 0, 0] : [0, 0, 0];
    this.add(parent, zone, tone, placed(geo, pos, rot));
  }

  sphere(
    parent: THREE.Object3D,
    zone: ZoneId,
    tone: Tone,
    r: number,
    pos: V3,
    scale: V3 = [1, 1, 1],
    rot?: V3,
  ): void {
    const geo = new THREE.SphereGeometry(r, 16, 10);
    geo.scale(...scale);
    this.add(parent, zone, tone, placed(geo, pos, rot));
  }

  /** Hydraulic piston between two points: wide sleeve on `a`, thin chrome rod to `b`. */
  piston(parent: THREE.Object3D, zone: ZoneId, a: V3, b: V3, r = 0.12): void {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    const len = dir.length();
    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize(),
    );
    const put = (geo: THREE.BufferGeometry, t0: number, t1: number) => {
      geo.translate(0, ((t0 + t1) / 2 - 0.5) * len, 0);
      geo.applyQuaternion(q);
      const mid = va.clone().add(vb).multiplyScalar(0.5);
      geo.translate(mid.x, mid.y, mid.z);
      return geo;
    };
    this.add(
      parent,
      zone,
      "dark",
      put(new THREE.CylinderGeometry(r * 1.6, r * 1.6, len * 0.55, 10), 0, 0.55),
    );
    this.add(parent, zone, "metal", put(new THREE.CylinderGeometry(r, r, len * 0.5, 10), 0.5, 1));
  }

  /** Rows of thin slats over a dark recess: a heat vent that glows with heat. */
  vent(
    parent: THREE.Object3D,
    zone: ZoneId,
    size: [number, number],
    pos: V3,
    facing: "front" | "back" | "up" = "back",
    slats = 4,
  ): void {
    const [w, h] = size;
    const rot: V3 =
      facing === "up" ? [-Math.PI / 2, 0, 0] : facing === "front" ? [0, Math.PI, 0] : [0, 0, 0];
    const g = this.group(parent, pos);
    g.rotation.set(...rot);
    this.plate(g, zone, "vent", [w, h, 0.08], [0, 0, 0], { bevel: 0.3 });
    for (let i = 0; i < slats; i++) {
      const y = -h / 2 + ((i + 0.5) * h) / slats;
      this.plate(g, zone, "dark", [w * 1.02, (h / slats) * 0.35, 0.1], [0, y, 0.05], {
        rot: [-0.5, 0, 0],
        bevel: 0.3,
      });
    }
  }

  /** Missile pod face: a grid of recessed tubes with warhead tips. */
  tubes(
    parent: THREE.Object3D,
    zone: ZoneId,
    rows: number,
    cols: number,
    center: V3,
    pitch: number,
    r: number,
  ): void {
    const [cx, cy, cz] = center;
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        const x = cx + (j - (cols - 1) / 2) * pitch;
        const y = cy + (i - (rows - 1) / 2) * pitch;
        this.cyl(parent, zone, "metal", r, 0.14, [x, y, cz], "z", { seg: 12, open: true });
        this.cyl(parent, zone, "dark", r * 0.98, 0.02, [x, y, cz + 0.08], "z", { seg: 12 });
        this.sphere(parent, zone, "tip", r * 0.62, [x, y, cz + 0.06], [1, 1, 0.9]);
      }
  }

  /** Unit number decal on a surface facing `normalYaw` (0 = −z/front, π/2 = −x/left, −π/2 = +x/right). */
  decal(parent: THREE.Object3D, pos: V3, size: number, rot: V3): void {
    this.marker(parent, "decal_number", pos, rot);
    if (!this.paint.number) return;
    this.texturedDecal(parent, makeNumberDecal(this.paint.number), pos, [size, size], rot);
  }

  /** Callsign and emblem markings, if the paint has them. */
  markings(
    parent: THREE.Object3D,
    at: {
      callsign: { pos: V3; width: number; rot: V3 };
      emblem: { pos: V3; size: number; rot: V3 };
    },
  ): void {
    this.marker(parent, "decal_callsign", at.callsign.pos, at.callsign.rot);
    this.marker(parent, "decal_emblem", at.emblem.pos, at.emblem.rot);
    if (this.paint.callsign)
      this.texturedDecal(
        parent,
        callsignTexture(this.paint.callsign),
        at.callsign.pos,
        [at.callsign.width, at.callsign.width / 4],
        at.callsign.rot,
      );
    if (this.paint.emblem)
      this.texturedDecal(
        parent,
        emblemTexture(this.paint.emblem, this.paint.accent),
        at.emblem.pos,
        [at.emblem.size, at.emblem.size],
        at.emblem.rot,
      );
  }

  /** An empty, named marker node (glTF export: decal spots, muzzles, eye). */
  marker(parent: THREE.Object3D, name: string, pos: V3, rot: V3 = [0, 0, 0]): void {
    const m = new THREE.Object3D();
    m.name = name;
    m.position.set(...pos);
    m.rotation.set(...rot);
    parent.add(m);
  }

  private texturedDecal(
    parent: THREE.Object3D,
    map: THREE.Texture,
    pos: V3,
    size: [number, number],
    rot: V3,
  ): void {
    const mat = new THREE.MeshStandardMaterial({
      map,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      roughness: 0.7,
      metalness: 0.1,
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(size[0], size[1]), mat);
    m.position.set(...pos);
    m.rotation.set(...rot);
    parent.add(m);
    this.decals.push(m);
  }

  private material(zone: ZoneId, tone: Tone): THREE.MeshStandardMaterial {
    const key = `${zone}|${tone}`;
    const existing = this.materials.get(key);
    if (existing) return existing;
    const { maps, envMap } = getSuitKit();
    const p = this.paint;
    const spec: Record<
      Tone,
      { color: string; metal: number; rough: number; maps: boolean; emissive?: string; ei?: number }
    > = {
      primary: { color: p.primary, metal: 0.5, rough: 0.62, maps: true },
      secondary: { color: p.secondary, metal: 0.5, rough: 0.58, maps: true },
      accent: { color: p.accent, metal: 0.4, rough: 0.6, maps: true },
      metal: { color: "#8d9298", metal: 0.92, rough: 0.32, maps: true },
      dark: { color: "#2b2e33", metal: 0.7, rough: 0.55, maps: true },
      glow: { color: p.glow, metal: 0, rough: 0.3, maps: false, emissive: p.glow, ei: 2.4 },
      lens: { color: "#bff6ff", metal: 0, rough: 0.1, maps: false, emissive: p.glow, ei: 1.8 },
      vent: { color: "#141518", metal: 0.4, rough: 0.8, maps: false, emissive: "#ff5a12", ei: 0 },
      tip: { color: p.tip, metal: 0.3, rough: 0.45, maps: false },
    };
    if (p.pattern === "solid" && tone === "secondary") spec.secondary.color = p.primary;
    const s = spec[tone];
    const mat = new THREE.MeshStandardMaterial({
      color: s.color,
      metalness: s.metal,
      roughness: s.rough,
      envMap,
      envMapIntensity: 0.65,
      emissive: s.emissive ?? "#000000",
      emissiveIntensity: s.ei ?? 1,
      ...(s.maps
        ? {
            map: maps.albedo,
            roughnessMap: maps.roughness,
            normalMap: maps.normal,
            normalScale: new THREE.Vector2(0.7, 0.7),
          }
        : {}),
    });
    if (tone === "primary" || tone === "secondary") {
      const pattern = { solid: 0, split: 1, stripes: 2, camo: 3 }[p.pattern ?? "split"];
      applyPattern(mat, pattern, { b: tone === "primary" ? p.secondary : p.primary, c: p.accent });
    }
    mat.name = tone;
    mat.userData = {
      tone,
      baseColor: new THREE.Color(s.color),
      baseEmissive: new THREE.Color(s.emissive ?? "#000000"),
      baseEI: s.ei ?? 1,
    };
    this.materials.set(key, mat);
    const list = this.zoneMaterials.get(zone) ?? [];
    list.push(mat);
    this.zoneMaterials.set(zone, list);
    if (tone === "vent") this.ventMaterials.push(mat);
    if (tone === "glow" || tone === "lens") this.glowMaterials.push(mat);
    return mat;
  }

  /** Flat color of a tone for the far (merged) version. */
  private toneColor(tone: Tone): THREE.Color {
    const p = this.paint;
    const hex: Record<Tone, string> = {
      primary: p.primary,
      secondary: p.pattern === "solid" ? p.primary : p.secondary,
      accent: p.accent,
      metal: "#7d8288",
      dark: "#2b2e33",
      glow: p.glow,
      lens: "#bff6ff",
      vent: "#141518",
      tip: p.tip,
    };
    return new THREE.Color(hex[tone]);
  }

  /**
   * Merge every bucket into a mesh on its parent (the near version), and also merge each
   * parent's parts into one vertex-colored mesh (the far version). Call once, after all parts.
   */
  finish(): { meshCount: number; decals: THREE.Mesh[]; near: THREE.Mesh[]; far: THREE.Mesh[] } {
    let meshCount = 0;
    const near: THREE.Mesh[] = [];
    const far: THREE.Mesh[] = [];
    const farMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      metalness: 0.45,
      roughness: 0.6,
      envMap: getSuitKit().envMap,
      envMapIntensity: 0.5,
    });
    farMat.userData = { tone: "far" };
    for (const [parent, byKey] of this.buckets) {
      const colored: THREE.BufferGeometry[] = [];
      for (const [key, geos] of byKey) {
        const [zone, tone] = key.split("|") as [ZoneId, Tone];
        const merged = mergeGeometries(geos, false);
        if (!merged) throw new Error(`Failed to merge suit bucket ${key}`);
        merged.computeBoundingSphere();
        const mesh = new THREE.Mesh(merged, this.material(zone, tone));
        mesh.name = `${zone}_${tone}`;
        mesh.userData.zone = zone;
        parent.add(mesh);
        near.push(mesh);
        meshCount++;
        // Far version: same triangles, one color per tone, no texture maps.
        const c = this.toneColor(tone);
        const g = merged.clone();
        g.deleteAttribute("uv");
        const n = g.getAttribute("position").count;
        const col = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
        g.setAttribute("color", new THREE.BufferAttribute(col, 3));
        colored.push(g);
      }
      const merged = mergeGeometries(colored, false);
      if (merged) {
        merged.computeBoundingSphere();
        const mesh = new THREE.Mesh(merged, farMat);
        mesh.name = `${parent.name || "part"}_lod1`;
        mesh.visible = false;
        parent.add(mesh);
        far.push(mesh);
      }
    }
    this.farMaterial = farMat;
    this.buckets.clear();
    return { meshCount, decals: this.decals, near, far };
  }

  farMaterial: THREE.MeshStandardMaterial | null = null;
}
