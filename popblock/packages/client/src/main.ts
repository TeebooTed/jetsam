// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  Application,
  Container,
  Graphics,
  Sprite,
  Text,
  type FederatedPointerEvent,
  type Texture,
} from "pixi.js";
// PixiJS builds functions from text by default; this swaps in versions a strict page policy allows.
import "pixi.js/unsafe-eval";
import {
  BOARD_SIZE,
  PIECES,
  SPLIT_POINTS,
  STARTER_THEME_IDS,
  THEME_COOLDOWN_S,
  THEME_IDS,
  TRAY_SIZE,
  fits,
  fitsAnywhere,
  levelFor,
  milestonesHit,
  newGame,
  pieceSize,
  place,
  rollTheme,
  themeSeed,
  unlockForLook,
  unlocksHit,
  dailyUnlocked,
  UNLOCKS,
  type Game,
  type ThemeId,
  type PlaceResult,
} from "@popblock/shared";
import { sfx, unlockAudio } from "./audio";
import { Particles } from "./fx";
import { haptics } from "./haptics";
import { LOOKS, blockTexture, lookColor, lookSwatch } from "./looks";
import { setSetting, settings } from "./settings";
import { mountSettings } from "./settings-ui";
import { load, save } from "./store";
import { MODE_NAMES, mountModes, type Mode } from "./modes-ui";
import { RankedSession, type Finished, type RunReceipt } from "./net";
import { accountHtml, askAge, ask, fetchMe, post, providers, type Me } from "./account";
import { mountBoardsButton, openBoards } from "./boards";

/**
 * PopBlock, Classic mode (docs/milestones.md › Steps 1–2). Drag a piece from the tray onto the
 * board; full rows and columns clear; combos multiply. The rules all come from @popblock/shared;
 * this file draws, animates (the feel table in docs/game-plan.md) and handles input.
 * Effects never block input: the next piece can always be picked up while they play.
 */

const N = BOARD_SIZE;
/** Colours per look: a block's colour comes from the piece that placed it. */
const PALETTE = 6;
const palIndex = (v: number) => (v - 1) % PALETTE;
const BG = 0x0b1a22;
const BOARD_BG = 0x10262f;
const CELL_BG = 0x163440;
const GOOD = 0x7dffa8;
// Prototype only: later the signed save in the player's pod (step 5).
const BEST_KEY = "popblock.best";
const SPLITS_KEY = "popblock.bestSplits";

const app = new Application();
await app.init({
  background: BG,
  resizeTo: window,
  antialias: true,
  resolution: Math.min(devicePixelRatio, 2),
  autoDensity: true,
});
document.body.appendChild(app.canvas);
const rm = () => settings.reducedMotion;

// --- Layers -----------------------------------------------------------------------------
let cell = 40;
/** Everything that shakes: the board, tray and board effects. */
const world = new Container();
const glow = new Graphics();
const boardC = new Container();
const boardBg = new Graphics();
const cellsC = new Container();
const ghostC = new Container();
const ghostLines = new Graphics();
const fxC = new Container();
const trayC = new Container();
const particles = new Particles(app.renderer);
/** Above the shake: the dragged piece, flying points, the HUD and banners. */
const dragC = new Container();
const flyC = new Container();
const hudC = new Container();
const overC = new Container();
/** Unlock announcements: above everything. */
const toastC = new Container();
boardC.addChild(boardBg, cellsC, ghostLines, ghostC);
world.addChild(glow, boardC, trayC, fxC, particles.view);
app.stage.addChild(world, dragC, flyC, hudC, overC, toastC);

const font = { fontFamily: "ui-rounded, system-ui, sans-serif", fill: 0xe8fbf6 } as const;
const scoreText = new Text({ text: "0", style: { ...font, fontSize: 44, fontWeight: "800" } });
const bestText = new Text({ text: "", style: { ...font, fontSize: 15, fill: 0x8fc7bd } });
const clockText = new Text({ text: "", style: { ...font, fontSize: 15, fill: 0x8fc7bd } });
const levelText = new Text({
  text: "LEVEL 1",
  style: { ...font, fontSize: 15, fontWeight: "800", fill: 0x8fc7bd, letterSpacing: 1 },
});
const comboText = new Text({
  text: "",
  style: {
    ...font,
    fontSize: 22,
    fontWeight: "800",
    fill: 0xffd66b,
    stroke: { color: BG, width: 4 },
  },
});
const splitText = new Text({ text: "", style: { ...font, fontSize: 14, fontWeight: "700" } });
scoreText.anchor.set(0.5, 0);
splitText.anchor.set(0.5, 0);
levelText.anchor.set(0, 0.5);
comboText.anchor.set(1, 0.5);
hudC.addChild(scoreText, bestText, clockText, levelText, comboText, splitText);

let boardX = 0;
let boardY = 0;
let trayY = 0;
let bw = 0;

function layout(): void {
  const w = app.screen.width;
  const h = app.screen.height;
  cell = Math.floor(Math.min((w * 0.92) / N, (h * 0.54) / N));
  bw = cell * N;
  boardX = Math.round((w - bw) / 2);
  boardY = Math.round(Math.max(150, h * 0.19));
  boardC.position.set(boardX, boardY);
  boardBg.clear();
  boardBg.roundRect(-8, -8, bw + 16, bw + 16, 14).fill(BOARD_BG);
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++)
      boardBg.roundRect(c * cell + 2, r * cell + 2, cell - 4, cell - 4, cell * 0.14).fill(CELL_BG);
  // The tray sits in the middle of the space under the board, where thumbs rest.
  const below = h - (boardY + bw + 8);
  trayY = boardY + bw + 8 + Math.max(16, (below - cell * 2.2) / 2);
  scoreText.position.set(w / 2, boardY - 128);
  splitText.position.set(w / 2, boardY - 74);
  bestText.position.set(14, 58);
  clockText.position.set(14, 78);
  levelText.position.set(boardX, boardY - 26);
  comboText.position.set(boardX + bw, boardY - 26);
  drawBoard();
  drawTray(false);
}

// --- Blocks ---------------------------------------------------------------------------------
/**
 * The current look (docs/game-plan.md › Themes) and its animation frame (Starfield's stars).
 * Looks change at milestones; they never affect play.
 */
/** Looks earned through unlocks (loaded before the starting look is chosen). */
const UNLOCKS_KEY = "popblock.unlockedLooks";
const earned = new Set<ThemeId>(load<ThemeId[]>(UNLOCKS_KEY, []));
let theme: ThemeId = startLook();
let lookFrame = 0;
const colorOf = (v: number) => lookColor(theme, palIndex(v));
const texFor = (v: number) => blockTexture(theme, palIndex(v), lookFrame);

/** One block: a sprite of the current look, centred on its position, `size` pixels across. */
class BlockSprite extends Sprite {
  /** The board value it shows (1 + the piece that placed it). */
  v: number;
  size: number;
  private flipK = 1;
  constructor(v: number, size: number) {
    super(texFor(v));
    this.v = v;
    this.size = size;
    this.anchor.set(0.5);
    this.retex();
  }
  /** Show the current look (or a given texture). */
  retex(t: Texture = texFor(this.v)): void {
    this.texture = t;
    const k = this.size / t.width;
    this.scale.set(k * this.flipK, k);
  }
  /** Horizontal squash for the theme-change flip (1 = flat on, 0 = edge on). */
  set flip(k: number) {
    this.flipK = k;
    this.scale.x = (this.size / this.texture.width) * k;
  }
}

/** Every block on screen: the board, the tray, the held piece, the ghost and effects. */
function forEachBlock(fn: (b: BlockSprite) => void): void {
  const walk = (c: Container) => {
    for (const ch of c.children) {
      if (ch instanceof BlockSprite) fn(ch);
      else if (ch instanceof Container) walk(ch);
    }
  };
  walk(app.stage);
}

function mix(a: number, b: number, k: number): number {
  const ch = (s: number) =>
    Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * k);
  return (ch(16) << 16) | (ch(8) << 8) | ch(0);
}

