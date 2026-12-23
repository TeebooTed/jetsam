// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Convert a part-split suit model (e.g. from an AI generator) into the delivery spec in
// docs/art-direction.md › Delivering suit models: meters, −z forward, feet on y = 0, named joint
// nodes, zone-tagged meshes, tone materials, muzzle/eye/decal markers, ≤ ~30k triangles.
// Usage: node scripts/convert-suit-model.mjs <in.glb> <config.json> <out.glb>
// The config maps the source's parts to suit pieces; see scripts/suit-models/gull.json.
import { readFileSync } from "node:fs";
import { Document, NodeIO } from "@gltf-transform/core";
import { simplify, weld } from "@gltf-transform/functions";
import { MeshoptSimplifier } from "meshoptimizer";

const [inPath, cfgPath, outPath] = process.argv.slice(2);
if (!outPath) throw new Error("usage: convert-suit-model.mjs <in.glb> <config.json> <out.glb>");
const cfg = JSON.parse(readFileSync(cfgPath, "utf8"));
const io = new NodeIO();
const src = await io.read(inPath);

// 1. Into the game frame: rotate about y so the suit faces −z, scale to meters.
const yaw = (cfg.yawDeg * Math.PI) / 180;
const [c, s] = [Math.cos(yaw), Math.sin(yaw)];
const toGame = (v, k) => [(v[0] * c + v[2] * s) * k, v[1] * k, (-v[0] * s + v[2] * c) * k];
for (const mesh of src.getRoot().listMeshes())
  for (const p of mesh.listPrimitives()) {
    for (const [name, k] of [
      ["POSITION", cfg.scale],
      ["NORMAL", 1],
    ]) {
      const a = p.getAttribute(name);
      if (!a) continue;
      const v = [0, 0, 0];
      for (let i = 0; i < a.getCount(); i++) a.setElement(i, toGame(a.getElement(i, v), k));
    }
    for (const name of p.listSemantics())
      if (!["POSITION", "NORMAL"].includes(name)) p.setAttribute(name, null);
  }

// 2. Simplify to the triangle budget.
const tris = () =>
  src
    .getRoot()
    .listMeshes()
    .flatMap((m) => m.listPrimitives())
    .reduce(
      (n, p) => n + (p.getIndices()?.getCount() ?? p.getAttribute("POSITION").getCount()) / 3,
      0,
    );
const before = tris();
await MeshoptSimplifier.ready;
await src.transform(
  weld(),
  simplify({
    simplifier: MeshoptSimplifier,
    ratio: Math.min(1, cfg.triangles / before),
    error: 0.01,
    lockBorder: false,
  }),
);
console.log(`triangles ${before} → ${tris()}`);

// 3. Pull out each part as plain arrays (positions, normals, triangle indices).
const parts = new Map();
for (const node of src.getRoot().listNodes()) {
  const mesh = node.getMesh();
  if (!mesh) continue;
  const p = mesh.listPrimitives()[0];
  const pa = p.getAttribute("POSITION"),
    na = p.getAttribute("NORMAL");
  const pos = [],
    nor = [];
  const v = [0, 0, 0];
  for (let i = 0; i < pa.getCount(); i++) {
    pos.push(pa.getElement(i, v).slice());
    nor.push(na ? na.getElement(i, v).slice() : [0, 1, 0]);
  }
  const idx = p.getIndices() ? Array.from(p.getIndices().getArray()) : pos.map((_, i) => i);
  parts.set(node.getName().replace(cfg.partPrefix ?? "", ""), { pos, nor, idx });
}
const mean = (pts) => pts.reduce((a, q) => a.map((x, i) => x + q[i] / pts.length), [0, 0, 0]);
// Fused models: cut the single mesh into parts by where each triangle sits (cfg.cut, meters).
if (cfg.cut) {
  const C = cfg.cut;
  const src0 = [...parts.values()].reduce((a, p) => (p.idx.length > a.idx.length ? p : a));
  parts.clear();
  const bins = {};
  for (let t = 0; t < src0.idx.length; t += 3) {
    const tri = [src0.idx[t], src0.idx[t + 1], src0.idx[t + 2]];
    const c = mean(tri.map((v) => src0.pos[v]));
    const side = c[0] < 0 ? "L" : "R";
    let id;
    if (Math.abs(c[0]) > C.armX && c[1] > C.armMinY && c[1] < (C.armMaxY ?? 1e9)) id = `arm${side}`;
    else if (c[1] < C.hipY)
      id =
        c[1] > C.hipY - C.pelvisDepth && Math.abs(c[0]) < C.pelvisHalfX
          ? "pelvis"
          : c[1] > C.kneeY
            ? `thigh${side}`
            : `shin${side}`;
    else if (c[1] > C.headY && Math.abs(c[0]) < C.headHalfX) id = "head";
    else id = "torso";
    (bins[id] ??= []).push(...tri);
  }
  for (const [id, idx] of Object.entries(bins)) {
    // Keep only the vertices this part uses, so its bounds and joint bands are its own.
    const used = [...new Set(idx)];
    const remap = new Map(used.map((v, i) => [v, i]));
    parts.set(id, {
      pos: used.map((v) => src0.pos[v]),
      nor: used.map((v) => src0.nor[v]),
      idx: idx.map((v) => remap.get(v)),
    });
  }
  console.log(
    "cut:",
    Object.entries(bins)
      .map(([k, v]) => `${k} ${v.length / 3}`)
      .join(", "),
  );
}
const part = (id) => {
  const p = parts.get(String(id));
  if (!p) throw new Error(`no part ${id}`);
  return p;
};

