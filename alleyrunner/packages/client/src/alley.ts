// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { LANE_WIDTH, SECTION_LENGTH } from "@alleyrunner/shared";
import { at, ball, box, cyl, shade, tileUv, tube, type V3 } from "./toon";
import { SceneryKit } from "./scenery";
import { NEON, SHOPS } from "./atlas";

/**
 * The back alleys of Jetsam's harbor district at night (docs/game-plan.md › Setting), in the same
 * cartoon style as the characters, built to be cheap on phones (scenery.ts): each 30 m chunk is
 * one solid mesh and one glow mesh from one texture atlas, lit by its own lamps in the shader (no
 * live lights), with no outlines (only people, obstacles and platforms have them).
 * - brick and painted-plaster buildings with framed windows (warm and cool lights, curtains and
 *   blinds, dark ones), sills, floor ledges and cornices, drainpipes, AC units and flower boxes;
 * - at street level, shopfronts under striped awnings, back doors with their own lamps, roll-up
 *   shutters, raised sidewalks with trash bags, bins and boxes;
 * - zig-zag fire escapes, water towers on the roofs, festoon lights, cables and laundry overhead;
 * - neon shop signs, wall lamps with soft light cones, steam from vents, puddles, manholes;
 * - a night sky with a moon and stars, and the harbor glimpsed between buildings.
 * Chunks are recycled as the runner moves on. Visual only (the simulation knows nothing about
 * it), so plain Math.random and Math.sin are fine here.
 */

export const ALLEY_HALF = LANE_WIDTH * 1.5 + 1.6; // street edge to street edge / 2
const CHUNKS = 7;
/** Sidewalk width along each wall (outside the lanes). */
const WALK = 1.15;
const FLOOR = 3;
const rnd = Math.random;
const pick = <T>(a: readonly T[]): T => a[Math.floor(rnd() * a.length)]!;

function canvasTex(
  w: number,
  h: number,
  draw: (c: CanvasRenderingContext2D) => void,
  repeat?: [number, number],
): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  draw(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  return t;
}

/** A soft round glow (halos, steam). */
const softTex = (rgb: string, a: number) =>
  canvasTex(64, 64, (c) => {
    const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, `rgba(${rgb},${a})`);
    gr.addColorStop(1, `rgba(${rgb},0)`);
    c.fillStyle = gr;
    c.fillRect(0, 0, 64, 64);
  });

const BRICKS = [0x9a4a3a, 0x7a3e36, 0x6a5048, 0x84604a, 0x5c4a58, 0x8a3c30];
const PLASTERS = [0x6f9a94, 0xc79a5a, 0xb07868, 0x7f8fb0, 0xa8a070, 0x8a7aa0];
const TRIMS = [0xe8dcc0, 0x2e4a44, 0x3a3240, 0xd0c8b8, 0x5a3a2a];
const AWNINGS = [0xc8303a, 0x2f8a5a, 0x2f5aa8, 0xd88a2a, 0x7a3a9a];
const LIT = [0xffc874, 0xffb35c, 0xffd99a, 0x9fd0ff, 0xff9ab0, 0xffc874];
const BULBS = [0xffd27a, 0xff8a6a, 0xfff1b0, 0x8affd8, 0xff7ad0];

interface Chunk {
  group: THREE.Group;
  index: number;
  steam: THREE.Sprite[];
}

export class Alley {
  readonly group = new THREE.Group();
  private chunks: Chunk[] = [];
  private neons: { row: number; color: number }[];
  private steamTex = softTex("220,225,235", 0.55);
  private haloTex = softTex("255,255,255", 0.9);
  private sky = new THREE.Group();

  constructor(scene: THREE.Scene) {
    scene.add(this.group);
    this.neons = SHOPS.map((_, i) => ({ row: i, color: NEON[i % NEON.length]! }));
    this.buildSky(scene);
    // One chunk starts behind the runner, so the street runs on under the camera.
    for (let i = 0; i < CHUNKS; i++) this.chunks.push(this.buildChunk(i - 1));
  }

