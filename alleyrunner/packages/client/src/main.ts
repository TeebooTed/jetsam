// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import {
  DT,
  TICK_HZ,
  applyRun,
  equip,
  newRun,
  supportAt,
  KNOCKBACK,
  LANES,
  LANE_WIDTH,
  STUMBLE_S,
  step,
  type InputRecord,
  type Run,
  type RunEvent,
} from "@alleyrunner/shared";
import { Alley } from "./alley";
import { atlasKind, loadCompressedAtlas, setRunnerLight } from "./scenery";
import { Controls } from "./input";
import { EnemyViews } from "./enemies";
import { PlatformViews } from "./platforms";
import { Fx } from "./fx";
import { sfx, unlockAudio } from "./audio";
import { applySettings, buzz, settings } from "./settings";
import { mountSettings } from "./settings-ui";
import { RunSession, type RunMode, type Checked } from "./net";
import {
  accountHtml,
  ask,
  askAge,
  fetchMe,
  post,
  providers,
  style as accountStyle,
  toast,
  type Me,
} from "./account";
import { openBoards } from "./boards";
import type { SavePayload, ShopItem } from "@alleyrunner/shared";
import { PickupViews } from "./pickups";
import { loadSave, storeSave } from "./save";
import { openShop, LOCAL_SHOP, type ShopOps } from "./shop";
import { Hud } from "./hud";
import { ObstacleViews } from "./obstacles";
import { DECK_Y, J } from "./motion";
import { loadFigures } from "./figure";
import { RUNNERS, buildRunner, type RunnerId } from "./runner";

/**
 * Alley Runner (docs/milestones.md). The simulation (shared) steps at a fixed TICK_HZ from recorded
 * inputs; this file draws it, smoothing between ticks, and plays the feel (sounds, effects).
 */

/**
 * Progress between runs: caps, bests, outfits, strike styles, upgrades. A guest's lives in this
 * browser; a logged-in player's is the save the game server signed into their pod (step 7).
 */
let save = loadSave();
/** The logged-in player (or a guest), as the game server sees them. */
let me: Me = { loggedIn: false };
const inPod = () => me.loggedIn && !!me.save;
/** Keep a guest's progress in this browser (a logged-in player's is kept by the server). */
function keep(s: SavePayload): void {
  save = s;
  if (!inPod()) storeSave(s);
}

// Low-quality mode for slower phones: lower resolution, fewer lamp lights (?low).
const LOW = new URLSearchParams(location.search).has("low");

