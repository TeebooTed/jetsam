// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * The cartoon look for characters (after the owner's drawings): cel shading in three steps and a
 * bold dark outline. Every shape on a joint is merged into one coloured mesh (and one outline), so
 * a character is a couple of dozen draw calls however much detail it has.
 */

/** Three light steps: shadow, mid, lit. */
const gradient = (() => {
  const t = new THREE.DataTexture(new Uint8Array([105, 185, 255]), 3, 1, THREE.RedFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
})();

/** The shared cel-shaded material: colours come from the shapes (vertex colours). */
export const TOON = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: gradient });

/** A cel-shaded material with its own texture (the ribbed tank top). */
export function toonWith(map: THREE.Texture, color = 0xffffff): THREE.MeshToonMaterial {
  return new THREE.MeshToonMaterial({ map, color, gradientMap: gradient });
}

/**
 * The outline: the back faces pushed out along their normals in screen space, so it stays about
 * 2 px wide up close and thins out with distance.
 */
export const OUTLINE = (() => {
  const m = new THREE.MeshBasicMaterial({ color: 0x07060a, side: THREE.BackSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace(
      "#include <common>",
      "#include <common>\nattribute vec3 lineNormal;",
    );
    s.vertexShader = s.vertexShader.replace(
      "#include <project_vertex>",
      `#include <project_vertex>
      {
        vec3 ln = lineNormal;
        #ifdef USE_INSTANCING
          ln = mat3(instanceMatrix) * ln;
        #endif
        #ifdef USE_SKINNING
          // Bent with the body (three.js has already turned objectNormal by the bones).
          ln = objectNormal;
        #endif
        vec3 nView = normalize(normalMatrix * ln);
        vec2 nClip = (projectionMatrix * vec4(nView, 0.0)).xy;
        float w = 0.0042 * min(1.0, 9.0 / max(gl_Position.w, 0.001));
        gl_Position.xy += normalize(nClip + 1e-6) * w * gl_Position.w;
        #ifdef USE_SKINNING
          // A centimetre further back, so the line only shows round the edge, never as specks on the skin.
          vec4 back = projectionMatrix * (mvPosition - vec4(0.0, 0.0, 0.01, 0.0));
          gl_Position.z = back.z / back.w * gl_Position.w;
        #endif
      }`,
    );
  };
  return m;
})();

export type V3 = [number, number, number];

/** Place a shape: position, rotation (radians, XYZ) and scale, baked into the geometry. */
export function at(
  g: THREE.BufferGeometry,
  p: V3 = [0, 0, 0],
  r: V3 = [0, 0, 0],
  s: V3 = [1, 1, 1],
): THREE.BufferGeometry {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(...p),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),
    new THREE.Vector3(...s),
  );
  g.applyMatrix4(m);
  const ln = g.attributes.lineNormal as THREE.BufferAttribute | undefined;
  if (ln) {
    ln.applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(m));
  }
  return g;
}

// --- Shapes with smooth normals (so outlines don't split at edges) ---------------------------

export const ball = (r: number, w = 14, h = 10) => new THREE.SphereGeometry(r, w, h);

/**
 * Outline directions pushed out from the shape's centre, for convex shapes with hard edges
 * (plain boxes, cylinders), so their outline stays closed at the corners.
 */
export function hull(g: THREE.BufferGeometry): THREE.BufferGeometry {
  g.computeBoundingBox();
  const c = g.boundingBox!.getCenter(new THREE.Vector3());
  const pos = g.attributes.position!;
  const arr = new Float32Array(pos.count * 3);
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).sub(c).normalize();
    arr.set([v.x, v.y, v.z], i * 3);
  }
  g.setAttribute("lineNormal", new THREE.BufferAttribute(arr, 3));
  return g;
}
/** A plain box (light: for architecture), with a closed outline. */
export const box = (w: number, h: number, d: number) => hull(new THREE.BoxGeometry(w, h, d));
/** A cylinder with a closed outline. */
export const cyl = (r1: number, r2: number, h: number, seg = 10) =>
  hull(new THREE.CylinderGeometry(r1, r2, h, seg));