const bounds = (pts) =>
  pts.reduce(
    ([mn, mx], q) => [mn.map((x, i) => Math.min(x, q[i])), mx.map((x, i) => Math.max(x, q[i]))],
    [
      [1e9, 1e9, 1e9],
      [-1e9, -1e9, -1e9],
    ],
  );
/** Centroid of a part's vertices in the top or bottom `frac` of its height. */
function band(p, top, frac = 0.06) {
  const [mn, mx] = bounds(p.pos);
  const h = mx[1] - mn[1];
  return mean(p.pos.filter((q) => (top ? q[1] > mx[1] - frac * h : q[1] < mn[1] + frac * h)));
}
const extreme = (p, axis, sign, frac = 0.04) => {
  const [mn, mx] = bounds(p.pos);
  const span = mx[axis] - mn[axis];
  return mean(
    p.pos.filter((q) =>
      sign > 0 ? q[axis] > mx[axis] - frac * span : q[axis] < mn[axis] + frac * span,
    ),
  );
};
/** Split a part by triangle centroid height: [above, below]. */
function splitY(p, y) {
  const up = { pos: p.pos, nor: p.nor, idx: [] },
    down = { pos: p.pos, nor: p.nor, idx: [] };
  for (let t = 0; t < p.idx.length; t += 3) {
    const cy = (p.pos[p.idx[t]][1] + p.pos[p.idx[t + 1]][1] + p.pos[p.idx[t + 2]][1]) / 3;
    (cy < y ? down : up).idx.push(p.idx[t], p.idx[t + 1], p.idx[t + 2]);
  }
  return [up, down];
}
const rotX = (q, o, a) => {
  const y = q[1] - o[1],
    z = q[2] - o[2];
  return [q[0], o[1] + y * Math.cos(a) - z * Math.sin(a), o[2] + y * Math.sin(a) + z * Math.cos(a)];
};
const rotN = (n, a) => rotX(n, [0, 0, 0], a);
/** Rotate a piece (copy) about the x axis through `o`. */
const turn = (p, o, a) => ({
  pos: p.pos.map((q) => rotX(q, o, a)),
  nor: p.nor.map((n) => rotN(n, a)),
  idx: p.idx,
});
const fwd = (from, to) => Math.atan2(-(to[2] - from[2]), from[1] - to[1]); // limb angle, + = forward

// 4. Legs: joints from where the pieces meet, then straighten both legs into the same crouch.
const legs = {};
for (const side of ["L", "R"]) {
  const L = cfg.legs[side];
  const thigh = part(L.thigh);
  const [shin, foot] = splitY(part(L.shin), cfg.ankleY);
  const hip = band(thigh, true);
  const knee = mean([band(thigh, false), band(part(L.shin), true)]);
  const ankle = mean(part(L.shin).pos.filter((q) => Math.abs(q[1] - cfg.ankleY) < 0.12));
  legs[side] = { thigh, shin, foot, hip, knee, ankle, a1: fwd(hip, knee), a2: fwd(knee, ankle) };
}
const T1 = (legs.L.a1 + legs.R.a1) / 2,
  T2 = (legs.L.a2 + legs.R.a2) / 2;