const renderer = new THREE.WebGLRenderer({ antialias: !LOW, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, LOW ? 1 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const NIGHT = 0x0b0d18;
scene.background = new THREE.Color(NIGHT);
scene.fog = new THREE.Fog(0x141428, 25, 150);
scene.add(new THREE.HemisphereLight(0x7080c0, 0x2a2430, 1.4));
const moon = new THREE.DirectionalLight(0x9fb0ff, 0.5);
moon.position.set(-20, 40, -10);
scene.add(moon);

const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 400);
const alley = new Alley(scene);
loadCompressedAtlas(renderer);
const obstacleViews = new ObstacleViews(scene);
const fx = new Fx(scene);
const enemyViews = new EnemyViews(scene, fx);
const platformViews = new PlatformViews(scene);
const pickupViews = new PickupViews(scene);
let runnerId: RunnerId = RUNNERS.some((r) => r.id === save.equipped.runner)
  ? (save.equipped.runner as RunnerId)
  : "cargo";
await loadFigures();
const makeRunner = () =>
  buildRunner(runnerId, { outfit: save.equipped.outfit, style: save.equipped.style });
let runner = makeRunner();
scene.add(runner.root);
/** Rebuild the runner (a new runner, outfit or strike style). */
function dressRunner(): void {
  scene.remove(runner.root);
  runner = makeRunner();
  scene.add(runner.root);
}
function pickRunner(id: string): void {
  if (!RUNNERS.some((r) => r.id === id)) return;
  runnerId = id as RunnerId;
  keep(equip(save, "runner", id));
  if (inPod()) void post("./api/equip", { what: "runner", id });
  dressRunner();
}
/** Logged in: buying and wearing go through the game server, which signs the save into the pod. */
const POD_SHOP: ShopOps = {
  async buy(_s, item: ShopItem) {
    const r = await post<{ ok: boolean; error?: string; me?: Me }>("./api/buy", { item });
    if (!r) return { ok: false, error: "offline" };
    if (r.me) me = r.me;
    return r.ok && r.me?.save
      ? { ok: true, save: r.me.save }
      : { ok: false, error: r.error ?? "failed" };
  },
  async equip(s, what, id) {
    const r = await post("./api/equip", { what, id });
    if (r?.save) {
      me = r;
      return r.save;
    }
    return equip(s, what, id);
  },
};
function shop(): void {
  openShop(
    save,
    (s) => {
      keep(s);
      runnerId = save.equipped.runner as RunnerId;
      dressRunner();
      if (hud.showing && !playing) showTitle();
    },
    inPod() ? POD_SHOP : LOCAL_SHOP,
  );
}
// A skateboard under the runner's feet while the power-up lasts.
const board = new THREE.Group();
{
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.06, 1.1),
    new THREE.MeshStandardMaterial({ color: 0xe0302a, roughness: 0.5 }),
  );
  deck.position.y = DECK_Y - 0.03;
  board.add(deck);
  for (const z of [-0.36, 0.36])
    for (const x of [-0.16, 0.16]) {
      const w = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 0.06, 8),
        new THREE.MeshStandardMaterial({ color: 0xf3e9c8 }),
      );
      w.rotation.z = Math.PI / 2;
      w.position.set(x, 0.05, z);
      board.add(w);
    }
  board.visible = false;
  scene.add(board);
}
// A soft round shadow under the runner (cheaper than shadow maps).
const blob = new THREE.Mesh(
  new THREE.CircleGeometry(0.45, 16),
  new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  }),
);
blob.rotation.x = -Math.PI / 2;
blob.position.y = 0.015;
scene.add(blob);
// The runner's own light (a warm key from the front): with the ambient sky and the moon, the only
// live lights. The alley lights itself (scenery.ts), so lights never come and go mid-run.
const key = new THREE.PointLight(0xffd9b0, 9, 9, 1.4);
scene.add(key);

/** The simulation's x runs left to right as the runner sees it; the camera looks along +z, so world x is mirrored. */
const worldX = (simX: number) => -simX;

const controls = new Controls(renderer.domElement);
const hud = new Hud();
const touch = matchMedia("(pointer: coarse)").matches;

let run: Run = newRun((Math.random() * 2 ** 32) >>> 0);
let inputs: InputRecord[] = [];
let playing = false;
/** Endless or the Daily Alley (today's track, the same for everyone). */
let mode: RunMode = "endless";
/** The game server is watching this run (it dealt the seed and gets every input). */
let watched = false;
let starting = false;
const session = new RunSession();
let acc = 0;
let time = 0;

/** The runner's state one tick ago, for smoothing between ticks. */
let prev = { x: 0, y: 0, z: 0 };
/**
 * Where the runner is drawn sideways. The simulation moves lanes at one flat speed; the drawn
 * runner gathers speed and slows into the new lane, a few hundredths of a second behind.
 */
const drawn = { x: 0, v: 0, z: 0 };
/** How quickly the drawn runner closes on the simulation's (critically damped), 1/s. */
const FOLLOW = 48;
/** Time until a slide throws up its next puff of dust, s. */
let dustT = 0;
/** The camera's smoothed sense of the runner's level. */
let camLevel = 0;

/**
 * Start a run. The Daily Alley always comes from the game server (its seed is the day's, the same
 * for everyone). Endless does too for a logged-in player (so it can be saved); a guest's Endless
 * runs entirely on this device, so it works offline.
 */