// --- Game state ---------------------------------------------------------------------------
let game: Game = newGame((Math.random() * 2 ** 32) >>> 0);
let best = Number(load(BEST_KEY, 0));
/** Personal best split times, kept per mode (ranked ones are the server's times). */
let bestSplits: Record<string, number> = load<Record<string, number>>(SPLITS_KEY, {});
/** The mode being played, and (in ranked modes) the run the server dealt. */
let mode: Mode = "classic";
const session = new RankedSession();
let serverRun: { mode: Mode; period: string } | null = null;
/**
 * The logged-in player (step 5), or a guest. When logged in, bests, split bests and looks come
 * from the signed save and receipts in their pod (via the game server); a guest's stay in this browser.
 */
let me: Me = { loggedIn: false };
const guest = () => !me.loggedIn || !me.save;
/** What happened to the last run's save in the pod (logged-in players). */
let podReceipt: RunReceipt | "saving" | null = null;
/** The server's check of the last ranked run: pending until it arrives. */
let serverResult: Finished | "pending" | "lost" | null = null;
/** Run clock (display only: ranked times come from the server in step 4). Starts at the first pickup. */
let runStart: number | null = null;
let runEnd: number | null = null;
let splits: { points: number; ms: number; faster: boolean }[] = [];
let shownScore = 0;
/** Points still flying up to the score (counted in once they land). */
let inFlight = 0;
let level = 1;
/** Board cells hidden while their clear animation plays. */
const hidden = new Set<number>();

/** Cells greyed out at game over. */
const greyed = new Set<number>();
/** One sprite per board cell, made at layout. */
let boardSprites: BlockSprite[] = [];

function drawBoard(): void {
  if (boardSprites.length !== N * N || boardSprites[0]!.size !== cell - 4) {
    cellsC.removeChildren();
    boardSprites = Array.from({ length: N * N }, (_, i) => {
      const b = new BlockSprite(1, cell - 4);
      b.position.set((i % N) * cell + cell / 2, Math.floor(i / N) * cell + cell / 2);
      cellsC.addChild(b);
      return b;
    });
  }
  for (let i = 0; i < N * N; i++) {
    const b = boardSprites[i]!;
    const v = game.board[i]!;
    b.visible = !!v && !hidden.has(i);
    if (!b.visible) continue;
    b.v = v;
    b.retex();
    b.tint = greyed.has(i) ? 0x59646a : 0xffffff;
  }
}

/** A piece as blocks at a given cell size, top-left at (0, 0). */
function pieceGraphic(p: number, size: number, alpha = 1): Container {
  const g = new Container();
  for (const [r, c] of PIECES[p]!.cells) {
    const b = new BlockSprite(p + 1, size - 2);
    b.position.set(c * size + size / 2, r * size + size / 2);
    b.alpha = alpha;
    g.addChild(b);
  }
  return g;
}

const traySlots: (Container | null)[] = new Array(TRAY_SIZE).fill(null);
/** Each tray piece's resting height (they bob gently around it while waiting). */
const trayBase = new WeakMap<Container, number>();
const trayScale = () => Math.max(14, Math.floor(cell * 0.52)) / cell;

function drawTray(dealIn: boolean): void {
  trayC.removeChildren();
  const w = app.screen.width;
  const slotW = w / TRAY_SIZE;
  const small = Math.max(14, Math.floor(cell * 0.52));
  for (let s = 0; s < TRAY_SIZE; s++) {
    traySlots[s] = null;
    const p = game.tray[s];
    if (p === null || p === undefined) continue;
    const size = pieceSize(PIECES[p]!);
    const g = pieceGraphic(p, small);
    const holder = new Container();
    holder.addChild(g);
    // A generous touch target around each piece.
    const hit = new Graphics()
      .rect(-small, -small, size.cols * small + small * 2, size.rows * small + small * 2)
      .fill({ color: 0, alpha: 0.001 });
    holder.addChildAt(hit, 0);
    holder.position.set(
      slotW * s + (slotW - size.cols * small) / 2,
      trayY + (cell * 2.2 - size.rows * small) / 2,
    );
    holder.eventMode = "static";
    holder.cursor = "grab";
    holder.on("pointerdown", (e: FederatedPointerEvent) => startDrag(s, e));
    // Pieces that can't go anywhere look faded.
    const alpha = fitsAnywhere(game.board, p) ? 1 : 0.35;
    holder.alpha = alpha;
    trayC.addChild(holder);
    traySlots[s] = holder;
    trayBase.set(holder, holder.y);
    if (dealIn) {
      // New pieces pop into the tray one after another, growing from their centres.
      const cx = (size.cols * small) / 2;
      const cy = (size.rows * small) / 2;
      g.pivot.set(cx, cy);
      g.position.set(cx, cy);
      if (rm()) {
        holder.alpha = 0;
        tween(200, (t) => (holder.alpha = alpha * t), undefined, s * 50);
      } else {
        g.scale.set(0);
        tween(260, (t) => g.scale.set(easeOutBack(t)), undefined, s * 55);
      }
    }
  }
}

// --- Dragging -----------------------------------------------------------------------------
interface Drag {
  slot: number;
  piece: number;
  view: Container;
  /** Inside the view, pivoted at the piece's centre so it can tilt as it swings. */
  body: Container;
  shadow: Container;
  /** Horizontal speed, px/s (smoothed): the tilt follows it. */
  vx: number;
  lastX: number;
  lastT: number;
  /** Pointer to the piece's top-left, in pixels (the piece rides above the finger). */
  dx: number;
  dy: number;
  target: { row: number; col: number } | null;
}
let drag: Drag | null = null;

function startDrag(slot: number, e: FederatedPointerEvent): void {
  unlockAudio();
  if (game.over || drag) return;
  const p = game.tray[slot];
  if (p === null || p === undefined) return;
  const size = pieceSize(PIECES[p]!);
  const view = new Container();
  const shadow = pieceGraphic(p, cell, 1);
  forEachIn(shadow, (b) => (b.tint = 0x000000));
  shadow.alpha = 0.3;
  const body = new Container();
  body.addChild(shadow, pieceGraphic(p, cell));
  body.pivot.set((size.cols * cell) / 2, (size.rows * cell) / 2);
  body.position.copyFrom(body.pivot);
  view.addChild(body);
  dragC.addChild(view);
  // Centered on the finger horizontally, held well above it so the landing spot stays visible.
  drag = {
    slot,
    piece: p,
    view,
    body,
    shadow,
    vx: 0,
    lastX: e.global.x,
    lastT: performance.now(),
    dx: (size.cols * cell) / 2,
    dy: size.rows * cell + cell * 1.4,
    target: null,
  };
  traySlots[slot]!.visible = false;
  // Lift: grows from tray size past full size and settles, the shadow dropping away under it.
  const s0 = trayScale();
  view.scale.set(s0);
  tween(rm() ? 90 : 170, (t) => {
    const k = rm() ? t : easeOutBack(t);
    view.scale.set(s0 + (1.04 - s0) * k);
    shadow.position.set(6 * k, 10 * k);
  });
  sfx.pickup();
  haptics.tap();
  moveDrag(e.global.x, e.global.y);
}

function moveDrag(x: number, y: number): void {
  if (!drag) return;
  const left = x - drag.dx;
  const top = y - drag.dy;
  drag.view.position.set(left, top);
  const now = performance.now();
  const dt = Math.max(1, now - drag.lastT) / 1000;
  drag.vx = drag.vx * 0.6 + ((x - drag.lastX) / dt) * 0.4;
  drag.lastX = x;
  drag.lastT = now;
  const col = Math.round((left - boardX) / cell);
  const row = Math.round((top - boardY) / cell);
  const ok = fits(game.board, drag.piece, row, col);
  const t = ok ? { row, col } : null;
  if (t?.row !== drag.target?.row || t?.col !== drag.target?.col) {
    drag.target = t;
    drawGhost();
  }
}

/** The landing preview, and the rows/columns it would clear (pulsing). */
function drawGhost(): void {
  ghostC.removeChildren();
  ghostLines.clear();
  if (!drag?.target) return;
  const { row, col } = drag.target;
  const filled = new Set<number>();
  for (const [dr, dc] of PIECES[drag.piece]!.cells) filled.add((row + dr) * N + col + dc);
  const full = (i: number) => game.board[i] !== 0 || filled.has(i);
  const color = mix(colorOf(drag.piece + 1), 0xffffff, 0.5);
  for (let r = 0; r < N; r++) {
    let all = true;
    for (let c = 0; c < N && all; c++) all = full(r * N + c);
    if (all) ghostLines.roundRect(-2, r * cell, N * cell + 4, cell, cell * 0.16).fill(color);
  }
  for (let c = 0; c < N; c++) {
    let all = true;
    for (let r = 0; r < N && all; r++) all = full(r * N + c);
    if (all) ghostLines.roundRect(c * cell, -2, cell, N * cell + 4, cell * 0.16).fill(color);
  }
  for (const i of filled) {
    const b = new BlockSprite(drag.piece + 1, cell - 4);
    b.position.set((i % N) * cell + cell / 2, Math.floor(i / N) * cell + cell / 2);
    b.alpha = 0.42;
    ghostC.addChild(b);
  }
}

