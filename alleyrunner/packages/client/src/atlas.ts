// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * The scenery's texture atlas (graphics step 2): every texture the alley uses, painted once into
 * one 1024 × 1024 image, so a whole 30 m chunk of alley draws with one material. Repeating tiles
 * (asphalt, brick, plaster, shutters, awning stripes, sidewalk slabs) are wrapped in the shader;
 * the rest (a plain white, a soft glow, the light-cone gradient and the 14 neon signs) are
 * stretched. `scripts/build-atlas.cjs` paints it in a browser and saves it compressed as
 * `public/atlas.ktx2`; if that file is missing the game paints the atlas itself at start.
 */

export const ATLAS_SIZE = 1024;
const SLOT = 256;

/** Something painted on a canvas (a stand-in for a texture while painting the atlas). */
interface Painted {
  image: HTMLCanvasElement;
}

function canvasTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void): Painted {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  draw(cv.getContext("2d")!);
  return { image: cv };
}

/** Original shop names for the neon signs (the harbor district's own). */
export const SHOPS = [
  "NOODLES",
  "BAIT",
  "OPEN",
  "LAUNDRY",
  "FISH MKT",
  "TATTOO",
  "DUMPLING",
  "24H",
  "KARAOKE",
  "PAWN",
  "RAMEN",
  "ARCADE",
  "SALVAGE",
  "TEA",
];
export const NEON = [0xff3d7f, 0x3df2ff, 0xffd23d, 0x9b5cff, 0x5cff8e, 0xff8a3d];

/** Wet asphalt with grime, cracks and patched squares. */
function groundTex(): Painted {
  return canvasTex(256, 256, (c) => {
    c.fillStyle = "#23252e";
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2600; i++) {
      const v = 26 + Math.random() * 30;
      c.fillStyle = `rgba(${v},${v + 2},${v + 9},${0.3 + Math.random() * 0.4})`;
      c.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
    for (let i = 0; i < 3; i++) {
      c.fillStyle = "rgba(10,11,16,.25)";
      c.fillRect(
        Math.random() * 200,
        Math.random() * 200,
        30 + Math.random() * 50,
        20 + Math.random() * 40,
      );
    }
    c.strokeStyle = "rgba(8,9,12,.75)";
    c.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      let x = Math.random() * 256;
      let y = Math.random() * 256;
      c.moveTo(x, y);
      for (let k = 0; k < 6; k++)
        c.lineTo((x += (Math.random() - 0.5) * 40), (y += (Math.random() - 0.5) * 40));
      c.stroke();
    }
  });
}

/** Brick courses (light, tinted per building by its colour). */
const brickTex = () =>
  canvasTex(128, 128, (c) => {
    c.fillStyle = "#d8d0ca";
    c.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 16)
      for (let x = (y / 16) % 2 ? -16 : 0; x < 128; x += 32) {
        const v = 200 + Math.random() * 55;
        c.fillStyle = `rgb(${v},${v * 0.95},${v * 0.92})`;
        c.fillRect(x + 1.5, y + 1.5, 29, 13);
      }
    c.fillStyle = "rgba(0,0,0,.12)";
    for (let i = 0; i < 6; i++) c.fillRect(Math.random() * 128, Math.random() * 128, 10, 30);
  });

/** Painted plaster with stains and a few cracks. */
const plasterTex = () =>
  canvasTex(128, 128, (c) => {
    c.fillStyle = "#e8e4dc";
    c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 26; i++) {
      c.fillStyle = `rgba(90,80,70,${0.04 + Math.random() * 0.06})`;
      c.beginPath();
      c.ellipse(
        Math.random() * 128,
        Math.random() * 128,
        6 + Math.random() * 20,
        8 + Math.random() * 30,
        0,
        0,
        Math.PI * 2,
      );
      c.fill();
    }
    c.strokeStyle = "rgba(60,50,45,.35)";
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      let x = Math.random() * 128;
      let y = Math.random() * 128;
      c.moveTo(x, y);
      for (let k = 0; k < 4; k++)
        c.lineTo((x += (Math.random() - 0.5) * 20), (y += Math.random() * 15));
      c.stroke();
    }
  });

/** Corrugated roll-up shutter. */
const shutterTex = () =>
  canvasTex(64, 64, (c) => {
    c.fillStyle = "#cfd2d8";
    c.fillRect(0, 0, 64, 64);
    for (let y = 0; y < 64; y += 8) {
      c.fillStyle = "rgba(0,0,0,.28)";
      c.fillRect(0, y, 64, 2);
      c.fillStyle = "rgba(255,255,255,.25)";
      c.fillRect(0, y + 3, 64, 1);
    }
  });

/** Awning stripes (white and the awning's colour). */
const stripeTex = () =>
  canvasTex(64, 8, (c) => {
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, 64, 8);
    c.fillStyle = "#b8b8b8";
    for (let x = 0; x < 64; x += 16) c.fillRect(x, 0, 8, 8);
  });