for (const l of Object.values(legs)) {
  const d1 = T1 - l.a1;
  l.thigh = turn(l.thigh, l.hip, d1);
  l.shin = turn(l.shin, l.hip, d1);
  l.foot = turn(l.foot, l.hip, d1);
  l.knee = rotX(l.knee, l.hip, d1);
  l.ankle = rotX(l.ankle, l.hip, d1);
  const d2 = T2 - fwd(l.knee, l.ankle);
  l.shin = turn(l.shin, l.knee, d2);
  l.foot = turn(l.foot, l.knee, d2);
  l.ankle = rotX(l.ankle, l.knee, d2);
  l.foot = turn(l.foot, l.ankle, -(d1 + d2)); // soles keep their authored tilt
  // Move the leg back under the hip (straightening swings the feet forward or back).
}
// Center the stance: average foot z under the pelvis, soles on the ground.
const ground = Math.min(...Object.values(legs).flatMap((l) => l.foot.pos.map((q) => q[1])));
console.log(
  `leg angles L ${legs.L.a1.toFixed(2)}/${legs.L.a2.toFixed(2)} R ${legs.R.a1.toFixed(2)}/${legs.R.a2.toFixed(2)} → ${T1.toFixed(2)}/${T2.toFixed(2)}; ground ${ground.toFixed(2)}`,
);
const lift = (p) => ({ ...p, pos: p.pos.map((q) => [q[0], q[1] - ground, q[2]]) });
const liftPt = (q) => [q[0], q[1] - ground, q[2]];

// 5. Write the spec model.
const out = new Document();
const buffer = out.createBuffer();
const mats = {};
for (const [name, color] of Object.entries(cfg.materials)) {
  const m = out
    .createMaterial(name)
    .setBaseColorFactor([...color, 1])
    .setMetallicFactor(name === "metal" ? 0.8 : 0.35)
    .setRoughnessFactor(0.5);
  if (name === "glow") m.setEmissiveFactor(color);
  mats[name] = m;
}
const node = (name, at, parent, origin = [0, 0, 0]) => {
  const n = out.createNode(name).setTranslation(at.map((x, i) => x - origin[i]));
  parent.addChild(n);
  return n;
};
/** Add a piece as a mesh under `parent`, whose world origin is `origin`. */
function addMesh(name, p, tone, parent, origin) {
  const used = [...new Set(p.idx)];
  const remap = new Map(used.map((v, i) => [v, i]));
  const P = new Float32Array(used.length * 3),
    N = new Float32Array(used.length * 3);
  used.forEach((v, i) => {
    for (let a = 0; a < 3; a++) {
      P[i * 3 + a] = p.pos[v][a] - origin[a];
      N[i * 3 + a] = p.nor[v][a];
    }
  });
  const pa = out.createAccessor().setType("VEC3").setArray(P).setBuffer(buffer);
  const na = out.createAccessor().setType("VEC3").setArray(N).setBuffer(buffer);
  const mesh = out.createMesh(name);
  // Recessed triangles take the frame tone (cfg.cavity), exposed ones the piece's tone.
  const groups = { [tone]: [] };
  const cav = cfg.cavity && !cfg.cavity.skip.includes(tone) ? cfg.cavity : null;
  // Per-triangle occlusion, smoothed through shared vertices (two passes) so the split follows
  // panel shapes instead of speckling.
  const T = p.idx.length / 3;
  let occ = new Float32Array(T);
  if (cav)
    for (let t = 0; t < T; t++) {
      const tri = [p.idx[t * 3], p.idx[t * 3 + 1], p.idx[t * 3 + 2]];
      occ[t] = occlusion(
        tri.map((v) => p.pos[v]),
        tri.map((v) => p.nor[v]),
      );
    }
  for (let pass = 0; cav && pass < (cav.smooth ?? 2); pass++) {
    const sum = new Map(),
      cnt = new Map();
    for (let t = 0; t < T; t++)
      for (let k = 0; k < 3; k++) {
        const v = p.idx[t * 3 + k];
        sum.set(v, (sum.get(v) ?? 0) + occ[t]);
        cnt.set(v, (cnt.get(v) ?? 0) + 1);
      }
    const next = new Float32Array(T);
    for (let t = 0; t < T; t++) {
      let a = 0;
      for (let k = 0; k < 3; k++) {
        const v = p.idx[t * 3 + k];
        a += sum.get(v) / cnt.get(v);
      }
      next[t] = a / 3;
    }
    occ = next;
  }
  for (let t = 0; t < T; t++) {
    const tri = [p.idx[t * 3], p.idx[t * 3 + 1], p.idx[t * 3 + 2]];
    const g = cav && occ[t] > cav.threshold ? cav.tone : tone;
    (groups[g] ??= []).push(...tri.map((v) => remap.get(v)));
  }
  for (const [g, list] of Object.entries(groups)) {
    if (!list.length) continue;
    mesh.addPrimitive(
      out
        .createPrimitive()
        .setAttribute("POSITION", pa)
        .setAttribute("NORMAL", na)
        .setIndices(
          out.createAccessor().setType("SCALAR").setArray(new Uint32Array(list)).setBuffer(buffer),
        )
        .setMaterial(mats[g]),
    );
  }
  const n = out.createNode(name).setMesh(mesh);
  parent.addChild(n);
  return n;
}