function endDrag(): void {
  if (!drag) return;
  const d = drag;
  drag = null;
  ghostC.removeChildren();
  ghostLines.clear();
  if (d.target) {
    const move = { slot: d.slot, row: d.target.row, col: d.target.col };
    const r = place(game, move);
    if (r.ok) {
      // Ranked: only the move goes to the server, at once; its clock times it.
      if (serverRun) session.move(move);
      if (serverRun && r.game.over) serverResult = "pending";
      dragC.removeChild(d.view);
      const before = game;
      game = r.game;
      onPlaced(before, r.result, d.piece);
      return;
    }
  }
  // Didn't fit: fly back to the tray.
  sfx.back();
  const home = traySlots[d.slot]!;
  const from = { x: d.view.x, y: d.view.y, s: d.view.scale.x };
  const s1 = trayScale();
  tween(
    170,
    (t) => {
      const k = easeOut(t);
      d.view.position.set(from.x + (home.x - from.x) * k, from.y + (home.y - from.y) * k);
      d.view.scale.set(from.s + (s1 - from.s) * k);
      d.shadow.alpha = 0.3 * (1 - k);
    },
    () => {
      dragC.removeChild(d.view);
      home.visible = true;
      // A little head-shake: "not there".
      if (!rm()) tween(300, (k) => (home.pivot.x = Math.sin(k * Math.PI * 5) * 5 * (1 - k)));
    },
  );
}

app.stage.eventMode = "static";
app.stage.hitArea = app.screen;
app.stage.on("pointermove", (e: FederatedPointerEvent) => moveDrag(e.global.x, e.global.y));
app.stage.on("pointerup", endDrag);
app.stage.on("pointerupoutside", endDrag);

/** The one instruction a new player needs, on the board until they place a first piece. */
const PLAYED_KEY = "popblock.played";
let removeHowTo: (() => void) | null = null;

// --- After a placement: settle, clear, score, combo, deal, game over --------------------------
function onPlaced(before: Game, r: PlaceResult, piece: number): void {
  removeHowTo?.();
  removeHowTo = null;
  save(PLAYED_KEY, true);
  // The clock starts at the first piece placed (as the server's does in ranked runs).
  runStart ??= performance.now();
  for (const i of r.cells) hidden.delete(i);
  for (const i of r.cleared) hidden.add(i);
  const pc = r.cells.reduce((a, i) => a + (i % N), 0) / r.cells.length;
  const pr = r.cells.reduce((a, i) => a + Math.floor(i / N), 0) / r.cells.length;
  const origin = { x: boardX + (pc + 0.5) * cell, y: boardY + (pr + 0.5) * cell };

  // Squash and settle as it snaps into the grid.
  sfx.place(r.cells.length);
  haptics.place();
  if (!rm()) {
    const settle = new Container();
    for (const i of r.cells) {
      const b = new BlockSprite(piece + 1, cell - 4);
      b.position.set(((i % N) - pc) * cell, (Math.floor(i / N) - pr) * cell);
      settle.addChild(b);
    }
    settle.position.set(origin.x, origin.y);
    fxC.addChild(settle);
    for (const i of r.cells) if (!r.cleared.includes(i)) hidden.add(i);
    tween(
      150,
      (t) => {
        // Squashes wide and short, then springs back.
        const s = Math.sin(t * Math.PI) * (1 - t * 0.4);
        settle.scale.set(1 + 0.12 * s, 1 - 0.12 * s);
        settle.y = origin.y + cell * 0.08 * s;
      },
      () => {
        fxC.removeChild(settle);
        for (const i of r.cells) if (!r.cleared.includes(i) && game.board[i]) hidden.delete(i);
        drawBoard();
      },
    );
  }
  drawBoard();

  const lines = r.rows.length + r.cols.length;
  if (r.cleared.length) {
    playClear(before, r, piece, pc, pr);
    sfx.clear(lines, r.streak);
    haptics.clear(lines);
    if (lines >= 3) shake(5);
    glowPulse = 1;
  }
  scorePopup(r, origin, lines);
  comboUpdate(r);
  if (r.boardClear) boardClearFx(origin);
  else cheer(lines, r.streak, origin);
  splitCheck(before.score, game.score);
  const lv = levelFor(game.score);
  if (lv > level) levelUp(lv);
  if (r.dealt) sfx.deal();
  drawTray(r.dealt);
  checkUnlocks(before, r);
  lookMilestones(before, r, origin);
  if (game.score > best) {
    best = game.score;
    if (guest() && mode === "classic") save(BEST_KEY, best);
  }
  if (r.over) {
    runEnd = performance.now();
    setTimeout(gameOver, 450);
  }
}

/**
 * Clearing: a light sweep runs out along each line from where the piece landed, whitening the
 * blocks, and each block bursts into shards in its own colour as the sweep reaches it.
 * Reduced motion: the lines brighten and fade.
 */
function playClear(before: Game, r: PlaceResult, piece: number, pc: number, pr: number): void {
  // The cleared blocks (as they looked), with white light drawn over them.
  const blocksC = new Container();
  const g = new Graphics();
  fxC.addChild(blocksC, g);
  blocksC.position.set(boardX, boardY);
  g.position.set(boardX, boardY);
  const cellsInfo = r.cleared.map((i) => {
    const row = Math.floor(i / N);
    const col = i % N;
    const dist = Math.min(
      r.rows.includes(row) ? Math.abs(col - pc) : 99,
      r.cols.includes(col) ? Math.abs(row - pr) : 99,
    );
    const v = before.board[i] || piece + 1;
    const sprite = new BlockSprite(v, cell - 4);
    sprite.position.set(col * cell + cell / 2, row * cell + cell / 2);
    blocksC.addChild(sprite);
    return { i, row, col, delay: dist * 22, color: colorOf(v), sprite, burst: false };
  });
  const lineBands = (k: number, alpha: number) => {
    for (const row of r.rows)
      g.roundRect(-4, row * cell - 2, bw + 8, cell + 4, cell * 0.2).fill({
        color: 0xffffff,
        alpha: alpha * k,
      });
    for (const col of r.cols)
      g.roundRect(col * cell - 2, -4, cell + 4, bw + 8, cell * 0.2).fill({
        color: 0xffffff,
        alpha: alpha * k,
      });
  };
  const done = () => {
    fxC.removeChild(g, blocksC);
    for (const i of r.cleared) if (!game.board[i]) hidden.delete(i);
    drawBoard();
  };
  if (rm()) {
    tween(
      260,
      (t) => {
        g.clear();
        lineBands(1 - t, 0.25);
        for (const c of cellsInfo) {
          c.sprite.alpha = 1 - t;
          g.roundRect(c.col * cell + 2, c.row * cell + 2, cell - 4, cell - 4, cell * 0.16).fill({
            color: 0xffffff,
            alpha: 0.5 * (1 - t),
          });
        }
      },
      done,
    );
    return;
  }
  const maxDelay = Math.max(...cellsInfo.map((c) => c.delay));
  const total = maxDelay + 90;
  tween(
    total,
    (t) => {
      const ms = t * total;
      g.clear();
      lineBands(Math.max(0, 1 - ms / total), 0.3);
      for (const c of cellsInfo) {
        const x = c.col * cell + 2;
        const y = c.row * cell + 2;
        if (ms < c.delay) {
          // The sweep approaching: the block brightens.
          g.roundRect(x, y, cell - 4, cell - 4, cell * 0.16).fill({
            color: 0xffffff,
            alpha: 0.75 * Math.min(1, 0.25 + ms / (c.delay + 1)),
          });
          continue;
        }
        if (!c.burst) {
          c.burst = true;
          c.sprite.visible = false;
          particles.burst({
            x: boardX + x + cell / 2,
            y: boardY + y + cell / 2,
            color: c.color,
            count: 6,
            speed: cell * 9,
            size: cell * 0.28,
            life: 0.38,
            gravity: 1400,
            dir: -Math.PI / 2,
            spread: Math.PI * 1.6,
          });
          particles.burst({
            x: boardX + x + cell / 2,
            y: boardY + y + cell / 2,
            color: 0xffffff,
            count: 2,
            speed: cell * 6,
            size: cell * 0.16,
            life: 0.25,
            gravity: 0,
            shape: "spark",
          });
        }
        // The block itself shrinks out in a white flash.
        const k = Math.min(1, (ms - c.delay) / 90);
        const s = (cell - 4) * (1 - k);
        if (s > 1)
          g.roundRect(x + (cell - 4 - s) / 2, y + (cell - 4 - s) / 2, s, s, s * 0.16).fill({
            color: 0xffffff,
            alpha: 1 - k,
          });
      }
    },
    done,
  );
}

