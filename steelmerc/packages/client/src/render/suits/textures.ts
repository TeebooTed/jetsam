// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";

/** Seeded RNG so every load paints the same panels. Render-only. */
function rng(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function subdivide(r: Rect, depth: number, rand: () => number, out: Rect[]): void {
  const small = r.w < 220 || r.h < 220;
  if (depth <= 0 || (small && rand() < 0.7)) {
    out.push(r);
    return;
  }
  const vertical = r.w > r.h ? rand() < 0.75 : rand() < 0.25;
  const t = 0.3 + rand() * 0.4;
  if (vertical) {
    const w1 = Math.round(r.w * t);
    subdivide({ x: r.x, y: r.y, w: w1, h: r.h }, depth - 1, rand, out);
    subdivide({ x: r.x + w1, y: r.y, w: r.w - w1, h: r.h }, depth - 1, rand, out);
  } else {
    const h1 = Math.round(r.h * t);
    subdivide({ x: r.x, y: r.y, w: r.w, h: h1 }, depth - 1, rand, out);
    subdivide({ x: r.x, y: r.y + h1, w: r.w, h: r.h - h1 }, depth - 1, rand, out);
  }
}

function canvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return [c, c.getContext("2d", { willReadFrequently: true })!];
}

/** Draw something on all wrap offsets so the texture tiles seamlessly. */
function wrapped(size: number, x: number, y: number, draw: (x: number, y: number) => void): void {
  for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) draw(x + dx, y + dy);
}

export interface PanelMaps {
  /** Multiply map: wear, grime, seams. Tinted by the material color. */
  albedo: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
  normal: THREE.CanvasTexture;
}

/**
 * Procedural armor-panel maps: seams, rivets, grime streaks, scratches and edge wear,
 * plus a matching roughness map and a normal map derived from the seam/rivet height field.
 */