/** Sidewalk slabs. */
const slabTex = () =>
  canvasTex(64, 64, (c) => {
    c.fillStyle = "#8a8c94";
    c.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 300; i++) {
      const v = 110 + Math.random() * 40;
      c.fillStyle = `rgba(${v},${v},${v + 6},.35)`;
      c.fillRect(Math.random() * 64, Math.random() * 64, 2, 2);
    }
    c.fillStyle = "rgba(30,30,36,.6)";
    c.fillRect(0, 0, 64, 2);
    c.fillRect(0, 0, 2, 64);
  });

function neonCanvas(text: string, color: number): HTMLCanvasElement {
  const hex = `#${color.toString(16).padStart(6, "0")}`;
  const cv = document.createElement("canvas");
  cv.width = 256;
  cv.height = 96;
  const c = cv.getContext("2d")!;
  c.fillStyle = "#0b0c10";
  c.fillRect(0, 0, 256, 96);
  c.strokeStyle = hex;
  c.lineWidth = 4;
  c.shadowColor = hex;
  c.shadowBlur = 16;
  c.strokeRect(6, 6, 244, 84);
  c.font = "bold 46px ui-rounded, system-ui, sans-serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = "#fff";
  c.fillText(text, 128, 50);
  c.fillStyle = hex;
  c.globalAlpha = 0.6;
  c.fillText(text, 128, 50);
  return cv;
}

/** A soft round glow. */
const softTex = (rgb: string, a: number) =>
  canvasTex(64, 64, (c) => {
    const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, `rgba(${rgb},${a})`);
    gr.addColorStop(1, `rgba(${rgb},0)`);
    c.fillStyle = gr;
    c.fillRect(0, 0, 64, 64);
  });
const gradientTex = () =>
  canvasTex(16, 64, (c) => {
    const gr = c.createLinearGradient(0, 0, 0, 64);
    gr.addColorStop(0, "#fff");
    gr.addColorStop(1, "#000");
    c.fillStyle = gr;
    c.fillRect(0, 0, 16, 64);
  });
const whiteTex = () =>
  canvasTex(8, 8, (c) => {
    c.fillStyle = "#fff";
    c.fillRect(0, 0, 8, 8);
  });

export type TileName =
  "asphalt" | "brick" | "plaster" | "shutter" | "stripes" | "slab" | "white" | "soft" | "gradient";
/** Tiles that repeat (the rest are stretched once). */
const REPEATS = new Set<TileName>(["asphalt", "brick", "plaster", "shutter", "stripes", "slab"]);
const ORDER: [TileName, () => Painted][] = [
  ["asphalt", groundTex],
  ["brick", brickTex],
  ["plaster", plasterTex],
  ["shutter", shutterTex],
  ["stripes", stripeTex],
  ["slab", slabTex],
  ["white", whiteTex],
  ["soft", () => softTex("255,255,255", 1)],
  ["gradient", gradientTex],
];

/** Where a tile sits in the atlas, as [u0, v0, width, height] (v from the top), inset a little. */
export type Rect = [number, number, number, number];
/** Each tile keeps a border of its own wrapped edges, so far-off (blurred) samples stay in it. */
const PAD = 16;
const INSET = PAD / ATLAS_SIZE;
const rect = (x: number, y: number, w: number, h: number): Rect => [
  x / ATLAS_SIZE + INSET,
  y / ATLAS_SIZE + INSET,
  w / ATLAS_SIZE - 2 * INSET,
  h / ATLAS_SIZE - 2 * INSET,
];
const slot = (i: number) => [(i % 4) * SLOT, Math.floor(i / 4) * SLOT] as const;

export const TILES = Object.fromEntries(
  ORDER.map(([name], i) => {
    const [x, y] = slot(i);
    return [name, rect(x, y, SLOT, SLOT)];
  }),
) as Record<TileName, Rect>;

/** The neon signs: two to a slot, after the tiles. */
export const SIGNS: Rect[] = SHOPS.map((_, i) => {
  const [x, y] = slot(ORDER.length + Math.floor(i / 2));
  return rect(x, y + 16 + (i % 2) * 128, SLOT, 96);
});

/** Paint the whole atlas. */
export function paintAtlas(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = cv.height = ATLAS_SIZE;
  const c = cv.getContext("2d")!;
  c.fillStyle = "#000";
  c.fillRect(0, 0, ATLAS_SIZE, ATLAS_SIZE);
  c.imageSmoothingEnabled = true;
  const C = SLOT - 2 * PAD;
  ORDER.forEach(([name, paint], i) => {
    const [x, y] = slot(i);
    const img = paint().image;
    c.save();
    c.beginPath();
    c.rect(x, y, SLOT, SLOT);
    c.clip();
    if (REPEATS.has(name))
      for (const dx of [-1, 0, 1])
        for (const dy of [-1, 0, 1]) c.drawImage(img, x + PAD + dx * C, y + PAD + dy * C, C, C);
    else {
      // Stretched tiles: the content, with its edge pixels pulled out into the border.
      c.drawImage(img, x, y, SLOT, SLOT);
      c.drawImage(img, x + PAD, y + PAD, C, C);
    }
    c.restore();
  });
  SHOPS.forEach((t, i) => {
    const [x, y] = slot(ORDER.length + Math.floor(i / 2));
    c.drawImage(neonCanvas(t, NEON[i % NEON.length]!), x, y + 16 + (i % 2) * 128, SLOT, 96);
  });
  return cv;
}