async function start(m: RunMode = mode): Promise<void> {
  if (starting || playing) return;
  starting = true;
  mode = m;
  let seed = (Math.random() * 2 ** 32) >>> 0;
  let upgrades = save.upgrades;
  watched = false;
  if (m === "daily" || inPod()) {
    try {
      const st = await session.start(m);
      seed = st.seed;
      upgrades = st.upgrades;
      watched = true;
    } catch {
      if (m === "daily") {
        starting = false;
        toast("The Daily Alley needs a connection to the game server.");
        showTitle();
        return;
      }
      toast("Can't reach the game server: this run won't be saved to your pod.");
    }
  }
  starting = false;
  status = null;
  begin(seed, upgrades);
}

function begin(seed: number, upgrades: Run["upgrades"]): void {
  obstacleViews.reset();
  enemyViews.reset();
  platformViews.reset();
  pickupViews.reset();
  fx.clear();
  tripped = 0;
  run = newRun(seed, upgrades);
  inputs = [];
  acc = 0;
  prev = { x: 0, y: 0, z: 0 };
  Object.assign(drawn, { x: 0, v: 0, z: 0 });
  playing = true;
  controls.take();
}

/** Feel (docs/game-plan.md › Setting, tone and animations); reduced motion swaps freeze-frames, flashes and shakes for fades. */
let freezeT = 0;
let shakeT = 0;
/** Seconds since the runner tripped into the garbage bags (0 = not yet). */
let tripped = 0;
const rm = () => settings.reducedMotion;

function onEvents(ev: RunEvent[]): void {
  const r = run.runner;
  for (const e of ev) {
    switch (e.type) {
      case "strike":
        if (!e.target) sfx.whoosh();
        break;
      case "struck":
      case "defeat": {
        // Strike lands: a comic star burst at the point of contact, a brief freeze-frame, a bonk.
        const en = e.enemy;
        const h = en.kind === "rat" ? 0.5 : 1.3;
        // (Where the blow landed: a knocked enemy is seen staggering back from there.)
        const from = e.type === "struck" && en.kind !== "rat" ? KNOCKBACK : 0;
        fx.burst(new THREE.Vector3(worldX(en.x), en.base + h, en.z - from - 0.3), rm());
        sfx.strike(save.equipped.style, r.combo);
        if (!rm()) freezeT = 0.05;
        buzz(15);
        if (e.type === "defeat") {
          hud.points(e.points * e.multiplier);
          if (en.kind === "rat") sfx.squeak();
          if (en.kind === "thug") setTimeout(() => sfx.clatter(), 350);
          if (en.kind === "mugger") setTimeout(() => sfx.coins(), 450);
        }
        break;
      }
      case "pickup": {
        const k = e.pickup.kind;
        if (k === "cap") sfx.cap();
        else if (k === "gold") sfx.gold();
        else if (k === "heart") sfx.heart();
        else if (k === "whistle") sfx.whistle();
        else sfx.powerUp();
        if (k !== "cap") buzz(20);
        break;
      }
      case "absorbed":
        // The skateboard takes the hit and breaks.
        sfx.crack();
        fx.burst(new THREE.Vector3(worldX(r.x), r.y + 0.3, run.z + 0.5), rm());
        buzz(40);
        break;
      case "multiplier":
        sfx.riff(e.multiplier);
        break;
      case "jump":
        sfx.jump();
        break;
      case "land":
        sfx.land();
        fx.puff(new THREE.Vector3(worldX(r.x), r.y + 0.08, run.z), 5, 1.6, run.speed * 0.5);
        break;
      case "slide":
        sfx.slide();
        break;
      case "bump":
        sfx.bump();
        // Shoulders into the side and is pushed back.
        drawn.v += Math.sign(e.lane - r.lane) * 9;
        buzz(10);
        break;
      case "climb":
        // Running up a plank: it bends a little under the runner, with a wooden creak.
        sfx.creak();
        platformViews.bend(r.lane, run.z);
        break;
      case "hit":
      case "reached":
        // Taking a hit: a stumble, a red flash at the screen edge, a heart cracks, a thud.
        sfx.thud();
        hud.hit(rm());
        buzz(60);
        if (!rm()) shakeT = 0.3;
        break;
      case "over": {
        playing = false;
        tripped = 0.0001;
        // Trips into a pile of garbage bags; the results card slides up; a low trombone.
        fx.bags(new THREE.Vector3(worldX(r.x), r.y, run.z + 1.6));
        sfx.trombone();
        buzz([40, 60, 120]);
        // Caps carry over; bests and totals update. The server replays a watched run; for a
        // logged-in player its numbers go into the pod and come back as the new save.
        const meters = run.z;
        const score = run.score;
        const d = { ...run.defeated };
        const runCaps = run.caps;
        const before = save;
        const after = applyRun(save, { caps: runCaps, score, distance: meters, defeated: d }).save;
        if (watched) {
          session.end(run.tick);
          status ??= { html: "Checking your run…" };
        } else if (inPod())
          status = {
            html: `<span class="no">Not saved: the game server couldn't be reached.</span>`,
          };
        if (!inPod()) keep(after);
        const daily = mode === "daily";
        setTimeout(() => {
          hud.results(
            meters,
            before.best.distance,
            score,
            before.best.score,
            d,
            { run: runCaps, total: inPod() ? before.caps + runCaps : save.caps },
            () => void start(),
            shop,
            daily,
            showTitle,
          );
          if (status) hud.resultStatus(status.html, status.action);
        }, 1100);
        break;
      }
    }
  }
}