  /** A night sky dome (fading into the fog at the horizon), a moon with a halo, and stars. */
  private buildSky(scene: THREE.Scene): void {
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(320, 24, 12),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {},
        vertexShader: `varying vec3 vDir; void main() { vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `varying vec3 vDir; void main() {
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 horizon = vec3(0.078, 0.078, 0.157);
          vec3 glow = vec3(0.16, 0.09, 0.22);
          vec3 top = vec3(0.016, 0.02, 0.05);
          vec3 c = mix(horizon, glow, smoothstep(0.0, 0.12, h) * (1.0 - smoothstep(0.12, 0.4, h)));
          c = mix(c, top, smoothstep(0.15, 0.85, h));
          gl_FragColor = vec4(c, 1.0); }`,
      }),
    );
    dome.renderOrder = -10;
    this.sky.add(dome);
    // The moon, ahead and up, where the alley opens to the sky.
    const moonDir = new THREE.Vector3(0.12, Math.sin(0.3), Math.cos(0.3)).normalize();
    const moon = new THREE.Mesh(
      new THREE.CircleGeometry(9, 32),
      new THREE.MeshBasicMaterial({ color: 0xfff4d6, fog: false }),
    );
    moon.position.copy(moonDir).multiplyScalar(300);
    moon.lookAt(0, 0, 0);
    this.sky.add(moon);
    const crater = new THREE.MeshBasicMaterial({ color: 0xe8dcb8, fog: false });
    for (const [x, y, r] of [
      [-2.5, 2, 2],
      [3, -1.5, 1.4],
      [-0.5, -4, 1.1],
    ] as const) {
      const c = new THREE.Mesh(new THREE.CircleGeometry(r, 16), crater);
      c.position.set(x, y, 0.1);
      moon.add(c);
    }
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.haloTex,
        color: 0x8a90d0,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
        fog: false,
      }),
    );
    halo.position.copy(moonDir).multiplyScalar(305);
    halo.scale.setScalar(70);
    this.sky.add(halo);
    // Stars.
    const pts: number[] = [];
    for (let i = 0; i < 500; i++) {
      const a = rnd() * Math.PI * 2;
      const e = 0.15 + rnd() * 1.3;
      pts.push(Math.cos(a) * Math.cos(e) * 290, Math.sin(e) * 290, Math.sin(a) * Math.cos(e) * 290);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    this.sky.add(
      new THREE.Points(
        sg,
        new THREE.PointsMaterial({
          color: 0xdfe6ff,
          size: 1.6,
          sizeAttenuation: false,
          fog: false,
        }),
      ),
    );
    scene.add(this.sky);
  }

  private buildChunk(index: number): Chunk {
    const group = new THREE.Group();
    const steam: THREE.Sprite[] = [];
    this.group.add(group);
    const kit = new SceneryKit();
    const L = SECTION_LENGTH;
    // The street: wet asphalt (the chunk's lamps make pools of light on it).
    kit.addTex(
      group,
      tileUv(
        at(new THREE.PlaneGeometry(ALLEY_HALF * 2, L), [0, 0, L / 2], [-Math.PI / 2, 0, 0]),
        ALLEY_HALF * 2,
        L,
        4,
      ),
      "asphalt",
      0xe4e8f2,
    );
    for (const side of [-1, 1]) {
      // Wall space: u along the alley, v up, n out from the wall toward the middle.
      const P = (u: number, v: number, n: number): V3 => [side * (ALLEY_HALF - n), v, u];
      const face = -side * (Math.PI / 2);
      /** A flat panel on the wall, facing the alley. */
      const panel = (w: number, h: number, u: number, v: number, n: number) =>
        at(new THREE.PlaneGeometry(w, h), P(u, v, n), [0, face, 0]);

      // The sidewalk along this wall: slabs with a kerb.
      kit.addTex(
        group,
        tileUv(at(box(WALK, 0.16, L), P(L / 2, 0.08, WALK / 2)), 1, L, 1.2),
        "slab",
        0xffffff,
        false,
      );
      kit.add(group, at(box(0.14, 0.17, L), P(L / 2, 0.085, WALK - 0.02)), 0x9a9ca6);

      const harbor = side === 1 && index % 5 === 3;
      const slots = harbor ? [0, 2] : [0, 1, 2];
      for (const b of slots) {
        const w = L / 3;
        const u0 = b * w;
        this.building(kit, group, side, P, panel, u0 + 0.15, w - 0.3, steam);
      }
      if (harbor) this.harbor(kit, group, side, P);
    }

    // Overhead: festoon lights, cables and laundry (high above the scaffolding).
    if (rnd() < 0.6) {
      const z = 4 + rnd() * (L - 8);
      const y = 8.4 + rnd() * 0.8;
      const pts: V3[] = [];
      for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        pts.push([
          -ALLEY_HALF + t * ALLEY_HALF * 2,
          y - Math.sin(t * Math.PI) * 0.9,
          z + (t - 0.5) * 3,
        ]);
      }
      kit.add(group, tube(pts, 0.012, 24, 3), 0x15161a, false);
      for (let i = 1; i < 12; i++) {
        const p = pts[i]!;
        kit.glow(group, at(ball(0.07, 8, 6), [p[0], p[1] - 0.1, p[2]]), BULBS[i % BULBS.length]!);
      }
    }
    for (let k = 0; k < 2; k++) {
      const z = rnd() * L;
      const y = 10 + rnd() * 3;
      const sag = 0.6 + rnd() * 0.8;
      const pts: V3[] = [];
      for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        pts.push([
          -ALLEY_HALF - 0.5 + t * (ALLEY_HALF * 2 + 1),
          y - Math.sin(t * Math.PI) * sag,
          z + (rnd() - 0.5) * 0.4,
        ]);
      }
      kit.add(group, tube(pts, 0.018, 16, 3), 0x101114, false);
    }
    if (rnd() < 0.7) {
      const z = rnd() * L;
      const y = 7.6 + rnd() * 0.8;
      kit.add(
        group,
        at(cyl(0.012, 0.012, ALLEY_HALF * 2, 3), [0, y, z], [0, 0, Math.PI / 2]),
        0x3a3d48,
        false,
      );
      for (let i = 0; i < 6; i++) {
        const x = -ALLEY_HALF + 1 + (i * (ALLEY_HALF * 2 - 2)) / 5;
        const c = pick([0xc85a5a, 0x5a7ac8, 0xe8e2d0, 0x7aa85a, 0xd8b85a, 0xb87ac8]);
        const shirt = rnd() < 0.5;
        kit.add(
          group,
          at(box(shirt ? 0.55 : 0.4, shirt ? 0.55 : 0.8, 0.03), [x, y - (shirt ? 0.3 : 0.42), z]),
          c,
        );
        if (shirt) kit.add(group, at(box(0.85, 0.18, 0.03), [x, y - 0.1, z]), c);
      }
    }

    // Wall lamps with soft light cones.
    for (let i = 0; i < 2; i++) {
      const side = i % 2 ? 1 : -1;
      const z = i * 15 + 6 + rnd() * 3;
      const x = side * (ALLEY_HALF - 0.45);
      kit.add(group, at(box(0.5, 0.06, 0.08), [side * (ALLEY_HALF - 0.25), 4.45, z]), 0x1c1d22);
      kit.add(group, at(cyl(0.08, 0.26, 0.2, 10), [x, 4.35, z]), 0x23402e);
      kit.glow(group, at(ball(0.12, 10, 6), [x, 4.22, z]), 0xfff0c0);
      // Its soft light cone, and the pool of light it throws (lit in the scenery shader).
      kit.additive(
        at(new THREE.ConeGeometry(1.25, 4.2, 18, 1, true), [x, 2.1, z]),
        0xffc27a,
        0.1,
        "gradient",
      );
      kit.lamp(new THREE.Vector3(x, 4.2, z), 1.25);
    }
    // Steam vents and puddles; manhole covers in the street.
    if (rnd() < 0.7) {
      const side = rnd() < 0.5 ? -1 : 1;
      const vz = 3 + rnd() * (L - 6);
      const vx = side * (ALLEY_HALF - WALK - 0.6);
      kit.add(group, at(box(0.9, 0.05, 0.9), [vx, 0.025, vz]), 0x6a6e78);
      for (let i = 0; i < 4; i++)
        kit.add(group, at(box(0.8, 0.06, 0.06), [vx, 0.03, vz - 0.3 + i * 0.2]), 0x16171c, false);
      for (let i = 0; i < 3; i++) {
        const s = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: this.steamTex, transparent: true, depthWrite: false }),
        );
        s.position.set(vx, 0.4, vz);
        s.userData = { base: new THREE.Vector3(vx, 0, vz), t: i / 3 };
        group.add(s);
        steam.push(s);
      }
    }
    for (let i = 0; i < 2; i++) {
      const x = (Math.floor(rnd() * 3) - 1) * LANE_WIDTH;
      const z = rnd() * L;
      kit.add(
        group,
        at(new THREE.CylinderGeometry(0.55, 0.55, 0.03, 18), [x, 0.012, z]),
        0x2e3038,
        false,
      );
      for (const r of [0.2, 0.38])
        kit.add(
          group,
          at(new THREE.TorusGeometry(r, 0.025, 4, 18), [x, 0.03, z], [Math.PI / 2, 0, 0]),
          0x1a1b21,
          false,
        );
    }
    // Puddles: a soft wet sheen that picks up the sky and neon (never darker than the street).
    for (let i = 0; i < 3; i++)
      kit.additive(
        at(
          new THREE.PlaneGeometry(2.6 + rnd() * 2, 2.6 + rnd() * 2),
          [(rnd() - 0.5) * (ALLEY_HALF - WALK) * 1.8, 0.02, rnd() * L],
          [-Math.PI / 2, 0, rnd() * 3],
          [1, 0.6 + rnd() * 0.6, 1],
        ),
        0x3a5a9a,
        0.55,
      );
    kit.build(group);
    const chunk = { group, index, steam };
    group.position.z = index * L;
    return chunk;
  }

  /** One building on one side: its mass, facade, windows, shopfront and the clutter on it. */
  private building(
    kit: SceneryKit,
    group: THREE.Group,
    side: number,
    P: (u: number, v: number, n: number) => V3,
    panel: (w: number, h: number, u: number, v: number, n: number) => THREE.BufferGeometry,
    u0: number,
    w: number,
    steam: THREE.Sprite[],
  ): void {
    void steam;
    const floors = 3 + Math.floor(rnd() * 5);
    const H = floors * FLOOR + 1;
    const uc = u0 + w / 2;
    const isBrick = rnd() < 0.6;
    const base = isBrick ? pick(BRICKS) : pick(PLASTERS);
    const trim = pick(TRIMS);
    const dark = shade(base, -0.45);
    // The mass behind the facade (its outline draws the skyline), and the facade itself.
    kit.add(group, at(box(5, H, w), P(uc, H / 2, -2.5)), shade(base, -0.55));
    kit.addTex(
      group,
      tileUv(panel(w, H, uc, H / 2, 0.005), w, H, isBrick ? 1.6 : 4, rnd()),
      isBrick ? "brick" : "plaster",
      base,
    );
    // Cornice and parapet at the top; ledges between floors; a darker plinth.
    kit.add(group, at(box(0.5, 0.35, w + 0.2), P(uc, H - 0.2, 0.2)), trim);
    kit.add(group, at(box(0.3, 0.12, w + 0.1), P(uc, H - 0.48, 0.12)), shade(trim, -0.3));
    for (let f = 1; f < floors; f++)
      kit.add(group, at(box(0.16, 0.14, w), P(uc, f * FLOOR + 0.05, 0.08)), shade(base, -0.3));
    kit.add(group, at(box(0.1, 0.5, w), P(uc, 0.25 + 0.16, 0.05)), dark);

    // Windows on the upper floors.
    const cols = Math.max(2, Math.round(w / 2.6));
    const ww = 1.05;
    const wh = 1.55;
    for (let f = 1; f < floors; f++)
      for (let c = 0; c < cols; c++) {
        const u = u0 + ((c + 0.5) * w) / cols;
        const v = f * FLOOR + 1.55;
        this.window(kit, group, P, panel, u, v, ww, wh, trim);
        // An AC unit or a flower box under some windows.
        const r = rnd();
        if (r < 0.13) {
          kit.add(group, at(box(0.55, 0.42, 0.7), P(u, v - wh / 2 - 0.35, 0.3)), 0xb8bcc4);
          for (let k = 0; k < 4; k++)
            kit.add(
              group,
              at(box(0.02, 0.3, 0.6), P(u - 0.22 + k * 0.15, v - wh / 2 - 0.35, 0.58)),
              0x5a5e68,
              false,
            );
        } else if (r < 0.22) {
          kit.add(group, at(box(0.3, 0.2, ww + 0.1), P(u, v - wh / 2 - 0.2, 0.2)), 0x7a4a2a);
          for (let k = 0; k < 4; k++)
            kit.add(
              group,
              at(ball(0.13, 8, 6), P(u - 0.4 + k * 0.27, v - wh / 2 - 0.05, 0.22)),
              pick([0x3f8a3a, 0x2e6a3a, 0xd84a6a, 0xe8c83a]),
            );
        }
      }

    // Street level: a shopfront, a back door or a roll-up shutter.
    const kind = rnd();
    if (kind < 0.45) {
      // A lit shop window under a striped awning, with a neon sign above.
      const sw = Math.min(w - 2, 4.2);
      kit.add(group, at(box(0.16, 2.1, sw + 0.3), P(uc, 1.35, 0.06)), trim);
      kit.glow(group, panel(sw, 1.8, uc, 1.35, 0.15), pick([0xffd08a, 0xffe6b0, 0xbfe6ff]));
      kit.lamp(new THREE.Vector3(...P(uc, 1.4, 1.0)), 0.6, 0xffd8a0);
      for (let k = 1; k < 3; k++)
        kit.add(
          group,
          at(box(0.06, 1.8, 0.07), P(uc - sw / 2 + (k * sw) / 3, 1.35, 0.17)),
          trim,
          false,
        );
      // Silhouettes of shelves behind the glass.
      for (let k = 0; k < 2; k++)
        kit.add(group, at(box(0.02, 0.06, sw - 0.2), P(uc, 0.85 + k * 0.5, 0.16)), 0x6a4a2a, false);
      const aw = sw + 0.6;
      const color = pick(AWNINGS);
      kit.addTex(
        group,
        tileUv(at(box(1.1, 0.05, aw), P(uc, 2.85, 0.55), [0, 0, side * 0.38]), aw, 1, 1.0),
        "stripes",
        color,
        true,
      );
      kit.addTex(
        group,
        tileUv(at(box(0.04, 0.28, aw), P(uc, 2.52, 1.08)), aw, 1, 1.0),
        "stripes",
        color,
        true,
      );
      if (rnd() < 0.8) this.neon(group, kit, P, uc, 4.0 + rnd() * 0.6);
    } else if (kind < 0.75) {
      // A back door with a step, its own little lamp, and maybe a neon sign.
      const du = u0 + 1.2 + rnd() * (w - 2.4);
      kit.add(group, at(box(0.14, 2.35, 1.3), P(du, 1.17 + 0.16, 0.03)), trim);
      kit.add(
        group,
        at(box(0.1, 2.15, 1.05), P(du, 1.08 + 0.16, 0.09)),
        pick([0x2e5a4a, 0x5a2e2e, 0x2e3a5a, 0x3a3a3e]),
      );
      kit.add(group, at(ball(0.045, 8, 6), P(du + 0.35, 1.2, 0.17)), 0xd0b060, false);
      kit.add(group, at(box(0.5, 0.16, 1.5), P(du, 0.24, 0.25)), 0x6a6c74);
      kit.add(group, at(box(0.22, 0.14, 0.22), P(du, 2.75, 0.12)), 0x1c1d22);
      kit.glow(group, at(ball(0.08, 8, 6), P(du, 2.62, 0.16)), 0xfff0c0);
      kit.lamp(new THREE.Vector3(...P(du, 2.62, 0.4)), 0.7);
      if (rnd() < 0.5) this.neon(group, kit, P, du + (rnd() < 0.5 ? -2 : 2), 3.6 + rnd());
    } else {
      // A roll-up shutter.
      const sw = Math.min(w - 2, 3.2);
      const su = u0 + 1 + rnd() * (w - 2 - sw) + sw / 2;
      kit.add(group, at(box(0.18, 2.7, sw + 0.3), P(su, 1.5, 0.06)), 0x3a3c44);
      kit.addTex(
        group,
        tileUv(panel(sw, 2.4, su, 1.36, 0.16), sw, 2.4, 1.2),
        "shutter",
        pick([0xb0b4bc, 0x9aa4b4, 0xb8a890]),
      );
      kit.add(group, at(box(0.3, 0.3, sw + 0.3), P(su, 2.75, 0.16)), 0x4a4c54);
    }
    // A drainpipe down one edge, with brackets.
    const pu = u0 + (rnd() < 0.5 ? 0.3 : w - 0.3);
    kit.add(
      group,
      at(cyl(0.07, 0.07, H - 0.3, 8), P(pu, (H - 0.3) / 2, 0.15)),
      pick([0x3a4a44, 0x4a4a52, 0x5a3a30]),
    );
    for (let k = 1; k < floors; k++)
      kit.add(group, at(box(0.12, 0.06, 0.2), P(pu, k * FLOOR + 0.5, 0.1)), 0x22242a, false);
    // A zig-zag fire escape on taller buildings.
    if (floors >= 4 && rnd() < 0.55)
      this.fireEscape(kit, group, P, u0 + w / 2 + (rnd() - 0.5) * 2, floors);
    // On the roof: a water tower, or vents and an antenna.
    if (rnd() < 0.35) this.waterTower(kit, group, P, uc + (rnd() - 0.5) * 3, H);
    else if (rnd() < 0.6) {
      kit.add(group, at(box(1.2, 0.8, 1.4), P(uc - 1, H + 0.4, -1.5)), 0x4a4c54);
      kit.add(group, at(cyl(0.03, 0.03, 3, 4), P(uc + 1.5, H + 1.5, -1)), 0x22242a, false);
      kit.add(group, at(box(0.03, 0.03, 1.2), P(uc + 1.5, H + 2.6, -1)), 0x22242a, false);
    }
    // Clutter on the sidewalk: trash bags, a bin, boxes.
    for (let k = 0; k < 2; k++) {
      const u = u0 + 0.6 + rnd() * (w - 1.2);
      const r = rnd();
      if (r < 0.45)
        for (let j = 0; j < 3; j++)
          kit.add(
            group,
            at(
              ball(0.32, 10, 8),
              P(u + (j - 1) * 0.45, 0.42, 0.45 + (j % 2) * 0.25),
              [0, rnd() * 3, 0],
              [1, 0.8, 1],
            ),
            pick([0x141519, 0x1d2a1d, 0x1c1c28]),
          );
      else if (r < 0.75) {
        const c = pick([0x2e6a4a, 0x2e4a7a, 0x5a5c64]);
        kit.add(group, at(cyl(0.36, 0.32, 0.95, 12), P(u, 0.64, 0.5)), c);
        kit.add(group, at(cyl(0.39, 0.39, 0.06, 12), P(u, 1.13, 0.5)), shade(c, -0.25));
      } else
        for (let j = 0; j < 2; j++)
          kit.add(
            group,
            at(box(0.55, 0.45, 0.6), P(u + j * 0.2, 0.39 + j * 0.45, 0.45), [0, rnd() * 0.5, 0]),
            0xa8804a,
          );
    }
  }

  /** A framed window: lit (warm or cool, maybe curtains or a blind) or dark. */
  private window(
    kit: SceneryKit,
    group: THREE.Group,
    P: (u: number, v: number, n: number) => V3,
    panel: (w: number, h: number, u: number, v: number, n: number) => THREE.BufferGeometry,
    u: number,
    v: number,
    w: number,
    h: number,
    trim: number,
  ): void {
    kit.add(group, at(box(0.1, h + 0.2, w + 0.2), P(u, v, 0.03)), trim);
    const lit = rnd() < 0.55;
    if (lit) {
      const c = pick(LIT);
      kit.glow(group, panel(w, h, u, v, 0.085), c);
      const r = rnd();
      if (r < 0.3)
        // Curtains drawn to the sides.
        for (const s of [-1, 1])
          kit.glow(group, panel(w * 0.28, h, u + s * w * 0.36, v, 0.09), shade(c, -0.45));
      else if (r < 0.5) kit.glow(group, panel(w, h * 0.4, u, v + h * 0.3, 0.09), shade(c, -0.35));
    } else kit.add(group, panel(w, h, u, v, 0.085), pick([0x10141f, 0x161b2a, 0x0d1018]), false);
    // Glazing bars, sill and lintel.
    kit.add(group, at(box(0.04, h, 0.05), P(u, v, 0.1)), trim, false);
    kit.add(group, at(box(0.04, 0.05, w), P(u, v + 0.1, 0.1)), trim, false);
    kit.add(group, at(box(0.24, 0.09, w + 0.4), P(u, v - h / 2 - 0.13, 0.12)), shade(trim, -0.15));
    kit.add(group, at(box(0.14, 0.16, w + 0.34), P(u, v + h / 2 + 0.16, 0.07)), shade(trim, -0.15));
  }

  /** A neon sign on an arm, standing out from the wall, with a glow halo and a patch on the ground. */
  private neon(
    group: THREE.Group,
    kit: SceneryKit,
    P: (u: number, v: number, n: number) => V3,
    u: number,
    v: number,
  ): void {
    const n = this.neons[Math.floor(rnd() * this.neons.length)]!;
    const [x, , z] = P(u, v, 1.0);
    const side = Math.sign(x);
    // Back plate and arm (outlined), then the glowing face on both sides.
    kit.add(group, at(box(0.9, 0.08, 0.08), P(u, v + 0.55, 0.5)), 0x1c1d22);
    kit.add(group, at(box(1.6, 0.75, 0.12), P(u, v, 1.05)), 0x101116);
    // The lit face looks back down the alley, at the runner coming (from the atlas).
    kit.sign(at(new THREE.PlaneGeometry(1.5, 0.66), [x, v, z - 0.065], [0, Math.PI, 0]), n.row);
    // A halo round the sign, and its colour on the wet ground.
    kit.additive(
      at(new THREE.PlaneGeometry(3.4, 2.2), [x, v, z - 0.1], [0, Math.PI, 0]),
      n.color,
      0.35,
    );
    kit.additive(
      at(
        new THREE.PlaneGeometry(3.6, 3.6),
        [side * (ALLEY_HALF - 1.6), 0.03, z],
        [-Math.PI / 2, 0, 0],
      ),
      n.color,
      0.22,
    );
  }

  /** Iron fire escape: a landing per floor with railings, stairs zig-zagging between them. */
  private fireEscape(
    kit: SceneryKit,
    group: THREE.Group,
    P: (u: number, v: number, n: number) => V3,
    u: number,
    floors: number,
  ): void {
    const iron = 0x26302c;
    const len = 3.4;
    for (let f = 1; f < floors; f++) {
      const y = f * FLOOR + 0.05;
      kit.add(group, at(box(1.2, 0.07, len), P(u, y, 0.62)), iron);
      kit.add(group, at(box(0.05, 0.05, len), P(u, y + 0.95, 1.2)), iron);
      kit.add(group, at(box(0.04, 0.04, len), P(u, y + 0.5, 1.2)), iron, false);
      for (const e of [-1, 1])
        kit.add(group, at(box(1.2, 0.05, 0.05), P(u + (e * len) / 2, y + 0.95, 0.62)), iron, false);
      for (let k = 0; k <= 8; k++)
        kit.add(
          group,
          at(box(0.025, 0.95, 0.025), P(u - len / 2 + (k * len) / 8, y + 0.48, 1.2)),
          iron,
          false,
        );
      if (f < floors - 1) {
        // Stairs up to the next landing, alternating direction.
        const dir = f % 2 ? 1 : -1;
        const rise = FLOOR;
        const run = len - 0.8;
        const ang = Math.atan2(rise, run);
        kit.add(
          group,
          at(box(0.6, 0.06, Math.hypot(rise, run)), P(u, y + rise / 2, 0.34), [dir * ang, 0, 0]),
          shade(iron, 0.1),
        );
      }
    }
    // The drop-ladder below the first landing.
    for (const s of [-0.22, 0.22])
      kit.add(
        group,
        at(box(0.04, 2.2, 0.04), P(u + len / 2 - 0.4 + s, FLOOR - 1.05, 1.05)),
        iron,
        false,
      );
    for (let k = 0; k < 6; k++)
      kit.add(
        group,
        at(box(0.03, 0.03, 0.44), P(u + len / 2 - 0.4, FLOOR - 0.2 - k * 0.35, 1.05)),
        iron,
        false,
      );
  }

  private waterTower(
    kit: SceneryKit,
    group: THREE.Group,
    P: (u: number, v: number, n: number) => V3,
    u: number,
    H: number,
  ): void {
    const wood = 0x6a4a32;
    const n = -2.2;
    for (const [a, b] of [
      [-0.7, -0.7],
      [0.7, -0.7],
      [-0.7, 0.7],
      [0.7, 0.7],
    ] as const)
      kit.add(group, at(cyl(0.06, 0.06, 1.6, 5), P(u + a, H + 0.8, n + b)), 0x22242a);
    kit.add(group, at(box(1.8, 0.1, 1.8), P(u, H + 1.6, n)), 0x2a2c32);
    kit.add(group, at(cyl(1.0, 1.0, 2.0, 14), P(u, H + 2.65, n)), wood);
    for (const y of [0.4, 1.0, 1.6])
      kit.add(group, at(cyl(1.03, 1.03, 0.06, 14), P(u, H + 1.65 + y, n)), 0x2a2c32, false);
    kit.add(group, at(new THREE.ConeGeometry(1.15, 0.9, 14), P(u, H + 4.1, n)), shade(wood, -0.25));
  }

  /** The harbor glimpsed through a gap: a quay with a railing and bollards, water, distant lights and a crane. */
  private harbor(
    kit: SceneryKit,
    group: THREE.Group,
    side: number,
    P: (u: number, v: number, n: number) => V3,
  ): void {
    const L = SECTION_LENGTH;
    const u = L / 2;
    const w = L / 3;
    const x0 = side * ALLEY_HALF;
    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(60, w + 10),
      new THREE.MeshStandardMaterial({
        color: 0x0b1a2e,
        roughness: 0.15,
        metalness: 0.6,
        emissive: 0x06101c,
      }),
    );
    water.rotation.x = -Math.PI / 2;
    water.position.set(x0 + side * 33, -0.8, u);
    group.add(water);
    kit.add(group, at(box(6, 0.4, w), [x0 + side * 3, -0.2, u]), 0x5a5c64);
    kit.add(group, at(box(0.06, 0.06, w), [x0 + side * 5.8, 1.0, u]), 0xc8a030);
    for (let k = 0; k <= 6; k++)
      kit.add(
        group,
        at(box(0.05, 1.0, 0.05), [x0 + side * 5.8, 0.5, u - w / 2 + (k * w) / 6]),
        0xc8a030,
        false,
      );
    for (const k of [-1, 1])
      kit.add(group, at(cyl(0.18, 0.22, 0.5, 10), [x0 + side * 5.2, 0.25, u + k * 3]), 0x2a2c32);
    // Distant lights across the water, and a dockside crane.
    for (let i = 0; i < 24; i++)
      kit.glow(
        group,
        at(ball(0.18, 6, 4), [
          x0 + side * (35 + rnd() * 25),
          0.5 + rnd() * 6,
          u + (rnd() - 0.5) * 30,
        ]),
        pick([0xffd27a, 0xff7a7a, 0x9fd8ff]),
      );
    const cx = x0 + side * 38;
    const steel = 0x1a2030;
    kit.add(group, at(box(0.7, 16, 0.7), [cx, 8, u - 2]), steel);
    kit.add(group, at(box(0.7, 16, 0.7), [cx, 8, u + 2]), steel);
    kit.add(group, at(box(0.6, 0.6, 18), [cx, 15.5, u - 4]), steel);
    kit.add(group, at(box(2, 1.6, 2), [cx, 14.5, u]), 0xc8a030);
    kit.glow(group, at(ball(0.25, 6, 4), [cx, 16.3, u - 12]), 0xff3a3a);
    void P;
  }

  /** Keep chunks around the runner; move the sky along; puff steam. */
  update(z: number, time: number): void {
    const L = SECTION_LENGTH;
    const first = Math.floor(z / L) - 1;
    for (const c of this.chunks) {
      if (c.index < first) {
        c.index += CHUNKS;
        c.group.position.z = c.index * L;
      }
      for (const s of c.steam) {
        const u = (time * 0.35 + (s.userData.t as number)) % 1;
        const base = s.userData.base as THREE.Vector3;
        s.position.set(base.x + Math.sin(u * 6 + base.z) * 0.3, 0.3 + u * 3.2, base.z);
        s.scale.setScalar(0.8 + u * 2.2);
        (s.material as THREE.SpriteMaterial).opacity = 0.7 * (1 - u) * Math.min(1, u * 5);
      }
    }
    this.sky.position.set(0, 0, z);
  }
}
