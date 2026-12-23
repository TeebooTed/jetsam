// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { Texture } from "pixi.js";
import { THEME_IDS, type ThemeId } from "@popblock/shared";

/**
 * The ten block looks (docs/game-plan.md › Themes). Each changes colour, texture and pattern
 * together. Every look is drawn in code onto a canvas (original art, no image files) and cached
 * as one texture per palette colour (and per animation frame, for Starfield).
 */

type Draw = (
  ctx: CanvasRenderingContext2D,
  S: number,
  color: string,
  index: number,
  frame: number,
  rnd: () => number,
) => void;

export interface Look {
  id: ThemeId;
  name: string;
  /** Six colours; a block's colour is picked by the piece that placed it. */
  palette: string[];
  /** Animation frames (1 = still). */
  frames: number;
  /** Texture size in pixels. */
  size: number;
  draw: Draw;
}

// --- Colour and shape helpers -----------------------------------------------------------------
const hex = (c: string) => parseInt(c.slice(1), 16);
function adjust(c: string, k: number): string {
  // k > 0 lightens toward white, k < 0 darkens toward black.
  const n = hex(c);
  const ch = (s: number) => {
    const v = (n >> s) & 255;
    return Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k));
  };
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}
function rgba(c: string, a: number): string {
  const n = hex(c);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
function vgrad(ctx: CanvasRenderingContext2D, S: number, stops: [number, string][]) {
  const g = ctx.createLinearGradient(0, 0, 0, S);
  for (const [o, c] of stops) g.addColorStop(o, c);
  return g;
}
/** Seeded noise for textures only (so a look is the same every time). */
function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** A raised base: lighter top edge and darker bottom lip, shared by most looks. */
function bevel(ctx: CanvasRenderingContext2D, S: number, r: number, a = 0.35) {
  rr(ctx, 2, 2, S - 4, S - 4, r);
  ctx.lineWidth = 4;
  ctx.strokeStyle = `rgba(0,0,0,${a})`;
  ctx.stroke();
  ctx.save();
  rr(ctx, 0, 0, S, S, r);
  ctx.clip();
  ctx.fillStyle = `rgba(0,0,0,${a * 0.6})`;
  ctx.fillRect(0, S * 0.9, S, S * 0.1);
  ctx.fillStyle = `rgba(255,255,255,${a * 0.6})`;
  ctx.fillRect(0, 0, S, S * 0.05);
  ctx.restore();
}

// --- The looks -------------------------------------------------------------------------------
const seaGlass: Draw = (ctx, S, c, _i, _f, rnd) => {
  const r = S * 0.2;
  ctx.globalAlpha = 0.84;
  rr(ctx, 0, 0, S, S, r);
  ctx.fillStyle = vgrad(ctx, S, [
    [0, adjust(c, 0.35)],
    [0.55, c],
    [1, adjust(c, -0.18)],
  ]);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.save();
  rr(ctx, 0, 0, S, S, r);
  ctx.clip();
  // Frosted: fine speckle.
  for (let k = 0; k < 420; k++) {
    ctx.fillStyle = `rgba(255,255,255,${0.04 + rnd() * 0.1})`;
    ctx.fillRect(rnd() * S, rnd() * S, 1 + rnd() * 2, 1 + rnd() * 2);
  }
  // A soft glare, like light through sea glass.
  const g = ctx.createRadialGradient(S * 0.3, S * 0.25, 0, S * 0.3, S * 0.25, S * 0.55);
  g.addColorStop(0, "rgba(255,255,255,.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  ctx.restore();
  rr(ctx, 5, 5, S - 10, S - 10, r * 0.8);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(255,255,255,.4)";
  ctx.stroke();
  rr(ctx, 1.5, 1.5, S - 3, S - 3, r);
  ctx.strokeStyle = rgba(c, 0.9);
  ctx.lineWidth = 3;
  ctx.stroke();
};

const coralReef: Draw = (ctx, S, c, _i, _f, rnd) => {
  const r = S * 0.24;
  rr(ctx, 0, 0, S, S, r);
  ctx.fillStyle = vgrad(ctx, S, [
    [0, adjust(c, 0.2)],
    [1, adjust(c, -0.2)],
  ]);
  ctx.fill();
  ctx.save();
  rr(ctx, 0, 0, S, S, r);
  ctx.clip();
  // Bumps: little domes with a shadow under each.
  for (let k = 0; k < 46; k++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const b = S * (0.035 + rnd() * 0.05);
    ctx.fillStyle = "rgba(90,20,20,.22)";
    ctx.beginPath();
    ctx.arc(x + b * 0.3, y + b * 0.35, b, 0, Math.PI * 2);
    ctx.fill();
    const g = ctx.createRadialGradient(x - b * 0.35, y - b * 0.35, 0, x, y, b);
    g.addColorStop(0, adjust(c, 0.5));
    g.addColorStop(1, adjust(c, -0.05));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, b, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  bevel(ctx, S, r, 0.3);
};

const neonArcade: Draw = (ctx, S, c) => {
  const r = S * 0.14;
  rr(ctx, 0, 0, S, S, r);
  ctx.fillStyle = vgrad(ctx, S, [
    [0, "#1e2140"],
    [1, "#0a0c18"],
  ]);
  ctx.fill();
  ctx.save();
  rr(ctx, 0, 0, S, S, r);
  ctx.clip();
  // A faint grid, then gloss across the top half.
  ctx.strokeStyle = rgba(c, 0.1);
  ctx.lineWidth = 1;
  for (let k = S / 8; k < S; k += S / 8) {
    ctx.beginPath();
    ctx.moveTo(k, 0);
    ctx.lineTo(k, S);
    ctx.moveTo(0, k);
    ctx.lineTo(S, k);
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(255,255,255,.08)";
  ctx.beginPath();
  ctx.ellipse(S / 2, 0, S * 0.75, S * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Glowing edge.
  ctx.shadowColor = c;
  ctx.shadowBlur = S * 0.16;
  rr(ctx, S * 0.07, S * 0.07, S * 0.86, S * 0.86, r * 0.8);
  ctx.strokeStyle = c;
  ctx.lineWidth = S * 0.055;
  ctx.stroke();
  ctx.stroke();
  ctx.shadowBlur = 0;
  rr(ctx, S * 0.07, S * 0.07, S * 0.86, S * 0.86, r * 0.8);
  ctx.strokeStyle = adjust(c, 0.6);
  ctx.lineWidth = S * 0.018;
  ctx.stroke();
};

const driftwood: Draw = (ctx, S, c, _i, _f, rnd) => {
  const r = S * 0.12;
  rr(ctx, 0, 0, S, S, r);
  ctx.fillStyle = vgrad(ctx, S, [
    [0, adjust(c, 0.18)],
    [1, adjust(c, -0.12)],
  ]);
  ctx.fill();
  ctx.save();
  rr(ctx, 0, 0, S, S, r);
  ctx.clip();
  // Grain: long wavy lines, with a knot now and then.
  const kx = S * (0.25 + rnd() * 0.5);
  const ky = S * (0.25 + rnd() * 0.5);
  for (let k = 0; k < 16; k++) {
    const y0 = (k + rnd() * 0.6) * (S / 15);
    ctx.beginPath();
    for (let x = -4; x <= S + 4; x += 4) {
      const d = Math.hypot(x - kx, y0 - ky);
      const knot = d < S * 0.3 ? (S * 0.3 - d) * 0.25 * Math.sign(y0 - ky) : 0;
      const y = y0 + Math.sin(x * 0.045 + k) * 2.5 + knot;
      if (x === -4) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(70,50,30,${0.16 + rnd() * 0.2})`;
    ctx.lineWidth = 1 + rnd() * 2.5;
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(70,50,30,.35)";
  for (let k = 1; k <= 3; k++) {
    ctx.beginPath();
    ctx.ellipse(kx, ky, k * 3.2, k * 2, 0, 0, Math.PI * 2);
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  // Sun-bleached: pale wash from the top.
  ctx.fillStyle = vgrad(ctx, S, [
    [0, "rgba(255,250,240,.3)"],
    [0.6, "rgba(255,250,240,0)"],
  ]);
  ctx.fillRect(0, 0, S, S);
  ctx.restore();
  bevel(ctx, S, r, 0.3);
};

const candyShop: Draw = (ctx, S, c) => {
  const r = S * 0.3;
  rr(ctx, 0, 0, S, S, r);
  ctx.fillStyle = c;
  ctx.fill();
  ctx.save();
  rr(ctx, 0, 0, S, S, r);
  ctx.clip();
  // Diagonal stripes.
  ctx.fillStyle = "rgba(255,255,255,.42)";
  for (let k = -S; k < S * 2; k += S * 0.24) {
    ctx.beginPath();
    ctx.moveTo(k, 0);
    ctx.lineTo(k + S * 0.1, 0);
    ctx.lineTo(k + S * 0.1 - S, S);
    ctx.lineTo(k - S, S);
    ctx.fill();
  }
  // Shine: a strong gloss and a darker underside.
  ctx.fillStyle = vgrad(ctx, S, [
    [0.55, "rgba(0,0,0,0)"],
    [1, "rgba(0,0,0,.25)"],
  ]);
  ctx.fillRect(0, 0, S, S);
  ctx.fillStyle = "rgba(255,255,255,.6)";
  ctx.beginPath();
  ctx.ellipse(S * 0.38, S * 0.2, S * 0.26, S * 0.09, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  rr(ctx, 1.5, 1.5, S - 3, S - 3, r);
  ctx.strokeStyle = adjust(c, -0.25);
  ctx.lineWidth = 3;
  ctx.stroke();
};

const lavaFlow: Draw = (ctx, S, c, _i, _f, rnd) => {
  const r = S * 0.1;
  rr(ctx, 0, 0, S, S, r);
  ctx.fillStyle = "#2a2320";
  ctx.fill();
  ctx.save();
  rr(ctx, 0, 0, S, S, r);
  ctx.clip();
  for (let k = 0; k < 70; k++) {
    ctx.fillStyle = rnd() < 0.5 ? "rgba(60,48,42,.6)" : "rgba(18,14,12,.5)";
    ctx.beginPath();
    ctx.arc(rnd() * S, rnd() * S, S * (0.02 + rnd() * 0.07), 0, Math.PI * 2);
    ctx.fill();
  }
  // Glowing cracks: jagged paths in from the edges.
  const cracks: [number, number][][] = [];
  for (let k = 0; k < 4; k++) {
    const pts: [number, number][] = [];
    let x = rnd() * S;
    let y = rnd() < 0.5 ? 0 : S;
    if (k % 2) [x, y] = [y, x];
    let a = Math.atan2(S / 2 - y, S / 2 - x);
    pts.push([x, y]);
    for (let s = 0; s < 7; s++) {
      a += (rnd() - 0.5) * 1.1;
      x += Math.cos(a) * S * 0.1;
      y += Math.sin(a) * S * 0.1;
      pts.push([x, y]);
    }
    cracks.push(pts);
  }
  const path = (pts: [number, number][]) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  };
  ctx.lineJoin = "round";
  ctx.shadowColor = c;
  ctx.shadowBlur = S * 0.12;
  for (const p of cracks) {
    path(p);
    ctx.strokeStyle = c;
    ctx.lineWidth = S * 0.04;
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
  for (const p of cracks) {
    path(p);
    ctx.strokeStyle = "#ffe08a";
    ctx.lineWidth = S * 0.012;
    ctx.stroke();
  }
  // Heat glow from below.
  ctx.fillStyle = vgrad(ctx, S, [
    [0.6, "rgba(255,90,20,0)"],
    [1, rgba(c, 0.35)],
  ]);
  ctx.fillRect(0, 0, S, S);
  ctx.restore();
  bevel(ctx, S, r, 0.45);
};

const pixelRetro: Draw = (ctx, S, c) => {
  const p = S / 8;
  ctx.fillStyle = c;
  ctx.fillRect(0, 0, S, S);
  const light = adjust(c, 0.4);
  const dark = adjust(c, -0.35);
  for (let k = 0; k < 8; k++) {
    ctx.fillStyle = light;
    ctx.fillRect(k * p, 0, p, p);
    ctx.fillRect(0, k * p, p, p);
    ctx.fillStyle = dark;
    ctx.fillRect(k * p, S - p, p, p);
    ctx.fillRect(S - p, k * p, p, p);
  }
  ctx.fillStyle = "#ffffff";
  for (const [x, y] of [
    [1, 1],
    [2, 1],
    [1, 2],
  ])
    ctx.fillRect(x! * p, y! * p, p, p);
  ctx.fillStyle = "rgba(0,0,0,.4)";
  ctx.fillRect(0, 0, p, p);
  ctx.fillRect(S - p, 0, p, p);
  ctx.fillRect(0, S - p, p, p);
  ctx.fillRect(S - p, S - p, p, p);
  // Scanlines.
  ctx.fillStyle = "rgba(0,0,0,.2)";
  for (let y = 0; y < S; y += 4) ctx.fillRect(0, y + 2, S, 1.5);
};

/** Starfield: stars drift slowly through each block (24 frames, looping seamlessly). */
const STAR_FRAMES = 24;
const starfield: Draw = (ctx, S, c, index, frame) => {
  const r = S * 0.16;
  ctx.save();
  rr(ctx, 0, 0, S, S, r);
  ctx.clip();
  const g = ctx.createRadialGradient(S * 0.5, S * 0.45, 0, S * 0.5, S * 0.5, S * 0.75);
  g.addColorStop(0, adjust(c, 0.18));
  g.addColorStop(1, adjust(c, -0.45));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  // A faint nebula.
  const sr = rng(1000 + index);
  const nx = S * (0.2 + sr() * 0.6);
  const ny = S * (0.2 + sr() * 0.6);
  const n = ctx.createRadialGradient(nx, ny, 0, nx, ny, S * 0.45);
  n.addColorStop(0, `hsla(${Math.floor(sr() * 360)},80%,70%,.22)`);
  n.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = n;
  ctx.fillRect(0, 0, S, S);
  // Stars: each drifts one block width per loop, twinkling.
  const t = frame / STAR_FRAMES;
  for (let k = 0; k < 16; k++) {
    const x = (sr() * S + t * S) % S;
    const y = (sr() * S + t * S * 0.35) % S;
    const big = sr() < 0.25;
    const tw = 0.55 + 0.45 * Math.sin((t + sr()) * Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${(big ? 1 : 0.7) * tw})`;
    const s = big ? S * 0.035 : S * 0.018;
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
    if (big) {
      ctx.fillRect(x - s * 3, y - 0.5, s * 6, 1);
      ctx.fillRect(x - 0.5, y - s * 3, 1, s * 6);
    }
  }
  ctx.restore();
  rr(ctx, 1.5, 1.5, S - 3, S - 3, r);
  ctx.strokeStyle = "rgba(170,190,255,.55)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.save();
  rr(ctx, 0, 0, S, S, r);
  ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,.08)";
  ctx.beginPath();
  ctx.ellipse(S * 0.5, 0, S * 0.7, S * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

const origami: Draw = (ctx, S, c, _i, _f, rnd) => {
  const r = S * 0.05;
  ctx.save();
  rr(ctx, 0, 0, S, S, r);
  ctx.clip();
  // Folded facets: four triangles meeting at an off-centre point, each catching light differently.
  const px = S * (0.4 + rnd() * 0.2);
  const py = S * (0.38 + rnd() * 0.2);
  const tri = (ax: number, ay: number, bx: number, by: number, k: number) => {
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.closePath();
    ctx.fillStyle = adjust(c, k);
    ctx.fill();
  };
  tri(0, 0, S, 0, 0.28);
  tri(0, 0, 0, S, 0.1);
  tri(S, 0, S, S, -0.06);
  tri(0, S, S, S, -0.16);
  // Creases.
  ctx.strokeStyle = "rgba(255,255,255,.55)";
  ctx.lineWidth = 1.5;
  for (const [x, y] of [
    [0, 0],
    [S, 0],
    [0, S],
    [S, S],
  ]) {
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(x!, y!);
    ctx.stroke();
  }
  // Paper fibres.
  for (let k = 0; k < 60; k++) {
    ctx.strokeStyle = `rgba(255,255,255,${0.05 + rnd() * 0.08})`;
    const x = rnd() * S;
    const y = rnd() * S;
    const a = rnd() * Math.PI;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6);
    ctx.stroke();
  }
  ctx.restore();
  rr(ctx, 1, 1, S - 2, S - 2, r);
  ctx.strokeStyle = adjust(c, -0.25);
  ctx.lineWidth = 2;
  ctx.stroke();
};

const tidepool: Draw = (ctx, S, c, index, _f, rnd) => {
  const r = S * 0.22;
  const sand = index % 2 === 1;
  rr(ctx, 0, 0, S, S, r);
  ctx.fillStyle = vgrad(ctx, S, [
    [0, adjust(c, 0.22)],
    [1, adjust(c, -0.15)],
  ]);
  ctx.fill();
  ctx.save();
  rr(ctx, 0, 0, S, S, r);
  ctx.clip();
  if (sand) {
    // Sand: grains and a ripple.
    for (let k = 0; k < 260; k++) {
      ctx.fillStyle = rnd() < 0.5 ? "rgba(120,90,40,.22)" : "rgba(255,255,255,.3)";
      ctx.fillRect(rnd() * S, rnd() * S, 1.5, 1.5);
    }
    ctx.strokeStyle = "rgba(150,110,50,.25)";
    ctx.lineWidth = 2;
    for (let k = 1; k < 4; k++) {
      ctx.beginPath();
      for (let x = 0; x <= S; x += 4) ctx.lineTo(x, k * S * 0.25 + Math.sin(x * 0.08 + k) * 3);
      ctx.stroke();
    }
  } else {
    // Seafoam: caustic light and bubbles.
    ctx.strokeStyle = "rgba(255,255,255,.28)";
    ctx.lineWidth = 2;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      const y0 = rnd() * S;
      for (let x = 0; x <= S; x += 4) ctx.lineTo(x, y0 + Math.sin(x * 0.06 + k * 2) * 6);
      ctx.stroke();
    }
    for (let k = 0; k < 9; k++) {
      const b = S * (0.025 + rnd() * 0.05);
      ctx.beginPath();
      ctx.arc(rnd() * S, rnd() * S * 0.7, b, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,.18)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.6)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }
  ctx.restore();
  bevel(ctx, S, r, 0.28);
};

export const LOOKS: Record<ThemeId, Look> = {
  "sea-glass": {
    id: "sea-glass",
    name: "Sea Glass",
    palette: ["#7fd6bf", "#7cbfe0", "#a8e6cf", "#5fa9c4", "#b9e4ef", "#8fc9a4"],
    frames: 1,
    size: 128,
    draw: seaGlass,
  },
  "coral-reef": {
    id: "coral-reef",
    name: "Coral Reef",
    palette: ["#ff7a7a", "#ff9c63", "#ff6b95", "#ffb37f", "#f28467", "#ff8fb4"],
    frames: 1,
    size: 128,
    draw: coralReef,
  },
  "neon-arcade": {
    id: "neon-arcade",
    name: "Neon Arcade",
    palette: ["#00eaff", "#ff2bd6", "#9dff1f", "#ffe600", "#ff6a1f", "#9a6bff"],
    frames: 1,
    size: 128,
    draw: neonArcade,
  },
  driftwood: {
    id: "driftwood",
    name: "Driftwood",
    palette: ["#c9b59a", "#a9b3b5", "#d8c9ae", "#b5a088", "#bcc2a5", "#d2bfa6"],
    frames: 1,
    size: 128,
    draw: driftwood,
  },
  "candy-shop": {
    id: "candy-shop",
    name: "Candy Shop",
    palette: ["#ff5fa8", "#5fd0ff", "#ffd23f", "#8ee86a", "#bf8cff", "#ff944d"],
    frames: 1,
    size: 128,
    draw: candyShop,
  },
  "lava-flow": {
    id: "lava-flow",
    name: "Lava Flow",
    palette: ["#ff6a1a", "#ff8c1a", "#ff4419", "#ffb01f", "#ff3d2e", "#ff9a3d"],
    frames: 1,
    size: 128,
    draw: lavaFlow,
  },
  "pixel-retro": {
    id: "pixel-retro",
    name: "Pixel Retro",
    palette: ["#e04848", "#3f9be0", "#40bf55", "#e0c040", "#b85ce0", "#e08840"],
    frames: 1,
    size: 128,
    draw: pixelRetro,
  },
  starfield: {
    id: "starfield",
    name: "Starfield",
    palette: ["#1b2f8a", "#3a1f8a", "#14508f", "#5a1f80", "#1f6a9a", "#2a2a96"],
    frames: STAR_FRAMES,
    size: 96,
    draw: starfield,
  },
  origami: {
    id: "origami",
    name: "Origami",
    palette: ["#f4b8c6", "#b8d8f4", "#c8efb4", "#f6e3b0", "#d8bdf4", "#b4ece0"],
    frames: 1,
    size: 128,
    draw: origami,
  },
  tidepool: {
    id: "tidepool",
    name: "Tidepool",
    palette: ["#5fd3c6", "#e6d2a2", "#7fe0cf", "#d6bc86", "#45b5aa", "#efe0bb"],
    frames: 1,
    size: 128,
    draw: tidepool,
  },
};

// --- Textures --------------------------------------------------------------------------------
const cache = new Map<string, Texture>();

function render(look: Look, index: number, frame: number): HTMLCanvasElement {
  const S = look.size;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const ctx = cv.getContext("2d")!;
  look.draw(
    ctx,
    S,
    look.palette[index]!,
    index,
    frame,
    rng(THEME_IDS.indexOf(look.id) * 97 + index * 13 + 1),
  );
  return cv;
}

/** The texture for a palette colour of a look (and an animation frame). */
export function blockTexture(id: ThemeId, index: number, frame = 0): Texture {
  const look = LOOKS[id];
  const f = frame % look.frames;
  const key = `${id}/${index}/${f}`;
  let t = cache.get(key);
  if (!t) {
    t = Texture.from(render(look, index, f));
    if (id === "pixel-retro") t.source.scaleMode = "nearest";
    cache.set(key, t);
  }
  return t;
}

/** A look's colour as a number (for particles, glows and the ghost). */
export const lookColor = (id: ThemeId, index: number): number => hex(LOOKS[id].palette[index]!);

/** A small preview of a look (2 × 2 blocks), as an image URL for the settings panel. */
export function lookSwatch(id: ThemeId): string {
  const look = LOOKS[id];
  const cv = document.createElement("canvas");
  cv.width = cv.height = 96;
  const ctx = cv.getContext("2d")!;
  for (let k = 0; k < 4; k++)
    ctx.drawImage(render(look, k, 0), (k % 2) * 48 + 2, Math.floor(k / 2) * 48 + 2, 44, 44);
  return cv.toDataURL();
}
