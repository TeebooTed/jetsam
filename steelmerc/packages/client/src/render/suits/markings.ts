// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import type { Emblem } from "@steelmerc/shared";

/** Draw one of the 8 original emblems into a 2D context, centered in a size×size box. */
export function drawEmblem(
  g: CanvasRenderingContext2D,
  emblem: Emblem,
  size: number,
  fill: string,
  outline = "rgba(0,0,0,0.65)",
): void {
  const s = size / 100;
  g.save();
  g.scale(s, s);
  g.lineJoin = "round";
  g.lineCap = "round";
  const path = new Path2D();
  switch (emblem) {
    case "anchor":
      path.arc(50, 20, 8, 0, Math.PI * 2);
      path.rect(46, 26, 8, 52);
      path.rect(30, 34, 40, 7);
      path.moveTo(16, 58);
      path.quadraticCurveTo(22, 88, 50, 88);
      path.quadraticCurveTo(78, 88, 84, 58);
      path.lineTo(76, 62);
      path.quadraticCurveTo(70, 80, 50, 80);
      path.quadraticCurveTo(30, 80, 24, 62);
      path.closePath();
      break;
    case "gull":
      path.moveTo(8, 52);
      path.quadraticCurveTo(28, 26, 50, 50);
      path.quadraticCurveTo(72, 26, 92, 52);
      path.quadraticCurveTo(72, 38, 50, 62);
      path.quadraticCurveTo(28, 38, 8, 52);
      break;
    case "trident":
      path.rect(46, 30, 8, 62);
      path.moveTo(50, 6);
      path.lineTo(58, 26);
      path.lineTo(42, 26);
      path.closePath();
      path.moveTo(22, 14);
      path.lineTo(30, 30);
      path.lineTo(22, 44);
      path.lineTo(74, 44);
      path.lineTo(78, 30);
      path.lineTo(86, 14);
      path.lineTo(70, 30);
      path.lineTo(68, 38);
      path.lineTo(32, 38);
      path.lineTo(30, 30);
      path.closePath();
      break;
    case "compass":
      path.moveTo(50, 4);
      path.lineTo(60, 40);
      path.lineTo(96, 50);
      path.lineTo(60, 60);
      path.lineTo(50, 96);
      path.lineTo(40, 60);
      path.lineTo(4, 50);
      path.lineTo(40, 40);
      path.closePath();
      break;
    case "wave":
      path.moveTo(6, 70);
      path.bezierCurveTo(20, 20, 60, 10, 74, 40);
      path.bezierCurveTo(62, 30, 50, 40, 56, 52);
      path.bezierCurveTo(66, 62, 84, 56, 94, 50);
      path.lineTo(94, 86);
      path.lineTo(6, 86);
      path.closePath();
      break;
    case "star":
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 46 : 19;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const x = 50 + Math.cos(a) * r;
        const y = 52 + Math.sin(a) * r;
        if (i === 0) path.moveTo(x, y);
        else path.lineTo(x, y);
      }
      path.closePath();
      break;
    case "gear":
      for (let i = 0; i < 16; i++) {
        const r = i % 2 === 0 ? 44 : 34;
        const a0 = (i * Math.PI) / 8 - 0.12;
        const a1 = (i * Math.PI) / 8 + 0.12;
        path.lineTo(50 + Math.cos(a0) * r, 50 + Math.sin(a0) * r);
        path.lineTo(50 + Math.cos(a1) * r, 50 + Math.sin(a1) * r);
      }
      path.closePath();
      path.moveTo(64, 50);
      path.arc(50, 50, 14, 0, Math.PI * 2, true);
      break;
    case "lighthouse":
      path.moveTo(38, 92);
      path.lineTo(44, 34);
      path.lineTo(56, 34);
      path.lineTo(62, 92);
      path.closePath();
      path.rect(40, 22, 20, 12);
      path.moveTo(36, 22);
      path.lineTo(50, 10);
      path.lineTo(64, 22);
      path.closePath();
      path.moveTo(60, 26);
      path.lineTo(94, 14);
      path.lineTo(94, 38);
      path.closePath();
      break;
  }
  g.lineWidth = 6;
  g.strokeStyle = outline;
  g.stroke(path);
  g.fillStyle = fill;
  g.fill(path, "evenodd");
  g.restore();
}

export function emblemDataUrl(emblem: Emblem, fill = "#e8e4d8", size = 64): string {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  drawEmblem(c.getContext("2d")!, emblem, size, fill);
  return c.toDataURL();
}

export function emblemTexture(emblem: Emblem, fill: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  drawEmblem(c.getContext("2d")!, emblem, 256, fill);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Callsign stenciled in a light paint, 4:1 aspect. */
export function callsignTexture(text: string, fill = "#ece8dc"): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = fill;
  g.font = "bold 92px Impact, 'Arial Narrow', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  let size = 92;
  while (g.measureText(text).width > 490 && size > 30) {
    size -= 4;
    g.font = `bold ${size}px Impact, 'Arial Narrow', sans-serif`;
  }
  g.fillText(text, 256, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/**
 * Paint pattern injected into armor materials. Works in part space so it follows the suit as it
 * moves. 0 solid, 1 split (as authored), 2 stripes (accent bands), 3 camo (three-color blotches).
 */
export function applyPattern(
  mat: THREE.MeshStandardMaterial,
  pattern: number,
  colors: { b: string; c: string },
): void {
  if (pattern < 2) return;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uPattern = { value: pattern };
    shader.uniforms.uColB = { value: new THREE.Color(colors.b) };
    shader.uniforms.uColC = { value: new THREE.Color(colors.c) };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vPatPos;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvPatPos = position;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vPatPos;
uniform int uPattern;
uniform vec3 uColB;
uniform vec3 uColC;
float pHash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float pNoise(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(pHash(i), pHash(i + vec3(1,0,0)), f.x), mix(pHash(i + vec3(0,1,0)), pHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(pHash(i + vec3(0,0,1)), pHash(i + vec3(1,0,1)), f.x), mix(pHash(i + vec3(0,1,1)), pHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}`,
      )
      .replace(
        "#include <map_fragment>",
        `if (uPattern == 2) {
  float s = fract((vPatPos.x * 0.55 + vPatPos.y) / 1.7);
  diffuseColor.rgb = mix(diffuseColor.rgb, uColC, step(s, 0.16));
} else if (uPattern == 3) {
  vec3 q = vPatPos * 0.42;
  float n = pNoise(q) * 0.65 + pNoise(q * 2.3) * 0.35;
  diffuseColor.rgb = n < 0.4 ? uColB : (n > 0.63 ? uColC : diffuseColor.rgb);
}
#include <map_fragment>`,
      );
  };
  mat.customProgramCacheKey = () => `pattern-${pattern}`;
}