// Occlusion from a voxel grid of the whole suit (filled in below, before any mesh is written).
const VOX = 0.08;
const filled = new Set();
const key = (q) => `${Math.floor(q[0] / VOX)},${Math.floor(q[1] / VOX)},${Math.floor(q[2] / VOX)}`;
function voxelize(p) {
  for (let t = 0; t < p.idx.length; t += 3) {
    const [a, b, c] = [p.pos[p.idx[t]], p.pos[p.idx[t + 1]], p.pos[p.idx[t + 2]]];
    const len = Math.max(
      ...[
        [a, b],
        [b, c],
        [c, a],
      ].map(([u, v]) => Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2])),
    );
    const n = Math.max(1, Math.ceil(len / (VOX * 0.7)));
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= n - i; j++) {
        const u = i / n,
          v = j / n,
          w = 1 - u - v;
        filled.add(key([0, 1, 2].map((k) => a[k] * u + b[k] * v + c[k] * w)));
      }
  }
}
// Fixed hemisphere sample directions (golden spiral), scaled to a few radii.
const DIRS = Array.from({ length: 48 }, (_, i) => {
  const y = 1 - (i + 0.5) / 48,
    r = Math.sqrt(1 - y * y),
    th = i * 2.39996;
  return [Math.cos(th) * r, y, Math.sin(th) * r];
});
function occlusion(tri, nors) {
  const c = [0, 1, 2].map((k) => (tri[0][k] + tri[1][k] + tri[2][k]) / 3);
  let n = [0, 1, 2].map((k) => nors[0][k] + nors[1][k] + nors[2][k]);
  const l = Math.hypot(...n) || 1;
  n = n.map((x) => x / l);
  // Basis around the normal.
  const t0 = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  let u = [n[1] * t0[2] - n[2] * t0[1], n[2] * t0[0] - n[0] * t0[2], n[0] * t0[1] - n[1] * t0[0]];
  const ul = Math.hypot(...u);
  u = u.map((x) => x / ul);
  const v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
  let hit = 0;
  for (const d of DIRS) {
    const dir = [0, 1, 2].map((k) => u[k] * d[0] + n[k] * d[1] + v[k] * d[2]);
    for (const r of [0.2, 0.4, 0.7]) {
      if (filled.has(key([0, 1, 2].map((k) => c[k] + n[k] * VOX * 1.2 + dir[k] * r)))) {
        hit++;
        break;
      }
    }
  }
  return hit / DIRS.length;
}
// Fill the voxel grid with every piece in its final place.
if (cfg.cavity) {
  voxelize(lift(part(cfg.pelvis.part)));
  for (const l of Object.values(legs)) for (const p of [l.thigh, l.shin, l.foot]) voxelize(lift(p));
  for (const p of cfg.torso) voxelize(lift(part(p.part)));
  for (const side of ["L", "R"]) {
    const A = cfg.arms[side];
    const top = liftPt(band(part(A.pivotPart), true));
    const pivot = [top[0], top[1] - A.pivotDrop, top[2]];
    const t =
      A.swingDeg === undefined
        ? 0
        : (A.swingDeg * Math.PI) / 180 - fwd(pivot, liftPt(band(part(A.endPart), false)));
    for (const p of A.pieces) voxelize(turn(lift(part(p.part)), pivot, t));
  }
}
/** A UV sphere piece centered at `c`. */
function sphere(c, r, seg = 14, rings = 9) {
  const pos = [],
    nor = [],
    idx = [];
  for (let i = 0; i <= rings; i++) {
    const th = (i / rings) * Math.PI;
    for (let j = 0; j <= seg; j++) {
      const ph = (j / seg) * Math.PI * 2;
      const n = [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)];
      nor.push(n);
      pos.push(n.map((x, k) => c[k] + x * r));
    }
  }
  for (let i = 0; i < rings; i++)
    for (let j = 0; j < seg; j++) {
      const a = i * (seg + 1) + j,
        b = a + seg + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  return { pos, nor, idx };
}
const scene = out.createScene("suit");
const root = out.createNode("suit");
scene.addChild(root);
const O = [0, 0, 0];
const legRoot = node("legs", O, root);
const torso = node("torso", O, root);
addMesh(`center_torso_pelvis`, lift(part(cfg.pelvis.part)), cfg.pelvis.tone, legRoot, O);
for (const side of ["L", "R"]) {
  const l = legs[side],
    t = cfg.legs[side],
    zone = side === "L" ? "left_leg" : "right_leg";
  const hip = liftPt(l.hip),
    knee = liftPt(l.knee),
    ankle = liftPt(l.ankle);
  const h = node(`hip_${side}`, hip, legRoot, O);
  addMesh(`${zone}_thigh`, lift(l.thigh), t.tone, h, hip);
  const k = node(`knee_${side}`, knee, h, hip);
  addMesh(`${zone}_shin`, lift(l.shin), t.tone, k, knee);
  const a = node(`ankle_${side}`, ankle, k, knee);
  addMesh(`${zone}_foot`, lift(l.foot), t.footTone, a, ankle);
  // Joint discs hide the seams where a fused model was cut (cfg.joints: radii in meters).
  if (cfg.joints) {
    addMesh(`${zone}_hipjoint`, sphere(hip, cfg.joints.hip), "dark", h, hip);
    addMesh(`${zone}_kneejoint`, sphere(knee, cfg.joints.knee), "dark", k, knee);
    addMesh(`${zone}_anklejoint`, sphere(ankle, cfg.joints.ankle), "dark", a, ankle);
  }
}
for (const [i, p] of cfg.torso.entries())
  addMesh(`${p.zone}_${i}`, lift(part(p.part)), p.tone, torso, O);