/** What the results card says about the server's check (it can arrive before the card shows). */
let status: { html: string; action?: { label: string; fn: () => void } } | null = null;
function setStatus(html: string, action?: { label: string; fn: () => void }): void {
  status = { html, action };
  hud.resultStatus(html, action);
}
const REASONS: Record<NonNullable<Checked["reason"]>, string> = {
  bad_inputs: "the inputs didn't make sense",
  clock_ahead: "it ran faster than real time",
  clock_behind: "the game was paused or lagged too long",
  too_fast: "the inputs came faster than a person can swipe",
};
let lastCheck: Checked | null = null;
session.onResult = (r) => {
  lastCheck = r;
  const what = r.mode === "daily" ? "counts for today's Daily Alley" : "checked";
  if (r.reason)
    setStatus(
      `<span class="no">${r.mode === "daily" ? "Not ranked" : "Not counted"}: ${REASONS[r.reason ?? "bad_inputs"]}.</span>`,
    );
  else if (!me.loggedIn)
    setStatus(
      `<span class="ok">✓ Checked</span>${r.mode === "daily" ? " · log in from ⚙ to keep it and publish it" : ""}`,
    );
  else setStatus(`<span class="ok">✓ Checked: ${what}</span> · saving…`);
};
session.onSaved = (receipt, next) => {
  me = next as unknown as Me;
  if (me.save) save = me.save;
  hud.resultCaps(receipt.caps, save.caps);
  for (const a of receipt.achievements) toast(`🏆 ${a.name}`);
  const r = lastCheck;
  const savedLine =
    receipt.saved === "saved"
      ? "saved to your pod"
      : receipt.saved === "pending"
        ? "your pod can't be reached; it'll be saved when it can"
        : "couldn't be saved";
  if (!r || r.reason)
    return setStatus(
      r?.reason === "clock_ahead" || r?.reason === "clock_behind"
        ? `${status?.html ?? ""} Caps and bests ${savedLine.replace("saved to your pod", "saved to your pod anyway")}.`
        : `${status?.html ?? ""} Nothing was saved.`,
    );
  const head = `<span class="ok">✓ Checked${r.mode === "daily" ? ": today's Daily Alley" : ""}</span> · ${savedLine}`;
  if (r.mode !== "daily" || !receipt.signedResult) return setStatus(head);
  if (!me.canPublish) return setStatus(`${head} · your best today is kept in your pod`);
  const publish = async () => {
    hud.resultStatus(`${head} · publishing…`);
    const p = await post<{ ok?: boolean }>("./api/publish", { period: r.period });
    setStatus(
      p?.ok
        ? `${head} · <span class="ok">on the leaderboard</span>`
        : `${head} · publishing failed`,
      p?.ok ? undefined : { label: "Try again", fn: publish },
    );
  };
  setStatus(`${head} · your best today is signed`, { label: "Publish", fn: publish });
};
session.onLost = () => {
  if (playing) watched = false;
  status = { html: `<span class="no">Lost the connection: this run couldn't be checked.</span>` };
  hud.resultStatus(status.html);
};