/**
 * Points: clears float up from where they happened and fly into the score (a coin tick as they
 * land); plain placements just float. Reduced motion: they fade in place.
 */
function scorePopup(r: PlaceResult, origin: { x: number; y: number }, lines: number): void {
  const big = lines > 0;
  const label = r.multiplier > 1 ? `+${r.points}  ×${r.multiplier}` : `+${r.points}`;
  const t = new Text({
    text: label,
    style: {
      ...font,
      fontSize: big ? Math.min(40, 26 + lines * 3) : 18,
      fontWeight: "800",
      fill: big ? 0xffd66b : 0xe8fbf6,
      stroke: { color: BG, width: 5 },
    },
  });
  t.anchor.set(0.5);
  t.position.set(origin.x, origin.y - cell * 0.4);
  flyC.addChild(t);
  if (!big || rm()) {
    if (big) sfx.coin();
    tween(
      380,
      (k) => {
        if (!rm()) t.y = origin.y - cell * 0.4 - 40 * easeOut(k);
        t.alpha = k < 0.5 ? 1 : 1 - (k - 0.5) / 0.5;
      },
      () => flyC.removeChild(t),
    );
    return;
  }
  inFlight += r.points;
  const target = { x: scoreText.x, y: scoreText.y + 24 };
  // Pop up, hold a moment, then fly to the score along a curve.
  tween(140, (k) => {
    t.scale.set(0.4 + 0.8 * easeOutBack(k));
    t.y = origin.y - cell * 0.4 - 30 * easeOut(k);
  });
  const y0 = origin.y - cell * 0.4 - 30;
  tween(
    340,
    (k) => {
      const e = k * k;
      t.x = origin.x + (target.x - origin.x) * e;
      t.y = y0 + (target.y - y0) * e - Math.sin(k * Math.PI) * 30;
      t.scale.set(1.2 - 0.7 * e);
      t.alpha = k < 0.85 ? 1 : 1 - (k - 0.85) / 0.15;
    },
    () => {
      flyC.removeChild(t);
      inFlight -= r.points;
      sfx.coin();
      scoreBump();
    },
    240,
  );
}

/** Cheer words for big clears and long combos: pop in with a wobble, rise and fade. */
const CHEERS: [number, string][] = [
  [5, "UNREAL!"],
  [4, "AMAZING!"],
  [3, "GREAT!"],
  [2, "NICE!"],
];
function cheer(lines: number, streak: number, origin: { x: number; y: number }): void {
  let word = CHEERS.find(([n]) => lines >= n)?.[1];
  if (!word && lines > 0 && streak >= 4) word = streak >= 8 ? "UNSTOPPABLE!" : "ON FIRE!";
  if (!word) return;
  const t = new Text({
    text: word,
    style: {
      ...font,
      fontSize: 30 + Math.min(4, lines) * 3,
      fontWeight: "900",
      fill: glowColor(Math.max(streak, lines + 1)),
      stroke: { color: BG, width: 6 },
      letterSpacing: 1,
    },
  });
  t.anchor.set(0.5);
  const x = Math.min(app.screen.width - 110, Math.max(110, origin.x));
  const y = Math.max(boardY + 30, origin.y - cell * 1.6);
  t.position.set(x, y);
  flyC.addChild(t);
  tween(
    620,
    (k) => {
      if (rm()) t.alpha = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3;
      else {
        t.scale.set(k < 0.3 ? easeOutBack(k / 0.3) : 1);
        t.rotation = Math.sin(k * Math.PI * 4) * 0.12 * (1 - k);
        t.y = y - 26 * easeOut(k);
        t.alpha = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3;
      }
    },
    () => flyC.removeChild(t),
  );
}

function scoreBump(): void {
  if (rm()) return;
  tween(180, (k) => scoreText.scale.set(1 + 0.18 * Math.sin(k * Math.PI)));
}

// --- Combo: the counter flares beside the board and grows; the board edge glows warmer ----------
let glowPulse = 0;
const GLOW_RAMP = [0x5fd3c6, 0xffd66b, 0xffa24d, 0xff6a4d, 0xff4d7a];
const glowColor = (streak: number) => {
  const f = Math.min(GLOW_RAMP.length - 1, Math.max(0, (streak - 1) * 0.6));
  const i = Math.floor(f);
  return mix(GLOW_RAMP[i]!, GLOW_RAMP[Math.min(i + 1, GLOW_RAMP.length - 1)]!, f - i);
};

function comboUpdate(r: PlaceResult): void {
  if (r.multiplier > 1) {
    comboText.text = `COMBO ×${r.multiplier}`;
    comboText.style.fill = glowColor(r.streak);
    const target = Math.min(1.7, 0.9 + 0.1 * r.streak);
    comboText.alpha = 1;
    if (rm()) {
      comboText.scale.set(target);
    } else {
      tween(220, (k) => comboText.scale.set(target * (1.6 - 0.6 * easeOut(k))));
      particles.burst({
        x: comboText.x - comboText.width / 2,
        y: comboText.y,
        color: glowColor(r.streak),
        count: 10,
        speed: 260,
        size: 7,
        life: 0.35,
        gravity: 0,
        shape: "spark",
      });
    }
  } else if (!game.streak && comboText.text) {
    const s = comboText.scale.x;
    tween(
      250,
      (k) => {
        comboText.alpha = 1 - k;
        if (!rm()) comboText.scale.set(s * (1 - 0.3 * k));
      },
      () => {
        if (!game.streak) comboText.text = "";
      },
    );
  }
}

function drawGlow(time: number): void {
  glow.clear();
  const streak = game.streak;
  const base = streak > 0 ? Math.min(0.75, 0.25 + 0.1 * streak) : 0;
  const a = Math.min(1, base + glowPulse * 0.6);
  if (a < 0.01) return;
  const color = glowColor(Math.max(1, streak));
  const breathe = rm() ? 1 : 0.85 + 0.15 * Math.sin(time * 0.004);
  for (let i = 0; i < 5; i++) {
    const pad = 8 + i * 3.5;
    glow
      .roundRect(boardX - pad, boardY - pad, bw + pad * 2, bw + pad * 2, 14 + i * 3)
      .stroke({ color, width: 4, alpha: a * breathe * (0.55 - i * 0.1) });
  }
}

// --- Board clear: shockwave, confetti, banner, fanfare, strong buzz ----------------------------
function boardClearFx(origin: { x: number; y: number }): void {
  sfx.fanfare();
  haptics.big();
  banner("BOARD CLEAR!", 0x9fffe0);
  if (rm()) {
    const flash = new Graphics()
      .roundRect(boardX - 8, boardY - 8, bw + 16, bw + 16, 14)
      .fill(0xffffff);
    fxC.addChild(flash);
    tween(
      350,
      (k) => (flash.alpha = 0.35 * (1 - k)),
      () => fxC.removeChild(flash),
    );
    return;
  }
  shake(10);
  const ring = new Graphics();
  fxC.addChild(ring);
  const maxR = bw * 1.1;
  tween(
    380,
    (k) => {
      ring.clear();
      const e = easeOut(k);
      ring
        .circle(origin.x, origin.y, maxR * e)
        .stroke({ color: 0xffffff, width: 14 * (1 - k) + 2, alpha: 1 - k });
      ring
        .circle(origin.x, origin.y, maxR * 0.7 * e)
        .stroke({ color: 0x9fffe0, width: 6 * (1 - k) + 1, alpha: (1 - k) * 0.7 });
    },
    () => fxC.removeChild(ring),
  );
  for (let i = 0; i < 6; i++)
    particles.burst({
      x: boardX + (bw * (i + 0.5)) / 6,
      y: boardY + bw * 0.4,
      color: lookColor(theme, i % PALETTE),
      count: 16,
      speed: 900,
      size: 11,
      life: 1.1,
      gravity: 1100,
      dir: -Math.PI / 2,
      spread: 1.3,
      flutter: true,
    });
}