const arms = {};
for (const side of ["L", "R"]) {
  const A = cfg.arms[side],
    zone = side === "L" ? "left_arm" : "right_arm";
  const top = liftPt(band(part(A.pivotPart), true));
  const pivot = [top[0], top[1] - A.pivotDrop, top[2]];
  const g = node(`arm_${side}`, pivot, torso, O);
  arms[side] = { g, pivot, turn: 0 };
  // Optionally swing the arm about the shoulder so its far end sits at `swingDeg` (+ = forward).
  if (A.swingDeg !== undefined) {
    const end = liftPt(band(part(A.endPart), false));
    arms[side].turn = (A.swingDeg * Math.PI) / 180 - fwd(pivot, end);
  }
  const t = arms[side].turn;
  for (const [i, p] of A.pieces.entries())
    addMesh(`${zone}_${i}`, turn(lift(part(p.part)), pivot, t), p.tone, g, pivot);
  if (cfg.joints?.shoulder)
    addMesh(`${zone}_joint`, sphere(pivot, cfg.joints.shoulder), "dark", g, pivot);
}
// Markers: eye, muzzles (mount order of shared/constants/mechs.ts), decals.
const marker = (name, at, parent, origin, rotY = 0) => {
  const n = node(name, at, parent, origin);
  if (rotY) n.setRotation([0, Math.sin(rotY / 2), 0, Math.cos(rotY / 2)]);
  return n;
};
const where = (m) => {
  if (m.at) return m.at; // fixed point in the final frame (meters)
  const p = liftPt(extreme(part(m.part), m.axis, m.sign));
  return m.arm && arms[m.arm].turn ? rotX(p, arms[m.arm].pivot, arms[m.arm].turn) : p;
};
marker("eye", where(cfg.eye), torso, O);
const markers = {};
for (const [i, m] of cfg.muzzles.entries()) {
  const at = where(m);
  const parent = m.arm ? arms[m.arm] : null;
  marker(`muzzle_${i}`, at, parent ? parent.g : torso, parent ? parent.pivot : O);
  markers[`muzzle_${i}`] = at;
}
for (const d of cfg.decals ?? []) {
  const at = where(d);
  const parent = d.arm ? arms[d.arm] : null;
  marker(
    d.name,
    at.map((x, i) => x + (d.offset?.[i] ?? 0)),
    parent ? parent.g : torso,
    parent ? parent.pivot : O,
    (d.rotYDeg * Math.PI) / 180,
  );
}
await io.write(outPath, out);
const fmt = (v) => `[${v.map((x) => x.toFixed(2)).join(", ")}]`;
console.log("hips", fmt(liftPt(legs.L.hip)), fmt(liftPt(legs.R.hip)));
console.log("eye", fmt(where(cfg.eye)));
for (const [k, v] of Object.entries(markers)) console.log(k, fmt(v));
console.log(`wrote ${outPath}`);
