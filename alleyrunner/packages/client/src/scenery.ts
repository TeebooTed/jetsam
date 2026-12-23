// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";
import { SIGNS, TILES, paintAtlas, type Rect, type TileName } from "./atlas";

/**
 * How the alley is drawn cheaply (graphics steps 2–4):
 * - One opaque mesh per 30 m chunk for everything solid (walls, windows, signs, sidewalks, the
 *   ground, clutter) and one additive mesh for everything that glows softly (halos, light cones,
 *   puddle sheen): two draw calls a chunk, all from one texture atlas (atlas.ts).
 * - Lighting without live lights: a dim night ambient and moonlight, plus the chunk's own lamps
 *   (wall lamps, door lamps, shop windows) as fixed positions in the shader, stepped into
 *   cel-shaded pools of light. Lit windows, bulbs and neon are unlit (they glow).
 * - No outlines on scenery: only the people, obstacles and platforms have them.
 */

/** Lamps a chunk can light itself with (the shader's fixed list). */
export const MAX_LAMPS = 8;

/** The atlas every chunk samples: painted now, replaced by the compressed file when it loads. */
const shared = {
  map: { value: makePainted() as THREE.Texture },
  moonDir: { value: new THREE.Vector3(-0.3, 0.8, 0.4).normalize() },
  /** The runner's own warm light (world position, strength): a pool that follows them. */
  runner: { value: new THREE.Vector4(0, -100, 0, 0) },
};

/** Which atlas the scenery is drawing with (for checks). */
export function atlasKind(): string {
  const t = shared.map.value as THREE.Texture & { isCompressedTexture?: boolean };
  return t.isCompressedTexture ? `compressed (format ${t.format})` : "painted";
}

/** Move the runner's light pool (called each frame). */
export function setRunnerLight(x: number, y: number, z: number, strength: number): void {
  shared.runner.value.set(x, y, z, strength);
}