function banner(text: string, color: number): void {
  const t = new Text({
    text,
    style: {
      ...font,
      fontSize: 38,
      fontWeight: "900",
      fill: color,
      stroke: { color: BG, width: 7 },
      letterSpacing: 2,
    },
  });
  t.anchor.set(0.5);
  t.position.set(app.screen.width / 2, boardY + bw / 2);
  flyC.addChild(t);
  const hold = 650;
  tween(
    300 + hold + 250,
    (k) => {
      const ms = k * 1200;
      if (ms < 300) {
        t.alpha = ms / 300;
        t.scale.set(rm() ? 1 : 0.4 + 0.6 * easeOutBack(ms / 300));
      } else if (ms > 300 + hold) {
        const f = (ms - 300 - hold) / 250;
        t.alpha = 1 - f;
        if (!rm()) t.y = boardY + bw / 2 - 30 * f;
      }
    },
    () => flyC.removeChild(t),
  );
}

// --- Screen shake (off with reduced motion) ---------------------------------------------------
let shakeAmp = 0;
function shake(px: number): void {
  if (!rm()) shakeAmp = Math.max(shakeAmp, px);
}

// --- Leaderboard splits and levels -----------------------------------------------------------
const fmt = (ms: number) => {
  const s = ms / 1000;
  return `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
};
const pts = (n: number) => n.toLocaleString("en-US");

/** As each split total is passed, a time badge pops under the score: green if a personal best. */
function splitCheck(prev: number, now: number): void {
  for (const sp of SPLIT_POINTS) {
    if (prev >= sp || now < sp || runStart === null) continue;
    const ms = performance.now() - runStart;
    const old = bestSplits[sp];
    const faster = old === undefined || ms < old;
    // Ranked bests are saved from the server's times when its check arrives.
    if (faster && !serverRun && guest()) {
      bestSplits[sp] = ms;
      save(splitsKey(), bestSplits);
    }
    splits.push({ points: sp, ms, faster });
    sfx.ding(faster);
    splitText.text = `${pts(sp)} in ${fmt(ms)}${faster ? "  ★" : ""}`;
    splitText.style.fill = faster ? GOOD : 0xcfe3df;
    splitText.alpha = 1;
    if (!rm()) tween(240, (k) => splitText.scale.set(0.5 + 0.5 * easeOutBack(k)));
  }
}

function levelUp(lv: number): void {
  level = lv;
  levelText.text = `LEVEL ${lv}`;
  sfx.level();
  levelText.style.fill = 0xffffff;
  tween(rm() ? 300 : 340, (k) => {
    if (!rm()) levelText.scale.set(1 + 0.4 * Math.sin(k * Math.PI));
    if (k >= 1) levelText.style.fill = 0x8fc7bd;
  });
}

// --- Looks: milestones change every block to a new look -------------------------------------
let themeRng = themeSeed(game.seed);
let lastLookChange = -Infinity;
let lookClock = 0;

/** The looks this player can get. Step 5 adds the ones earned through achievements (pod). */
/**
 * Looks earned through unlocks (achievements), kept in this browser for now. In step 5 they
 * become signed entitlements in the player's pod, after the server confirms them from a replay.
 */
/** Looks unlocked during this run (for the results card). */
let runUnlocks: ThemeId[] = [];

function unlockedLooks(): readonly ThemeId[] {
  // ?alllooks: preview every look.
  if (new URLSearchParams(location.search).has("alllooks")) return THEME_IDS;
  return THEME_IDS.filter((t) => STARTER_THEME_IDS.includes(t) || earned.has(t));
}

function checkUnlocks(before: Game, r: PlaceResult): void {
  const elapsed = runStart === null ? Infinity : performance.now() - runStart;
  for (const id of unlocksHit(before, r, game, elapsed)) {
    const u = UNLOCKS.find((x) => x.id === id)!;
    // After any board-clear banner, so the two don't overlap.
    grantLook(u.look, r.boardClear ? 1200 : 300);
  }
}

function grantLook(look: ThemeId, delay: number): void {
  if (earned.has(look)) return;
  earned.add(look);
  // A logged-in player's looks are signed into their pod by the server, not kept here.
  if (guest()) save(UNLOCKS_KEY, [...earned]);
  runUnlocks.push(look);
  setTimeout(() => unlockToast(look), delay);
}

/** A card slides down from the top: the new look's blocks, its name, and what earned it. */
function unlockToast(look: ThemeId): void {
  sfx.unlock();
  haptics.big();
  const u = unlockForLook(look)!;
  const w = Math.min(340, app.screen.width - 24);
  const card = new Container();
  const bg = new Graphics()
    .roundRect(0, 0, w, 74, 16)
    .fill(0x13303b)
    .stroke({ color: 0xffd66b, width: 2 });
  card.addChild(bg);
  for (let k = 0; k < 2; k++)
    for (let j = 0; j < 2; j++) {
      const b = new BlockSprite(1 + k * 2 + j, 24);
      b.position.set(26 + j * 26, 24 + k * 26);
      card.addChild(b);
    }
  const t1 = new Text({
    text: `New look unlocked: ${LOOKS[look].name}`,
    style: { ...font, fontSize: 16, fontWeight: "800", fill: 0xffd66b },
  });
  const t2 = new Text({
    text: `${u.title} · ${u.how}`,
    style: { ...font, fontSize: 12, fill: 0xcfe3df, wordWrap: true, wordWrapWidth: w - 90 },
  });
  t1.position.set(78, 12);
  t2.position.set(78, 36);
  card.addChild(t1, t2);
  // Its blocks show the new look even though play stays in the current one.
  forEachIn(card, (b) => b.retex(blockTexture(look, palIndex(b.v))));
  const x = (app.screen.width - w) / 2;
  card.position.set(x, -90);
  toastC.addChild(card);
  const y1 = 64;
  tween(rm() ? 200 : 320, (k) => (card.y = rm() ? y1 : -90 + (y1 + 90) * easeOutBack(k)));
  if (rm()) {
    card.alpha = 0;
    tween(200, (k) => (card.alpha = k));
  }
  tween(
    300,
    (k) => {
      if (rm()) card.alpha = 1 - k;
      else card.y = y1 - (y1 + 90) * k * k;
    },
    () => toastC.removeChild(card),
    2600,
  );
}
function startLook(): ThemeId {
  const want = settings.startLook as ThemeId;
  return unlockedLooks().includes(want) ? want : STARTER_THEME_IDS[0]!;
}

function lookMilestones(before: Game, r: PlaceResult, origin: { x: number; y: number }): void {
  if (!milestonesHit(before, r, game).length) return;
  const now = performance.now();
  if (now - lastLookChange < THEME_COOLDOWN_S * 1000) return;
  const roll = rollTheme(themeRng, theme, unlockedLooks());
  themeRng = roll.state;
  if (!roll.theme) return;
  lastLookChange = now;
  changeLook(roll.theme, origin);
}

/**
 * A ripple sweeps out from where the piece landed, flipping each block to the new look one by
 * one; then the tray's pieces flip. Shimmer sound. Reduced motion: a quick fade instead.
 */
function changeLook(next: ThemeId, origin: { x: number; y: number }): void {
  theme = next;
  sfx.shimmer();
  haptics.tap();
  lookToast(LOOKS[next].name);
  if (rm()) {
    tween(
      320,
      (k) => {
        const a = k < 0.5 ? 1 - k * 1.4 : 0.3 + (k - 0.5) * 1.4;
        cellsC.alpha = trayC.alpha = a;
      },
      () => (cellsC.alpha = trayC.alpha = 1),
    );
    tween(
      160,
      () => undefined,
      () => forEachBlock((b) => b.retex()),
    );
    return;
  }
  // Anything not on the board or in the tray switches straight away.
  forEachIn(dragC, (b) => b.retex());
  forEachIn(ghostC, (b) => b.retex());
  const flipBlock = (b: BlockSprite, delay: number) => {
    let swapped = false;
    tween(
      150,
      (k) => {
        if (k >= 0.5 && !swapped) {
          swapped = true;
          b.retex();
        }
        b.flip = k < 0.5 ? 1 - k * 2 : (k - 0.5) * 2;
      },
      () => (b.flip = 1),
      delay,
    );
  };
  const ox = (origin.x - boardX) / cell - 0.5;
  const oy = (origin.y - boardY) / cell - 0.5;
  boardSprites.forEach((b, i) => {
    const d = Math.hypot((i % N) - ox, Math.floor(i / N) - oy);
    if (b.visible) flipBlock(b, d * 32);
    else b.retex();
  });
  traySlots.forEach((h, s) => h && forEachIn(h, (b) => flipBlock(b, 240 + s * 70)));
  // The ripple itself: a soft ring of light running across the board.
  const ring = new Graphics();
  fxC.addChild(ring);
  const maxR = bw * 1.45;
  tween(
    420,
    (k) => {
      ring.clear();
      ring
        .circle(origin.x, origin.y, maxR * k)
        .stroke({ color: 0xffffff, width: cell * 0.9, alpha: 0.16 * (1 - k) });
      ring
        .circle(origin.x, origin.y, maxR * k)
        .stroke({ color: 0xffffff, width: 3, alpha: 0.6 * (1 - k) });
    },
    () => fxC.removeChild(ring),
  );
}

function lookToast(name: string): void {
  const t = new Text({
    text: `✦ ${name} ✦`,
    style: { ...font, fontSize: 18, fontWeight: "800", fill: 0xe8fbf6, letterSpacing: 1 },
  });
  t.anchor.set(0.5);
  t.position.set(app.screen.width / 2, boardY + bw + 24);
  flyC.addChild(t);
  tween(
    1300,
    (k) => {
      t.alpha = k < 0.15 ? k / 0.15 : k > 0.75 ? (1 - k) / 0.25 : 1;
      if (!rm()) t.scale.set(k < 0.15 ? 0.7 + 0.3 * easeOutBack(k / 0.15) : 1);
    },
    () => flyC.removeChild(t),
  );
}

/** Blocks inside one container. */
function forEachIn(c: Container, fn: (b: BlockSprite) => void): void {
  for (const ch of c.children) {
    if (ch instanceof BlockSprite) fn(ch);
    else if (ch instanceof Container) forEachIn(ch, fn);
  }
}

// --- Game over --------------------------------------------------------------------------------
function gameOver(): void {
  sfx.over();
  haptics.over();
  // Blocks fade to grey row by row, then the results card slides up.
  for (let r = 0; r < N; r++)
    setTimeout(() => {
      for (let c = 0; c < N; c++) if (game.board[r * N + c]) greyed.add(r * N + c);
      drawBoard();
    }, r * 60);
  setTimeout(showResults, N * 60 + 150);
}

function showResults(animate = true): void {
  overC.removeChildren();
  const w = app.screen.width;
  const h = app.screen.height;
  const dim = new Graphics().rect(0, 0, w, h).fill({ color: 0x000000, alpha: 0.5 });
  dim.eventMode = "static";
  const cw = Math.min(330, w * 0.88);
  const lines: Text[] = [];
  const add = (
    text: string,
    size: number,
    fill: number,
    y: number,
    weight = "800",
    x = cw / 2,
    ax = 0.5,
  ) => {
    const t = new Text({
      text,
      style: { ...font, fontSize: size, fontWeight: weight as "800", fill },
    });
    t.anchor.set(ax, 0);
    t.position.set(x, y);
    lines.push(t);
    return t;
  };
  const res = serverRun ? serverResult : null;
  const ranked = !!serverRun && serverRun.mode !== "classic";
  const checked = res && typeof res === "object" ? res : null;
  add(
    ranked ? `${MODE_NAMES[serverRun!.mode]} · ${serverRun!.period}` : "No more moves",
    20,
    0xe8fbf6,
    18,
  );
  add(pts(checked?.score ?? game.score), 48, 0xe8fbf6, 50);
  if (ranked) {
    const status =
      res === "pending" || res === null
        ? ["Checking with the game server…", 0xcfe3df]
        : res === "lost"
          ? ["Lost the server connection: not ranked", 0xff9a8a]
          : res.ranked
            ? ["✓ Checked by the game server", GOOD]
            : [`Not ranked: ${NOT_RANKED[res.reason ?? ""] ?? res.reason}`, 0xff9a8a];
    add(status[0] as string, 15, status[1] as number, 106, "700");
  } else add(game.score >= best ? "New best!" : `Best ${pts(best)}`, 15, 0xffd66b, 106, "600");
  const time = checked
    ? checked.durationMs
    : runStart !== null
      ? (runEnd ?? performance.now()) - runStart
      : 0;
  add(
    `${game.moves} placements · level ${levelFor(game.score)} · ${fmt(time)}`,
    14,
    0x8fc7bd,
    132,
    "600",
  );
  let y = 162;
  for (const look of runUnlocks) {
    add(`New look: ${LOOKS[look].name}`, 15, 0xffd66b, y, "800");
    y += 24;
  }
  // Ranked: the server's split times once checked (the device's until then).
  const shown = checked ? serverSplits : splits;
  for (const s of shown) {
    add(pts(s.points), 15, 0xcfe3df, y, "700", 40, 0);
    add(
      `${fmt(s.ms)}${s.faster ? "  ★ best" : ""}`,
      15,
      s.faster ? GOOD : 0xcfe3df,
      y,
      "700",
      cw - 40,
      1,
    );
    y += 24;
  }
  if (shown.length) y += 8;
  // Step 5: what happened in the player's pod.
  if (me.loggedIn && serverRun) {
    const pr = podReceipt;
    const [txt, col] =
      pr === null || pr === "saving"
        ? ["Saving to your pod…", 0xcfe3df]
        : pr.saved === "saved"
          ? ["✓ Saved to your pod", GOOD]
          : pr.saved === "pending"
            ? ["Not backed up yet: retrying", 0xffd66b]
            : ["Couldn't save to your pod", 0xff9a8a];
    add(txt, 14, col, y, "700");
    y += 28;
  } else if (!me.loggedIn && ranked) {
    add("Log in to keep and publish your times", 14, 0xa9cbc4, y, "600");
    y += 28;
  }
  // Buttons: publish (step 6, opt-in) when there's a signed ranked result, then Play again.
  const buttons: Container[] = [];
  const button = (label: string, primary: boolean, onTap: () => void) => {
    const c = new Container();
    const g = new Graphics().roundRect(0, 0, cw - 60, 48, 14);
    if (primary) g.fill(0x5fd3c6);
    else g.fill({ color: 0xffffff, alpha: 0.1 }).stroke({ color: 0x5fd3c6, width: 2 });
    const t = new Text({
      text: label,
      style: { ...font, fontSize: 18, fontWeight: "800", fill: primary ? 0x0b1a22 : 0xe8fbf6 },
    });
    t.anchor.set(0.5);
    t.position.set((cw - 60) / 2, 24);
    c.addChild(g, t);
    c.position.set(30, y);
    c.eventMode = "static";
    c.cursor = "pointer";
    c.on("pointertap", onTap);
    buttons.push(c);
    y += 58;
  };
  const signedRanked =
    ranked &&
    me.loggedIn &&
    checked?.ranked &&
    typeof podReceipt === "object" &&
    podReceipt?.signedResult;
  if (signedRanked) {
    if (!me.canPublish) {
      add("Players under 13 can't publish to the public leaderboard", 13, 0xa9cbc4, y, "600");
      y += 26;
    } else {
      const key = `${serverRun!.mode}-${serverRun!.period}`;
      const on = publishedSet.has(key);
      button(
        on ? "Published ✓  ·  Unpublish" : "Publish to leaderboard",
        false,
        () => void togglePublish(serverRun!.mode as "daily" | "weekly", serverRun!.period),
      );
    }
  }
  button("Play again", true, () => startRun(mode));
  const ch = y + 14;
  const card = new Graphics()
    .roundRect(0, 0, cw, ch, 18)
    .fill(0x13303b)
    .stroke({ color: 0x5fd3c6, width: 2 });
  const cardC = new Container();
  cardC.addChild(card, ...lines, ...buttons);
  const y0 = h;
  const y1 = (h - ch) / 2;
  const still = rm() || !animate;
  cardC.position.set((w - cw) / 2, still ? y1 : y0);
  overC.addChild(dim, cardC);
  if (!animate) return;
  if (rm()) {
    cardC.alpha = 0;
    tween(250, (t) => (cardC.alpha = t));
  } else tween(320, (t) => (cardC.y = y0 + (y1 - y0) * easeOutBack(t)));
}

function restart(seed = (Math.random() * 2 ** 32) >>> 0): void {
  overC.removeChildren();
  game = newGame(seed);
  serverResult = null;
  serverSplits = [];
  shownScore = 0;
  inFlight = 0;
  level = 1;
  levelText.text = "LEVEL 1";
  runStart = null;
  runEnd = null;
  splits = [];
  runUnlocks = [];
  splitText.text = "";
  comboText.text = "";
  hidden.clear();
  greyed.clear();
  // Each run starts in the player's chosen look, with its own look generator.
  theme = startLook();
  themeRng = themeSeed(game.seed);
  lastLookChange = -Infinity;
  forEachBlock((b) => b.retex());
  drawBoard();
  drawTray(true);
  sfx.deal();
}

// --- Modes: Classic, Daily Dash, Weekly Gauntlet ---------------------------------------------
const NOT_RANKED: Record<string, string> = {
  illegal_move: "a move didn't match the rules",
  bad_times: "the move times didn't add up",
  too_fast: "moves came faster than a person can drag",
  no_moves: "no pieces were placed",
  too_many_moves: "the run was too long",
};
let serverSplits: { points: number; ms: number; faster: boolean }[] = [];
const splitsKey = () => (mode === "classic" ? SPLITS_KEY : `${SPLITS_KEY}.${mode}`);
const DAILY_KEY = "popblock.dailyDays";

/** Start a run in a mode: ranked modes ask the game server for the seed first. */
/** Each start gets a ticket: a slower, older start that finishes late is ignored. */
let startTicket = 0;
async function startRun(m: Mode): Promise<void> {
  const ticket = ++startTicket;
  const stale = () => ticket !== startTicket;
  if (session.run) session.abandon();
  serverRun = null;
  mode = m;
  if (guest()) {
    bestSplits = load<Record<string, number>>(splitsKey(), {});
    best = m === "classic" ? Number(load(BEST_KEY, 0)) : 0;
  } else {
    bestSplits = { ...(me.save!.bestSplits[m] ?? {}) };
    best = me.save!.best[m] ?? 0;
  }
  modes.refresh();
  podReceipt = null;
  if (m === "classic" && guest()) return restart();
  if (m === "classic") {
    // Logged in: the server deals a random seed and checks the run, so it can be saved.
    try {
      const run = await session.start("classic");
      if (stale()) return;
      serverRun = { mode: "classic", period: "" };
      return restart(run.seed);
    } catch {
      if (stale()) return;
      notice("Playing offline: this run won't be saved to your pod.", 2600);
      return restart();
    }
  }
  const label = MODE_NAMES[m];
  const wait = notice(`Getting ${m === "daily" ? "today's" : "this week's"} pieces…`);
  try {
    const run = await session.start(m);
    wait();
    if (stale()) return;
    serverRun = { mode: m, period: run.period };
    restart(run.seed);
    notice(`${label} · ${run.period}`, 1600);
  } catch {
    wait();
    if (stale()) return;
    mode = "classic";
    modes.refresh();
    notice("Can't reach the game server right now. Classic still works.", 3200);
    restart();
  }
}

session.onResult = (res) => {
  serverResult = res;
  serverSplits = res.splits.map((sp) => {
    const old = bestSplits[sp.points];
    const faster = res.ranked && (old === undefined || sp.ms < old);
    if (faster) bestSplits[sp.points] = sp.ms;
    return { ...sp, faster };
  });
  if (res.ranked && guest()) save(splitsKey(), bestSplits);
  if (me.loggedIn) podReceipt = "saving";
  // Tidepool (guests; a logged-in player's days are counted in their pod's save).
  if (res.ranked && res.mode === "daily" && guest()) {
    const days = [...new Set([...load<string[]>(DAILY_KEY, []), res.period])];
    save(DAILY_KEY, days);
    if (dailyUnlocked(days)) grantLook("tidepool", 600);
  }
  if (overC.children.length) showResults(false);
  else if (!game.over && !res.ranked)
    notice(`This run can't be ranked: ${NOT_RANKED[res.reason ?? ""] ?? res.reason}.`, 3200);
};
session.onLost = () => {
  serverResult = "lost";
  notice("Lost the connection to the game server: this run won't be ranked.", 3200);
  if (overC.children.length) showResults(false);
};