let last = performance.now();
renderer.setAnimationLoop(() => {
  const now = performance.now();
  // Catch up after a hitch or on a slow device (up to a second), so the run keeps to real time:
  // the game server checks the run's clock against its own. Choppy at worst, never slow motion.
  let frame = Math.min(1, (now - last) / 1000);
  last = now;
  if (playing) acc += frame;
  // A brief freeze-frame when a strike lands (not with reduced motion). Only the picture stops:
  // the run's time still counts, and the ticks catch up right after.
  if (freezeT > 0) {
    freezeT -= frame;
    frame = 0;
  }
  time += frame;

  if (playing && frame > 0) {
    while (acc >= DT && playing) {
      acc -= DT;
      prev = { x: run.runner.x, y: run.runner.y, z: run.z };
      const input = controls.take();
      if (input) {
        inputs.push({ tick: run.tick, input });
        if (watched) session.input(run.tick, input);
      }
      onEvents(step(run, input));
    }
  } else if (!playing) controls.take();

  // Smooth between the last two ticks.
  const k = playing ? acc / DT : 1;
  const r = run.runner;
  const simX = prev.x + (r.x - prev.x) * k;
  const y = prev.y + (r.y - prev.y) * k;
  const z = prev.z + (run.z - prev.z) * k;

  {
    // Critically damped, solved exactly, so it's the same at any frame rate.
    const off = drawn.x - simX;
    const c = drawn.v + FOLLOW * off;
    const fade = Math.exp(-FOLLOW * frame);
    drawn.x = simX + (off + c * frame) * fade;
    drawn.v = (drawn.v - FOLLOW * c * frame) * fade;
  }
  const x = drawn.x;
  const dist = Math.max(0, z - drawn.z);
  drawn.z = z;
  const lane = Math.max(0, Math.min(LANES - 1, Math.round(x / LANE_WIDTH + (LANES - 1) / 2)));
  /** The surface under the runner (the street, a top, a plank). */
  const floor = r.grounded ? y : supportAt(run.track.platforms, lane, z, y);
  const slope =
    playing && r.grounded && run.z > prev.z ? (r.y - prev.y) / Math.max(0.05, run.z - prev.z) : 0;
  const sliding = r.slideT > 0;
  const riding = playing && run.power.skate > 0;
  const falling = tripped > 0;

  runner.root.position.set(worldX(x), y, z);
  runner.pose({
    dt: frame,
    mode: falling
      ? "air"
      : !playing
        ? "idle"
        : riding
          ? "ride"
          : !r.grounded
            ? "air"
            : sliding
              ? "slide"
              : "move",
    speed: playing ? run.speed : 0,
    dist,
    side: -drawn.v,
    vy: falling ? -5 : r.grounded ? 0 : r.vy,
    slope,
    crouch: sliding,
    stumble: playing ? r.stumbleT / STUMBLE_S : 0,
    strike:
      run.tick - r.lastStrikeTick < TICK_HZ * 0.3
        ? { combo: r.combo, age: (run.tick - r.lastStrikeTick + k) / TICK_HZ }
        : null,
  });
  if (playing && runner.motion.footfall && !riding) sfx.step();
  // A slide scrapes up dust as it goes.
  if (playing && sliding && r.grounded && !riding) {
    dustT -= frame;
    if (dustT <= 0) {
      dustT = 0.05;
      fx.puff(new THREE.Vector3(worldX(x), y + 0.08, z + 0.6), 1, 0.7, run.speed * 0.35);
    }
  }
  // Flicker while safe after a hit.
  runner.root.visible = !(r.invulnerableT > 0 && Math.floor(time * 12) % 2 === 0) || run.over;
  // Out of hearts: the runner's own speed carries them on over their feet and into the bags,
  // toppling faster and faster, then one small bounce on top.
  if (falling) {
    tripped += frame;
    const fall = Math.min(1, tripped / 0.5);
    const rest = Math.max(0, tripped - 0.5);
    runner.root.rotation.x = fall * fall * 1.5;
    runner.root.position.z += 0.9 * (1 - (1 - fall) ** 2);
    runner.root.position.y =
      floor + (y - floor) * (1 - fall * fall) + 1.2 * fall * (1 - fall) + 0.6 * fall * fall;
    if (rest < 0.22) runner.root.position.y += 4 * rest * (0.22 - rest) * 2;
  } else runner.root.rotation.x = 0;
  blob.position.set(worldX(x), floor + 0.015, z);
  key.position.set(worldX(x), y + 2.4, z - 2.2);
  setRunnerLight(worldX(x), y + 2.4, z - 1.2, 1.3);
  blob.scale.setScalar(Math.max(0.4, 1 - (y - floor) * 0.3));

  // Camera: behind and a little above, easing sideways after the runner, rising with jumps.
  const camX = worldX(x) * 0.7;
  camera.position.x += (camX - camera.position.x) * Math.min(1, frame * 8);
  // Rise smoothly with the runner's level (up planks, onto scaffolding), a little with jumps.
  camLevel +=
    ((r.grounded ? y : Math.min(camLevel, y) + Math.max(0, y - camLevel) * 0.3) - camLevel) *
    Math.min(1, frame * 5);
  camera.position.y = 3.1 + camLevel + (y - camLevel) * 0.35 + (r.slideT > 0 ? -0.3 : 0);
  // It dips a little with a heavy landing (off with reduced motion).
  if (!rm()) camera.position.y -= runner.motion.sink * 0.5;
  camera.position.z = z - 6.3;
  // A short camera shake on a hit (off with reduced motion).
  if (shakeT > 0) {
    shakeT -= frame;
    const a = shakeT * 0.6;
    camera.position.x += (Math.random() - 0.5) * a;
    camera.position.y += (Math.random() - 0.5) * a;
  }
  camera.fov = 60 + (run.speed - 10) * 0.7;
  camera.updateProjectionMatrix();
  camera.lookAt(camera.position.x * 0.6, 1.2 + camLevel + (y - camLevel) * 0.25, z + 9);

  alley.update(z, time);
  fx.update(frame);
  platformViews.update(frame);
  obstacleViews.sync(run.track.obstacles, worldX);
  enemyViews.sync(run.track.enemies, run.tick, time, worldX);
  platformViews.sync(run.track.platforms, worldX);
  pickupViews.sync(run.track.pickups, time, runner.root.position, worldX, frame);
  hud.rewards(run.caps, run.power, {
    spring: 10 * (1 + 0.25 * run.upgrades.spring),
    skate: 30 * (1 + 0.25 * run.upgrades.skate),
    magnet: 10 * (1 + 0.25 * run.upgrades.magnet),
    whistle: 8 * (1 + 0.25 * run.upgrades.whistle),
  });
  board.visible = run.power.skate > 0 && !run.over;
  board.position.set(worldX(x), y, z);
  // The board tips, turns and noses up with its rider.
  board.rotation.set(
    r.grounded ? -Math.atan(slope) : -Math.max(-0.12, Math.min(0.12, r.vy * 0.02)),
    Math.atan2(-drawn.v, run.speed) * 0.5,
    runner.motion.pose[J.bodyRoll]! * 0.6,
  );
  hud.update(run.hearts, run.z, run.score, run.multiplier);
  renderer.render(scene, camera);
});