export const rbox = (w: number, h: number, d: number, r = 0.02) =>
  new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2) * 0.999);
export const ring = (r: number, tube: number, seg = 14) => new THREE.TorusGeometry(r, tube, 6, seg);

/**
 * A limb hanging from its joint: rounded at both ends, radius r1 at the top and r2 at the bottom,
 * L long (top at y = 0, bottom at y = -L).
 */
export function limb(r1: number, r2: number, L: number, seg = 10): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(1e-4, r1 * Math.sin(a)), -r1 + r1 * Math.cos(a)));
  }
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI / 2 + (i / steps) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(1e-4, r2 * Math.sin(a)), -(L - r2) + r2 * Math.cos(a)));
  }
  // Lathe wants the outline bottom to top (so the normals face out).
  return new THREE.LatheGeometry(pts.reverse(), seg);
}

/** A lathed body from [radius, height] pairs, bottom to top, closed at both ends. */
export function lathe(profile: [number, number][], seg = 14): THREE.BufferGeometry {
  const pts = [
    new THREE.Vector2(1e-4, profile[0]![1]),
    ...profile.map(([r, y]) => new THREE.Vector2(r, y)),
    new THREE.Vector2(1e-4, profile[profile.length - 1]![1]),
  ];
  return new THREE.LatheGeometry(pts, seg);
}

/** A bent tube along points (chains, cords, tails). */
export function tube(points: V3[], r: number, seg = 16, radial = 6): THREE.BufferGeometry {
  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))),
    seg,
    r,
    radial,
  );
}

/** Lighten (k > 0) or darken (k < 0) a colour. */
export function shade(hex: number, k: number): number {
  const c = new THREE.Color(hex);
  if (k < 0) c.multiplyScalar(1 + k);
  else c.lerp(new THREE.Color(0xffffff), k);
  return c.getHex();
}

interface Part {
  geo: THREE.BufferGeometry;
  color: number;
}

/** Unlit shapes coloured by their vertices (lit windows, bulbs): they glow at night. */
export const GLOW = new THREE.MeshBasicMaterial({ vertexColors: true, fog: true });

interface Bucket {
  lined: Part[];
  plain: Part[];
  glow: Part[];
  /** Textured toon shapes (they keep their UVs), by material. */
  tex: Map<THREE.Material, { lined: Part[]; plain: Part[] }>;
}

/**
 * Collects shapes per joint, then merges them: one toon mesh and one outline per joint, plus one
 * mesh for glowing shapes and one per textured material.
 */
export class Kit {
  private parts = new Map<THREE.Object3D, Bucket>();
  private extra: { joint: THREE.Object3D; mesh: THREE.Mesh; line: boolean }[] = [];

  /** `outlines: false` skips every outline (the low-quality mode for scenery). */
  constructor(private outlines = true) {}

  private bucket(joint: THREE.Object3D): Bucket {
    let p = this.parts.get(joint);
    if (!p) this.parts.set(joint, (p = { lined: [], plain: [], glow: [], tex: new Map() }));
    return p;
  }

  /** A shape on a joint, in that joint's space. `line: false` for small details with no outline. */
  add(joint: THREE.Object3D, geo: THREE.BufferGeometry, color: number, line = true): this {
    const b = this.bucket(joint);
    (line ? b.lined : b.plain).push({ geo, color });
    return this;
  }

  /** A glowing shape (unlit). */
  glow(joint: THREE.Object3D, geo: THREE.BufferGeometry, color: number): this {
    this.bucket(joint).glow.push({ geo, color });
    return this;
  }

  /** A textured toon shape (the material's map times the colour), merged with others like it. */
  addTex(
    joint: THREE.Object3D,
    geo: THREE.BufferGeometry,
    m: THREE.Material,
    color = 0xffffff,
    line = false,
  ): this {
    const b = this.bucket(joint);
    let t = b.tex.get(m);
    if (!t) b.tex.set(m, (t = { lined: [], plain: [] }));
    (line ? t.lined : t.plain).push({ geo, color });
    return this;
  }

  /** A shape with its own material (kept separate, still outlined if asked). */
  addMesh(joint: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, line = true): this {
    this.extra.push({ joint, mesh: new THREE.Mesh(geo, m), line });
    return this;
  }