/** A short message under the board. Returns a function that removes it. */
function notice(text: string, ms = 0): () => void {
  const t = new Text({
    text,
    style: {
      ...font,
      fontSize: 15,
      fontWeight: "700",
      fill: 0xe8fbf6,
      align: "center",
      wordWrap: true,
      wordWrapWidth: app.screen.width - 40,
      stroke: { color: BG, width: 4 },
    },
  });
  t.anchor.set(0.5);
  t.position.set(app.screen.width / 2, boardY + bw / 2);
  toastC.addChild(t);
  const remove = () => toastC.removeChild(t);
  if (ms) tween(ms, (k) => (t.alpha = k < 0.8 ? 1 : (1 - k) / 0.2), remove);
  return remove;
}

const modes = mountModes({
  current: () => mode,
  inRun: () => game.moves > 0 && !game.over,
  pick: (m) => void startRun(m),
});

// --- Account (step 5) and publishing (step 6) --------------------------------------------------
/** Results published this session (mode-period keys). */
const publishedSet = new Set<string>();

async function togglePublish(m: "daily" | "weekly", period: string): Promise<void> {
  const key = `${m}-${period}`;
  if (publishedSet.has(key)) {
    const ok = await post("./api/unpublish", { mode: m, period });
    if (ok) publishedSet.delete(key);
    notice(ok ? "Unpublished: the leaderboard drops it." : "Couldn't unpublish right now.", 2600);
  } else {
    const r = await post<{ ok: boolean; error?: string }>("./api/publish", { mode: m, period });
    if (r?.ok) publishedSet.add(key);
    notice(
      r?.ok ? "Published: your times are on the leaderboard." : "Couldn't publish right now.",
      2600,
    );
  }
  if (overC.children.length) showResults(false);
}