addEventListener("resize", () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
});
// Pause when the tab or app is hidden (no surprise hits on return).
document.addEventListener("visibilitychange", () => {
  if (document.hidden) acc = 0;
  last = performance.now();
});

function showTitle(): void {
  if (playing) return;
  hud.title(touch, save.caps, shop, RUNNERS, runnerId, pickRunner, () => void start("endless"), {
    onDaily: () => void start("daily"),
    onBoards: () => openBoards(me),
    who: me.loggedIn ? (me.name ?? "Player") : null,
  });
}
showTitle();

// The account (step 7): log in with Solid on the game server, then load the save from the pod.
let provs: { name: string; issuer: string }[] = [];
const panel = mountSettings(
  {
    html: () => accountHtml(me, provs),
    click(b) {
      if (b.dataset.login)
        location.href = `./auth/login?issuer=${encodeURIComponent(b.dataset.login)}`;
      else if (b.dataset.loginWebid !== undefined) {
        const v = (document.getElementById("ar-webid") as HTMLInputElement | null)?.value.trim();
        if (v) location.href = `./auth/login?webId=${encodeURIComponent(v)}`;
      } else if (b.dataset.logout !== undefined)
        void post("./auth/logout").then(() => {
          me = { loggedIn: false };
          save = loadSave();
          afterAccount();
        });
    },
    // Friends for the boards: read from the player's own pod (their profile's foaf:knows).
    change(el) {
      if (el.dataset.friends === undefined) return;
      void post("./api/settings", { importFriends: el.checked }).then((r) => {
        if (r) me = r;
      });
    },
  },
  (k, v) => {
    if (me.loggedIn) void post("./api/settings", { [k]: v });
  },
);
function afterAccount(): void {
  if (inPod() && me.save) save = me.save;
  if (me.settings) applySettings(me.settings);
  runnerId = RUNNERS.some((r) => r.id === save.equipped.runner)
    ? (save.equipped.runner as RunnerId)
    : "cargo";
  dressRunner();
  panel.refresh();
  if (hud.showing && !playing && !hud.showingResults) showTitle();
}
const SAVE_REASONS: Record<string, string> = {
  not_json: "it couldn't be read",
  bad_signature: "its signature doesn't match: it was changed, or signed with another key",
  wrong_issuer: "it wasn't made by Alley Runner",
  wrong_type: "it isn't a game save",
  wrong_subject: "it belongs to someone else",
  stale_seq: "it's older than the last save the game wrote",
  unknown_schema: "it's from a newer version of the game",
  bad_payload: "its contents are damaged",
};
async function loadAccount(): Promise<void> {
  accountStyle();
  const q = new URLSearchParams(location.search);
  const err = q.get("login_error");
  if (err) {
    toast(
      err === "issuer_not_allowed"
        ? "That pod provider isn't supported."
        : "Logging in didn't work. Try again.",
    );
    q.delete("login_error");
    history.replaceState(null, "", `${location.pathname}${q.size ? `?${q}` : ""}`);
  }
  [me, provs] = await Promise.all([fetchMe(), providers()]);
  if (me.loggedIn && me.needsAge) {
    const bracket = await askAge();
    me = (await post("./api/age", { bracket })) ?? me;
  }
  if (me.loggedIn && me.status?.kind === "rejected") {
    const v = await ask(
      "Your save couldn't be loaded",
      `The save in your pod didn't pass its check (${SAVE_REASONS[me.status.reason ?? ""] ?? "it couldn't be read"}), so it wasn't used. You can start fresh (the old one is kept aside in your pod) or play without saving for now.`,
      [
        { label: "Start fresh", value: "fresh" },
        { label: "Play without saving", value: "skip", alt: true },
      ],
    );
    if (v === "fresh") me = (await post("./api/fresh-start")) ?? me;
  }
  if (me.notice) toast(me.notice);
  afterAccount();
}
void loadAccount();
addEventListener("pointerdown", unlockAudio);
addEventListener("keydown", unlockAudio);

// Offline play once opened online (built game only): guest Endless runs need no server.
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => undefined);

// Dev-only handle for automated checks.
if (import.meta.env.DEV)
  Object.assign(window, {
    __run: {
      get run() {
        return run;
      },
      get inputs() {
        return inputs;
      },
      get playing() {
        return playing;
      },
      start,
      pickRunner,
      renderer,
      atlasKind,
      scene,
      camera,
      get me() {
        return me;
      },
      get status() {
        return status?.html ?? null;
      },
      TICK_HZ,
    },
  });