export function makePanelMaps(size = 1024, seed = 7): PanelMaps {
  const rand = rng(seed);
  const [, h] = canvas(size); // height
  const [ac, a] = canvas(size); // albedo
  const [rc, r] = canvas(size); // roughness

  h.fillStyle = "rgb(128,128,128)";
  h.fillRect(0, 0, size, size);
  a.fillStyle = "rgb(222,222,222)";
  a.fillRect(0, 0, size, size);
  r.fillStyle = "rgb(140,140,140)";
  r.fillRect(0, 0, size, size);

  const panels: Rect[] = [];
  subdivide({ x: 0, y: 0, w: size, h: size }, 4, rand, panels);

  // Per-panel tone variation, slightly raised panel faces.
  for (const p of panels) {
    const v = Math.round((rand() - 0.5) * 18);
    a.fillStyle = `rgb(${222 + v},${222 + v},${222 + v})`;
    a.fillRect(p.x, p.y, p.w, p.h);
    const rv = Math.round(140 + (rand() - 0.5) * 50);
    r.fillStyle = `rgb(${rv},${rv},${rv})`;
    r.fillRect(p.x, p.y, p.w, p.h);
    h.fillStyle = `rgb(150,150,150)`;
    h.fillRect(p.x + 3, p.y + 3, p.w - 6, p.h - 6);
  }

  // Grime: soft dark blotches and streaks running down from seams.
  for (let i = 0; i < 90; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 20 + rand() * 90;
    wrapped(size, x, y, (px, py) => {
      const g = a.createRadialGradient(px, py, 0, px, py, rad);
      g.addColorStop(0, `rgba(40,34,28,${0.03 + rand() * 0.06})`);
      g.addColorStop(1, "rgba(40,34,28,0)");
      a.fillStyle = g;
      a.fillRect(px - rad, py - rad, rad * 2, rad * 2);
    });
  }
  for (const p of panels) {
    const streaks = Math.floor(rand() * 4);
    for (let i = 0; i < streaks; i++) {
      const x = p.x + rand() * p.w;
      const len = 30 + rand() * 120;
      const g = a.createLinearGradient(0, p.y, 0, p.y + len);
      g.addColorStop(0, "rgba(30,25,20,0.35)");
      g.addColorStop(1, "rgba(30,25,20,0)");
      a.fillStyle = g;
      a.fillRect(x, p.y, 2 + rand() * 4, len);
      r.fillStyle = "rgba(220,220,220,0.4)";
      r.fillRect(x, p.y, 3, len * 0.6);
    }
  }

  // Seams: recessed dark lines.
  for (const p of panels) {
    for (const [ctx, style, w] of [
      [h, "rgb(40,40,40)", 4],
      [a, "rgba(25,25,28,0.85)", 3],
      [r, "rgb(225,225,225)", 4],
    ] as const) {
      ctx.strokeStyle = style;
      ctx.lineWidth = w;
      ctx.strokeRect(p.x + 0.5, p.y + 0.5, p.w, p.h);
    }
  }

  // Rivets along some seams.
  for (const p of panels) {
    if (rand() < 0.45) continue;
    const step = 22 + Math.floor(rand() * 10);
    const inset = 9;
    const dots: [number, number][] = [];
    for (let x = p.x + inset; x < p.x + p.w - inset; x += step)
      dots.push([x, p.y + inset], [x, p.y + p.h - inset]);
    for (let y = p.y + inset + step; y < p.y + p.h - inset; y += step)
      dots.push([p.x + inset, y], [p.x + p.w - inset, y]);
    for (const [x, y] of dots) {
      h.fillStyle = "rgb(235,235,235)";
      h.beginPath();
      h.arc(x, y, 3.2, 0, Math.PI * 2);
      h.fill();
      a.fillStyle = "rgba(255,255,255,0.35)";
      a.beginPath();
      a.arc(x - 0.8, y - 0.8, 1.6, 0, Math.PI * 2);
      a.fill();
    }
  }

  // Scratches and edge wear: bright, smoother bare metal.
  for (let i = 0; i < 420; i++) {
    const p = panels[Math.floor(rand() * panels.length)]!;
    const nearEdge = rand() < 0.7;
    const x = nearEdge
      ? rand() < 0.5
        ? p.x + rand() * 14
        : p.x + p.w - rand() * 14
      : p.x + rand() * p.w;
    const y = p.y + rand() * p.h;
    const len = 4 + rand() * (nearEdge ? 10 : 40);
    const ang = rand() * Math.PI;
    a.strokeStyle = `rgba(255,255,255,${0.25 + rand() * 0.4})`;
    a.lineWidth = 0.8 + rand() * 1.4;
    a.beginPath();
    a.moveTo(x, y);
    a.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    a.stroke();
    r.strokeStyle = "rgba(60,60,60,0.7)";
    r.lineWidth = a.lineWidth;
    r.beginPath();
    r.moveTo(x, y);
    r.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    r.stroke();
  }

  // Normal map from the height field (Sobel).
  const hd = h.getImageData(0, 0, size, size).data;
  const [nc, n] = canvas(size);
  const out = n.createImageData(size, size);
  const at = (x: number, y: number) =>
    hd[(((y + size) % size) * size + ((x + size) % size)) * 4]! / 255;
  const strength = 2.2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx =
        (at(x + 1, y - 1) +
          2 * at(x + 1, y) +
          at(x + 1, y + 1) -
          at(x - 1, y - 1) -
          2 * at(x - 1, y) -
          at(x - 1, y + 1)) *
        strength;
      const dy =
        (at(x - 1, y + 1) +
          2 * at(x, y + 1) +
          at(x + 1, y + 1) -
          at(x - 1, y - 1) -
          2 * at(x, y - 1) -
          at(x + 1, y - 1)) *
        strength;
      const len = Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      out.data[i] = ((-dx / len) * 0.5 + 0.5) * 255;
      out.data[i + 1] = ((dy / len) * 0.5 + 0.5) * 255;
      out.data[i + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      out.data[i + 3] = 255;
    }
  }
  n.putImageData(out, 0, 0);

  const tex = (c: HTMLCanvasElement, srgb: boolean) => {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return t;
  };
  return { albedo: tex(ac, true), roughness: tex(rc, false), normal: tex(nc, false) };
}

/** Stenciled unit number with a little wear, on a transparent background. */
export function makeNumberDecal(text: string, color = "#f2f2ee"): THREE.CanvasTexture {
  const [c, g] = canvas(256);
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = color;
  g.font = "bold 170px Impact, 'Arial Narrow', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 128, 138);
  // Stencil bridges and chipping.
  g.globalCompositeOperation = "destination-out";
  g.fillRect(0, 128, 256, 6);
  const rand = rng(text.charCodeAt(0) * 31 + text.length);
  for (let i = 0; i < 90; i++) {
    g.beginPath();
    g.arc(rand() * 256, rand() * 256, rand() * 4, 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