/** Take in the player's pod state: bests, split bests, looks and settings. */
function applyMe(m: Me): void {
  me = m;
  if (m.loggedIn && m.save) {
    earned.clear();
    for (const l of m.looks ?? []) earned.add(l as ThemeId);
    best = Math.max(m.save.best[mode] ?? 0, mode === "classic" && game.over ? 0 : 0);
    bestSplits = { ...(m.save.bestSplits[mode] ?? {}) };
  } else {
    earned.clear();
    for (const l of load<ThemeId[]>(UNLOCKS_KEY, [])) earned.add(l);
    best = Number(load(BEST_KEY, 0));
    bestSplits = load<Record<string, number>>(splitsKey(), {});
  }
  if (m.notice) notice(m.notice, 3600);
  podBanner();
}

/** Pod unreachable: a banner, retried with backoff (jetsam-platform.md › Saving). */
let retryDelay = 15_000;
let retryTimer: ReturnType<typeof setTimeout> | null = null;
function podBanner(): void {
  document.querySelector(".pb-banner")?.remove();
  if (!me.loggedIn || me.status?.kind !== "pending") {
    retryDelay = 15_000;
    return;
  }
  const b = document.createElement("div");
  b.className = "pb-banner";
  b.innerHTML = `<span>Not backed up to your pod yet</span><button>Retry</button>`;
  const retry = async () => {
    if (retryTimer) clearTimeout(retryTimer);
    const m = await post("./api/retry");
    if (m) applyMe(m);
    if (me.status?.kind === "pending") {
      retryDelay = Math.min(retryDelay * 2, 300_000);
      retryTimer = setTimeout(() => void retry(), retryDelay);
    }
  };
  b.querySelector("button")!.addEventListener("click", () => void retry());
  document.body.appendChild(b);
  retryTimer = setTimeout(() => void retry(), retryDelay);
}