function makePainted(): THREE.Texture {
  const t = new THREE.CanvasTexture(paintAtlas());
  t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = false;
  t.anisotropy = 4;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

/**
 * Swap in the compressed atlas (public/atlas.ktx2) once it's loaded. Kept on the painted one if
 * the file or the device's support is missing.
 */
export function loadCompressedAtlas(renderer: THREE.WebGLRenderer): void {
  const loader = new KTX2Loader().setTranscoderPath("./basis/").detectSupport(renderer);
  loader.load(
    "./atlas.ktx2",
    (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.flipY = false;
      t.anisotropy = 4;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      const old = shared.map.value;
      shared.map.value = t;
      old.dispose();
      loader.dispose();
    },
    undefined,
    () => loader.dispose(),
  );
}

const SOLID_VERT = /* glsl */ `
  attribute vec4 tile;
  attribute float emit;
  varying vec2 vUv;
  varying vec4 vTile;
  varying float vEmit;
  varying vec3 vColor;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vWorld;
  #include <fog_pars_vertex>
  void main() {
    vUv = uv;
    vTile = tile;
    vEmit = emit;
    vColor = color;
    vNormal = normal;
    vPos = position;
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const SOLID_FRAG = /* glsl */ `
  uniform sampler2D map;
  uniform vec3 moonDir;
  uniform vec4 lamps[${MAX_LAMPS}];
  uniform vec3 lampColors[${MAX_LAMPS}];
  uniform vec4 runner;
  varying vec3 vWorld;
  varying vec2 vUv;
  varying vec4 vTile;
  varying float vEmit;
  varying vec3 vColor;
  varying vec3 vNormal;
  varying vec3 vPos;
  #include <fog_pars_fragment>
  void main() {
    // Repeat inside the tile; gradients from the unwrapped coordinates so mipmaps stay smooth.
    vec2 f = fract(vUv);
    vec2 t = vTile.xy + vec2(f.x, 1.0 - f.y) * vTile.zw;
    // The mip level from the unwrapped coordinates (smooth across the repeat), capped so a
    // far-off sample never reads past the tile's border into its neighbours.
    vec2 dx = dFdx(vUv) * vTile.zw * 1024.0;
    vec2 dy = dFdy(vUv) * vTile.zw * 1024.0;
    float lod = clamp(0.5 * log2(max(dot(dx, dx), dot(dy, dy))), 0.0, 3.5);
    vec4 tex = textureLod(map, t, lod);
    vec3 albedo = tex.rgb * vColor;
    vec3 c;
    if (vEmit > 0.5) c = albedo;
    else {
      vec3 n = normalize(vNormal);
      // Night: a cool sky above, a dark ground bounce, and moonlight in two cel steps.
      vec3 light = mix(vec3(0.10, 0.09, 0.15), vec3(0.30, 0.34, 0.56), n.y * 0.5 + 0.5);
      float m = dot(n, moonDir);
      light += vec3(0.16, 0.19, 0.34) * (m > 0.45 ? 1.0 : m > 0.05 ? 0.5 : 0.0);
      // The chunk's lamps: soft pools of warm light, stepped into bands like the characters.
      vec3 pool = vec3(0.0);
      for (int i = 0; i < ${MAX_LAMPS}; i++) {
        vec3 d = lamps[i].xyz - vPos;
        float k = lamps[i].w / (1.0 + dot(d, d) * 0.3) * max(dot(n, normalize(d)), 0.0);
        float b = k > 0.75 ? 1.0 : k > 0.35 ? 0.6 : k > 0.12 ? 0.3 : 0.0;
        pool += lampColors[i] * b;
      }
      vec3 rd = runner.xyz - vWorld;
      float rk = runner.w / (1.0 + dot(rd, rd) * 0.25) * max(dot(n, normalize(rd)), 0.0);
      pool += vec3(1.0, 0.85, 0.69) * (rk > 0.6 ? 0.8 : rk > 0.25 ? 0.45 : rk > 0.08 ? 0.2 : 0.0);
      c = albedo * (light + pool);
    }
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

const GLOW_VERT = /* glsl */ `
  attribute vec4 tile;
  varying vec2 vUv;
  varying vec4 vTile;
  varying vec3 vColor;
  varying float vFade;
  uniform float fogNear;
  uniform float fogFar;
  void main() {
    vUv = uv;
    vTile = tile;
    vColor = color;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float depth = -mvPosition.z;
    // Fade out right beside the camera (no haze across the screen) and into the fog.
    vFade = smoothstep(2.0, 7.0, depth) * (1.0 - smoothstep(fogNear, fogFar, depth));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const GLOW_FRAG = /* glsl */ `
  uniform sampler2D map;
  varying vec2 vUv;
  varying vec4 vTile;
  varying vec3 vColor;
  varying float vFade;
  void main() {
    vec2 f = clamp(vUv, 0.0, 1.0);
    float a = texture2D(map, vTile.xy + vec2(f.x, 1.0 - f.y) * vTile.zw).r;
    gl_FragColor = vec4(vColor * a * vFade, 1.0);
    #include <colorspace_fragment>
  }
`;

const fogUniforms = THREE.UniformsUtils.clone(THREE.UniformsLib.fog);

/** A chunk's solid material: the shared atlas and fog, and this chunk's own lamps. */
function solidMaterial(lamps: THREE.Vector4[], colors: THREE.Color[]): THREE.ShaderMaterial {
  const L = [...lamps];
  const C = [...colors];
  while (L.length < MAX_LAMPS) {
    L.push(new THREE.Vector4(0, -100, 0, 0));
    C.push(new THREE.Color(0, 0, 0));
  }
  return new THREE.ShaderMaterial({
    vertexShader: SOLID_VERT,
    fragmentShader: SOLID_FRAG,
    vertexColors: true,
    fog: true,
    uniforms: {
      ...fogUniforms,
      map: shared.map,
      moonDir: shared.moonDir,
      runner: shared.runner,
      lamps: { value: L },
      lampColors: { value: C },
    },
  });
}

const glowMaterial = new THREE.ShaderMaterial({
  vertexShader: GLOW_VERT,
  fragmentShader: GLOW_FRAG,
  vertexColors: true,
  fog: true,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide,
  uniforms: { ...fogUniforms, map: shared.map },
});

interface Part {
  geo: THREE.BufferGeometry;
  color: THREE.Color;
  tile: Rect;
  emit: number;
  /** Stretched once over the tile (not repeated). */
  once: boolean;
}

/**
 * Collects a chunk's scenery and merges it into two meshes. Same calls as the characters' Kit
 * (toon.ts), so the alley code reads the same; the joint argument is the chunk group.
 */
export class SceneryKit {
  private solid: Part[] = [];
  private glows: Part[] = [];
  private lamps: THREE.Vector4[] = [];
  private lampColors: THREE.Color[] = [];

  /** A plain shape (lit by the night and the chunk's lamps). */
  add(_g: THREE.Object3D, geo: THREE.BufferGeometry, color: number, _line = false): this {
    this.solid.push({ geo, color: new THREE.Color(color), tile: TILES.white, emit: 0, once: true });
    return this;
  }

  /** A glowing shape (unlit: lit windows, bulbs). */
  glow(_g: THREE.Object3D, geo: THREE.BufferGeometry, color: number): this {
    this.solid.push({ geo, color: new THREE.Color(color), tile: TILES.white, emit: 1, once: true });
    return this;
  }

  /** A textured shape: the tile repeats by the shape's UVs (see toon.ts tileUv). */
  addTex(
    _g: THREE.Object3D,
    geo: THREE.BufferGeometry,
    tile: TileName,
    color = 0xffffff,
    _line = false,
  ): this {
    this.solid.push({
      geo,
      color: new THREE.Color(color),
      tile: TILES[tile],
      emit: 0,
      once: false,
    });
    return this;
  }

  /** A neon sign's face (glowing). */
  sign(geo: THREE.BufferGeometry, row: number): this {
    this.solid.push({
      geo,
      color: new THREE.Color(0xffffff),
      tile: SIGNS[row]!,
      emit: 1,
      once: true,
    });
    return this;
  }

  /** A soft additive glow: "soft" for halos and sheen, "gradient" for light cones. */
  additive(
    geo: THREE.BufferGeometry,
    color: number,
    strength: number,
    tile: TileName = "soft",
  ): this {
    this.glows.push({
      geo,
      color: new THREE.Color(color).multiplyScalar(strength),
      tile: TILES[tile],
      emit: 0,
      once: true,
    });
    return this;
  }

  /** A light the chunk's scenery is lit by (chunk space), with its strength and colour. */
  lamp(p: THREE.Vector3, strength: number, color = 0xffc27a): this {
    if (this.lamps.length < MAX_LAMPS) {
      this.lamps.push(new THREE.Vector4(p.x, p.y, p.z, strength));
      this.lampColors.push(new THREE.Color(color));
    }
    return this;
  }

  build(group: THREE.Object3D): void {
    if (this.solid.length)
      group.add(new THREE.Mesh(merge(this.solid), solidMaterial(this.lamps, this.lampColors)));
    if (this.glows.length) group.add(new THREE.Mesh(merge(this.glows), glowMaterial));
    this.solid = [];
    this.glows = [];
    this.lamps = [];
    this.lampColors = [];
  }
}

function merge(parts: Part[]): THREE.BufferGeometry {
  const geos = parts.map(({ geo, color, tile, emit, once }) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes))
      if (k !== "position" && k !== "normal" && k !== "uv") g.deleteAttribute(k);
    const n = g.attributes.position!.count;
    if (!g.attributes.uv)
      g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    if (!g.attributes.normal) g.computeVertexNormals();
    if (once) {
      // Keep stretched tiles just inside 0..1, so the repeat never wraps at their edges.
      const uv = g.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < n; i++)
        uv.setXY(
          i,
          0.002 + Math.min(1, Math.max(0, uv.getX(i))) * 0.996,
          0.002 + Math.min(1, Math.max(0, uv.getY(i))) * 0.996,
        );
    }
    const col = new Float32Array(n * 3);
    const til = new Float32Array(n * 4);
    const em = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      col.set([color.r, color.g, color.b], i * 3);
      til.set(tile, i * 4);
      em[i] = emit;
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    g.setAttribute("tile", new THREE.BufferAttribute(til, 4));
    g.setAttribute("emit", new THREE.BufferAttribute(em, 1));
    return g;
  });
  const m = mergeGeometries(geos, false)!;
  m.computeBoundingSphere();
  return m;
}