  /**
   * Draw a joint's shapes as part of its parent's mesh (fewer draw calls); the joint stops being
   * animated on its own. The shapes are moved by the joint's position, rotation and scale.
   */
  fold(joint: THREE.Object3D, into: THREE.Object3D): this {
    const b = this.parts.get(joint);
    if (!b) return this;
    joint.updateMatrix();
    const m = joint.matrix;
    const nm = new THREE.Matrix3().getNormalMatrix(m);
    const move = (p: Part) => {
      p.geo.applyMatrix4(m);
      const ln = p.geo.attributes.lineNormal as THREE.BufferAttribute | undefined;
      if (ln) ln.applyNormalMatrix(nm);
    };
    const t = this.bucket(into);
    for (const k of ["lined", "plain", "glow"] as const)
      for (const p of b[k]) {
        move(p);
        t[k].push(p);
      }
    for (const [mat, tb] of b.tex)
      for (const k of ["lined", "plain"] as const)
        for (const p of tb[k]) {
          move(p);
          this.addTex(into, p.geo, mat, p.color, k === "lined");
        }
    this.parts.delete(joint);
    return this;
  }

  build(): void {
    for (const { mesh } of this.extra)
      if (!mesh.geometry.attributes.lineNormal)
        mesh.geometry.setAttribute("lineNormal", mesh.geometry.attributes.normal!.clone());
    for (const [joint, { lined, plain, glow, tex }] of this.parts) {
      // One toon mesh for everything on the joint; the outline only around the outlined shapes.
      const all = [...lined, ...plain];
      if (all.length) joint.add(new THREE.Mesh(merge(all), TOON));
      if (lined.length && this.outlines) joint.add(new THREE.Mesh(merge(lined), OUTLINE));
      if (glow.length) joint.add(new THREE.Mesh(merge(glow), GLOW));
      for (const [m, t] of tex) {
        const every = [...t.lined, ...t.plain];
        if (every.length) joint.add(new THREE.Mesh(merge(every, true), m));
        if (t.lined.length && this.outlines)
          joint.add(new THREE.Mesh(merge(t.lined, true), OUTLINE));
      }
    }
    for (const { joint, mesh, line } of this.extra) {
      joint.add(mesh);
      if (line && this.outlines) joint.add(new THREE.Mesh(mesh.geometry, OUTLINE));
    }
    this.parts.clear();
    this.extra = [];
  }
}

/** Merge coloured shapes into one geometry (for instancing). */
export function mergeColored(
  parts: { geo: THREE.BufferGeometry; color: number }[],
): THREE.BufferGeometry {
  return merge(parts);
}

function merge(parts: Part[], keepUv = false): THREE.BufferGeometry {
  const geos = parts.map(({ geo, color }) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes))
      if (k !== "position" && k !== "normal" && k !== "lineNormal" && !(keepUv && k === "uv"))
        g.deleteAttribute(k);
    if (!g.attributes.lineNormal) g.setAttribute("lineNormal", g.attributes.normal!.clone());
    if (keepUv && !g.attributes.uv)
      g.setAttribute(
        "uv",
        new THREE.BufferAttribute(new Float32Array(g.attributes.position!.count * 2), 2),
      );
    const c = new THREE.Color(color);
    const n = g.attributes.position!.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    g.setAttribute("color", new THREE.BufferAttribute(arr, 3));
    return g;
  });
  const m = mergeGeometries(geos, false)!;
  m.computeBoundingSphere();
  return m;
}

/** A toon material with a repeating texture, tinted per shape by vertex colours. */
export function toonTex(map: THREE.Texture): THREE.MeshToonMaterial {
  return new THREE.MeshToonMaterial({ map, vertexColors: true, gradientMap: gradient });
}

/** Scale a shape's UVs so its texture repeats every `tile` metres (w × h of the face). */
export function tileUv(
  g: THREE.BufferGeometry,
  w: number,
  h: number,
  tile: number,
  off = 0,
): THREE.BufferGeometry {
  const uv = g.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, uv.getX(i) * (w / tile) + off, uv.getY(i) * (h / tile));
  return g;
}