/** After login: the age question, a save that failed verification, settings from the pod. */
async function boot(): Promise<void> {
  const ticketAtBoot = startTicket;
  const q = new URLSearchParams(location.search);
  if (q.has("login_error"))
    notice("Logging in didn't work. You can keep playing as a guest.", 3600);
  let m = await fetchMe();
  if (m.loggedIn && m.needsAge) m = (await post("./api/age", { bracket: await askAge() })) ?? m;
  if (m.loggedIn && m.status?.kind === "rejected") {
    const v = await ask(
      "Your save couldn't be verified",
      "The save in your pod failed its signature check, so it wasn't loaded. You can start fresh (your looks and achievements stay), or log out.",
      [
        { label: "Start fresh", value: "fresh" },
        { label: "Log out", value: "out", alt: true },
      ],
    );
    if (v === "fresh") m = (await post("./api/fresh-start")) ?? m;
    else {
      await post("./auth/logout");
      m = { loggedIn: false };
    }
  }
  // Settings live in the pod for logged-in players.
  if (m.loggedIn && m.settings) {
    for (const k of ["sound", "haptics", "reducedMotion"] as const) setSetting(k, m.settings[k]);
    setSetting("startLook", m.settings.startLook);
  }
  applyMe(m);
  if (m.loggedIn) {
    theme = startLook();
    forEachBlock((b) => b.retex());
    // Logged in: Classic runs are checked by the server too, so they can be saved.
    if (game.moves === 0 && startTicket === ticketAtBoot) void startRun(mode);
  }
}

session.onSaved = (receipt, m) => {
  podReceipt = receipt;
  applyMe(m as Me);
  for (const look of receipt.unlocks) {
    // Shown already if the device spotted it during play; this is the pod's confirmation.
    if (!runUnlocks.includes(look as ThemeId)) {
      runUnlocks.push(look as ThemeId);
      setTimeout(() => unlockToast(look as ThemeId), 400);
    }
  }
  if (overC.children.length) showResults(false);
};

// --- Animation helpers ------------------------------------------------------------------------
const tweens: { t: number; ms: number; fn: (k: number) => void; done?: () => void }[] = [];
/** Run fn(0..1) over ms, after an optional delay. Never blocks input. */
function tween(ms: number, fn: (k: number) => void, done?: () => void, delay = 0): void {
  tweens.push({ t: -delay, ms, fn, done });
}
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeOutBack = (t: number) => {
  const c = 1.70158;
  return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2;
};

app.ticker.add((tk) => {
  const dt = Math.min(0.05, tk.deltaMS / 1000);
  for (const tw of [...tweens]) {
    tw.t += tk.deltaMS;
    if (tw.t < 0) continue;
    const k = Math.min(1, tw.t / tw.ms);
    tw.fn(k);
    if (k >= 1) {
      tweens.splice(tweens.indexOf(tw), 1);
      tw.done?.();
    }
  }
  particles.update(dt);
  const now = performance.now();
  if (drag) {
    // The held piece tilts with its swing and settles upright when still.
    drag.vx *= Math.exp(-dt * 8);
    const tilt = rm() ? 0 : Math.max(-0.28, Math.min(0.28, drag.vx * 0.00035));
    drag.body.rotation += (tilt - drag.body.rotation) * Math.min(1, dt * 18);
    // On a combo, the held piece trails sparks in the combo's colour.
    if (!rm() && game.streak >= 2 && Math.random() < 0.6) {
      const b = drag.view.getBounds();
      particles.burst({
        x: b.x + Math.random() * b.width,
        y: b.y + b.height * (0.4 + Math.random() * 0.6),
        color: glowColor(game.streak),
        count: 1,
        speed: 60,
        size: 5 + Math.min(6, game.streak),
        life: 0.35,
        gravity: -200,
        shape: "spark",
      });
    }
  }
  // Waiting tray pieces bob gently, out of step with each other.
  traySlots.forEach((h, i) => {
    const base = h ? trayBase.get(h) : undefined;
    if (h && base !== undefined) h.y = rm() ? base : base + Math.sin(now * 0.0028 + i * 2.1) * 2.5;
  });
  // Shake decays fast.
  if (shakeAmp > 0.2) {
    world.position.set((Math.random() - 0.5) * 2 * shakeAmp, (Math.random() - 0.5) * 2 * shakeAmp);
    shakeAmp *= Math.exp(-dt * 14);
  } else if (shakeAmp) {
    shakeAmp = 0;
    world.position.set(0, 0);
  }
  glowPulse *= Math.exp(-dt * 5);
  drawGlow(performance.now());
  // Animated looks (Starfield's drifting stars): step the frame a few times a second.
  if (LOOKS[theme].frames > 1) {
    lookClock += dt;
    if (lookClock > 0.2) {
      lookClock = 0;
      lookFrame++;
      forEachBlock((b) => b.retex());
    }
  }
  ghostLines.alpha = rm() ? 0.18 : 0.14 + 0.1 * Math.sin(performance.now() * 0.012);
  // The score counts up to its value (points still flying count in when they land).
  const target = game.score - inFlight;
  if (shownScore !== target) {
    shownScore +=
      Math.sign(target - shownScore) * Math.max(1, Math.ceil(Math.abs(target - shownScore) * 0.25));
    if ((target - shownScore) * Math.sign(target - shownScore) < 0) shownScore = target;
    scoreText.text = pts(shownScore);
  }
  bestText.text = `Best ${pts(best)}`;
  clockText.text = runStart !== null ? fmt((runEnd ?? performance.now()) - runStart) : "";
});

let provs: { name: string; issuer: string }[] = [];
void providers().then((p) => (provs = p));
/** Settings changes reach the player's pod (debounced) when logged in. */
let settingsTimer: ReturnType<typeof setTimeout> | null = null;
function pushSettings(): void {
  if (!me.loggedIn) return;
  if (settingsTimer) clearTimeout(settingsTimer);
  settingsTimer = setTimeout(() => {
    const { sound, haptics, reducedMotion, startLook } = settings;
    void post("./api/settings", { sound, haptics, reducedMotion, startLook });
  }, 600);
}
const settingsPanel = mountSettings({
  onChange: () => {
    drawBoard();
    pushSettings();
  },
  looks: () =>
    THEME_IDS.map((id) => ({
      id,
      name: LOOKS[id].name,
      swatch: lookSwatch(id),
      locked: !unlockedLooks().includes(id),
      how: unlockForLook(id)?.how,
    })),
  onLook: (id) => {
    setSetting("startLook", id);
    pushSettings();
    // Before the first piece is placed, switch now; otherwise from the next run.
    if (game.moves === 0 && !game.over)
      changeLook(id as ThemeId, { x: boardX + bw / 2, y: boardY + bw / 2 });
  },
  account: () => accountHtml(me, provs),
  onAccount: (action, value) => {
    if (action === "login" && value)
      location.href = `./auth/login?issuer=${encodeURIComponent(value)}`;
    if (action === "login-webid" && value)
      location.href = `./auth/login?webId=${encodeURIComponent(value)}`;
    if (action === "logout")
      void post("./auth/logout").then(() => {
        applyMe({ loggedIn: false });
        settingsPanel.refresh();
        void startRun("classic");
      });
    if (action === "results") void openBoards("mine");
  },
});
window.addEventListener("resize", () => requestAnimationFrame(layout));
window.addEventListener("pointerdown", unlockAudio);
layout();
drawTray(true);
if (!load(PLAYED_KEY, false))
  removeHowTo = notice("Drag a block onto the board.\nFill a row or a column to pop it.");
mountBoardsButton();
void boot();

// Offline play (installed app): cache the game once it has loaded online. Production builds
// only; some frames (embedded pages) refuse service workers, which is fine.
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => undefined);

// Dev-only handle for automated checks.
if (import.meta.env.DEV)
  Object.assign(window, {
    __pop: {
      get game() {
        return game;
      },
      set game(g: Game) {
        game = g;
        drawBoard();
        drawTray(false);
      },
      board: () => ({ x: boardX, y: boardY, cell, trayY }),
      tray: () => traySlots.map((s) => (s ? { x: s.x, y: s.y } : null)),
      particles: () => particles.active,
      get look() {
        return theme;
      },
      changeLook: (id: ThemeId) => changeLook(id, { x: boardX + bw / 2, y: boardY + bw / 2 }),
      restart,
      texts: () => flyC.children.map((c) => ({ text: (c as Text).text, a: c.alpha, s: c.scale.x })),
      settings,
      rules: { fits, pieceSize, PIECES },
    },
  });
