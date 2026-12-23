// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { fbm, rng } from "./textures";

export interface SkyLook {
  zenith: string;
  horizon: string;
  /** Cloud cover, 0 (clear) to 1 (overcast). */
  clouds: number;
  cloudColor: string;
  /** Distant skyline shape beyond the map edge. */
  horizonKind: "dunes" | "industry" | "peaks";
  farColor: string;
}

const SKY_RADIUS = 1400;

/** Gradient sky dome with a sun glow and drifting clouds. It follows the camera. */
export function buildSky(look: SkyLook, sunDir: THREE.Vector3): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      zenith: { value: new THREE.Color(look.zenith) },
      horizon: { value: new THREE.Color(look.horizon) },
      cloudColor: { value: new THREE.Color(look.cloudColor) },
      cover: { value: look.clouds },
      sunDir: { value: sunDir.clone().normalize() },
      time: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 zenith, horizon, cloudColor, sunDir;
      uniform float cover, time;
      varying vec3 vDir;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vnoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      float clouds(vec2 p) {
        float s = 0.0, a = 0.5;
        for (int i = 0; i < 5; i++) { s += vnoise(p) * a; p = p * 2.03 + 17.0; a *= 0.5; }
        return s;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 col = mix(horizon, zenith, pow(h, 0.55));
        // A brighter haze band right at the horizon.
        col = mix(col, horizon * 1.06, exp(-h * 18.0) * 0.6);
        float sd = max(dot(d, sunDir), 0.0);
        col += vec3(1.0, 0.92, 0.75) * (pow(sd, 900.0) * 3.0 + pow(sd, 24.0) * 0.18);
        if (d.y > 0.0) {
          vec2 uv = d.xz / (d.y + 0.12) * 1.6 + vec2(time * 0.004, time * 0.0015);
          float c = clouds(uv);
          float m = smoothstep(1.0 - cover * 0.75 - 0.25, 1.0 - cover * 0.75 + 0.2, c);
          vec3 cc = cloudColor * (0.82 + 0.25 * clouds(uv + 3.7)) + vec3(1.0, 0.95, 0.85) * pow(sd, 6.0) * 0.25;
          col = mix(col, cc, m * smoothstep(0.0, 0.25, d.y) * 0.9);
        } else {
          col = horizon * 0.96;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(SKY_RADIUS, 32, 16), mat);
  sky.renderOrder = -2;
  sky.frustumCulled = false;
  return sky;
}

/**
 * A distant skyline ring past the map edge (dunes and headlands, a port skyline, or peaks), in two
 * layers that fade into the horizon haze at their base. It follows the camera, so it never ends.
 */
export function buildSkyline(look: SkyLook, seed: number): THREE.Group {
  const group = new THREE.Group();
  const haze = new THREE.Color(look.horizon);
  const far = new THREE.Color(look.farColor);
  const layers = [
    { r: 1250, amp: 1, tint: 0.7, seed, order: -1.5 },
    { r: 1150, amp: 0.7, tint: 0.9, seed: seed + 1, order: -1 },
  ];
  for (const L of layers) {
    const n = fbm(L.seed, 8, 4);
    const rand = rng(L.seed * 7 + 3);
    const N = 720;
    const height = (t: number): number => {
      const v = n(t, 0.5);
      if (look.horizonKind === "dunes") return (12 + Math.pow(v, 2) * 80) * L.amp;
      if (look.horizonKind === "peaks") {
        // Ridged noise: sharp crests and valleys.
        const ridge = 1 - Math.abs(n(t, 0.2) * 2 - 1);
        return (30 + Math.pow(ridge, 2.2) * 200 + v * 60) * L.amp;
      }
      return (8 + v * 30) * L.amp; // industry: low ground, towers added below
    };
    const hs = Array.from({ length: N + 1 }, (_, i) => height((i % N) / N));
    if (look.horizonKind === "industry") {
      // Towers, chimneys and cranes: square steps on the skyline.
      for (let k = 0; k < 90; k++) {
        const at = Math.floor(rand() * N);
        const w = 1 + Math.floor(rand() * 6);
        const tall = (20 + rand() * rand() * 110) * L.amp;
        for (let i = at; i < at + w; i++) hs[i % N] = Math.max(hs[i % N]!, tall);
      }
      hs[N] = hs[0]!;
    }
    const pos: number[] = [];
    const col: number[] = [];
    const c = new THREE.Color();
    const top = far.clone().lerp(haze, 1 - L.tint);
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2;
      const x = Math.cos(a) * L.r;
      const z = Math.sin(a) * L.r;
      pos.push(x, -40, z, x, hs[i]!, z);
      c.copy(haze);
      col.push(c.r, c.g, c.b);
      c.copy(top);
      col.push(c.r, c.g, c.b);
    }
    const idx: number[] = [];
    for (let i = 0; i < N; i++) {
      const a = i * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    const m = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({
        vertexColors: true,
        fog: false,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    m.renderOrder = L.order; // far layer first: neither writes depth
    m.frustumCulled = false;
    group.add(m);
  }
  return group;
}
