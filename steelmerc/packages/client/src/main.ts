// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import * as shared from "@steelmerc/shared";
import {
  TIDE_FLATS,
  aimAngles,
  baseConfig,
  createFfaWorld,
  createMech,
  createWorld,
  dirFromYawPitch,
  eyePosition,
  getMechDef,
  lockPoint,
  muzzlePosition,
  supportHeight,
  type MechState,
  type WorldState,
} from "@steelmerc/shared";
import { Input } from "./input/input";
import { Hud } from "./hud/hud";
import { Feedback } from "./hud/feedback";
import { Pings } from "./hud/pings";
import { Training } from "./game/training";
import { TOUCH, TouchControls } from "./input/touch";
import { audio } from "./audio/audio";
import { buildMap } from "./render/scene";
import { MechView } from "./render/mechView";
import { Effects } from "./render/effects";
import { ObjectiveViews } from "./render/objectives";
import { DUMMY_PAINT, cpuPaint, type SuitDef, type SuitPaint } from "./render/suits";
import { initSuitKit } from "./render/suits/kit";
import { preloadSuitModels } from "./render/suits/gltf";
import { showMenu, type SessionChoice } from "./menu";
import { settings } from "./settings";
import { api, type MeView } from "./api";
import { showAgeGate, showBlocked, showLogin, showRejected } from "./screens/gate";
import { showHangar } from "./screens/hangar";
import { HangarPreview, paintFromScheme } from "./render/preview";
import { LocalSource } from "./game/local";
import { NetSource } from "./game/net";
import type { GameSource } from "./game/source";

/** Dust from feet further away than this isn't worth drawing, m. */
const DUST_DISTANCE = 140;
const SPRAY = "#dfeef2";
/** Share of the suit's own up and down motion the pilot sees. */
const COCKPIT_BOB = 0.45;
/** How far away a ping can land, m. */
const PING_RANGE = 800;
const PLAYER_ID = "player";
/** The map being shown (backdrop) or played. Swapped at launch. */
let map: shared.MapDef = TIDE_FLATS;
/** Dev-only: ?norender=1 runs the game without drawing (for automated network checks). */
const NO_RENDER = import.meta.env.DEV && new URLSearchParams(location.search).has("norender");

/** What a session runs with: the mode, the suit as built, and its paint (null = suit default). */
interface Launch extends SessionChoice {
  config?: shared.SuitConfig;
  paint?: SuitPaint | null;
}

/** Offline worlds: target range, free-for-all or survival against CPUs, simulated in the browser. */
function buildLocalWorld(choice: Launch): WorldState {
  const config = choice.config ?? baseConfig(choice.suit);
  if (choice.mode === "survival") {
    return shared.createSurvivalWorld({
      mapId: map.id,
      seed: (Math.random() * 2 ** 31) | 0,
      players: [{ id: PLAYER_ID, name: "You", config }],
    });
  }
  if (choice.mode === "ffa") {
    return createFfaWorld({
      difficulty: choice.difficulty,
      mapId: map.id,
      seed: (Math.random() * 2 ** 31) | 0,
      player: { id: PLAYER_ID, name: "You", config },
      cpuCount: choice.short ? shared.SHORT_CPUS : 11,
      // Dev-only: ?duration=60 shortens a match for testing.
      duration:
        (import.meta.env.DEV && Number(new URLSearchParams(location.search).get("duration"))) ||
        (choice.short ? shared.SHORT_DURATION : undefined),
    });
  }
  const mechs: MechState[] = [
    createMech({
      id: PLAYER_ID,
      defId: choice.suit,
      name: "You",
      kind: "player",
      ...map.playerSpawn,
      config,
    }),
    ...map.dummySpawns.map((s, i) =>
      createMech({
        id: `dummy-${i + 1}`,
        defId: "corsair",
        name: `Target ${i + 1}`,
        kind: "dummy",
        ...s,
      }),
    ),
  ];
  return createWorld({ mapId: map.id, seed: 0x5eed, mechs });
}

// --- Renderer and scene (shared by every session)
const canvas = document.getElementById("view") as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: "high-performance",
});
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.3, 1600);
camera.rotation.order = "YXZ";
let mapView = buildMap(scene, map);
initSuitKit(renderer);
addEventListener("resize", () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
});

// --- Adaptive resolution: if frames run long, render fewer pixels rather than drop below 60 fps.
const MAX_PIXEL_RATIO = Math.min(devicePixelRatio, 2);
let pixelRatio = MAX_PIXEL_RATIO;
renderer.setPixelRatio(pixelRatio);
let slowTime = 0;
let fastTime = 0;
let shadows = !new URLSearchParams(location.search).has("noshadows");
mapView.setShadows(shadows);
function adaptResolution(frameDt: number): void {
  if (frameDt > 1 / 52) {
    slowTime += frameDt;
    fastTime = 0;
  } else {
    fastTime += frameDt;
    slowTime = Math.max(0, slowTime - frameDt * 0.5);
  }
  if (slowTime > 1.5 && pixelRatio <= 0.75 && shadows) {
    // Still slow at the lowest resolution: drop real-time shadows too.
    shadows = false;
    mapView.setShadows(false);
    slowTime = 0;
  } else if (slowTime > 1.5 && pixelRatio > 0.75) {
    pixelRatio = Math.max(0.75, pixelRatio - 0.25);
    renderer.setPixelRatio(pixelRatio);
    slowTime = 0;
  } else if (fastTime > 8 && pixelRatio < MAX_PIXEL_RATIO) {
    pixelRatio = Math.min(MAX_PIXEL_RATIO, pixelRatio + 0.25);
    renderer.setPixelRatio(pixelRatio);
    fastTime = 0;
  }
}

// Backdrop while menus are up: the map for login/guest menus, the hangar preview in the hangar.
camera.position.set(0, 40, 160);
camera.lookAt(0, 10, -100);
const preview = new HangarPreview();
let backdrop = "map" as "map" | "hangar" | "none";
let lastBackdrop = performance.now();
(function backdropFrame(now: number) {
  if (backdrop === "none") return;
  const dt = Math.min(0.1, (now - lastBackdrop) / 1000);
  lastBackdrop = now;
  if (NO_RENDER) {
    /* dev: skip drawing */
  } else if (backdrop === "hangar") preview.render(renderer, dt);
  else renderer.render(scene, camera);
  requestAnimationFrame(backdropFrame);
})(performance.now());

// Browsers allow sound only after a click or key press.
for (const type of ["pointerdown", "keydown"] as const)
  addEventListener(type, () => audio.unlock(), { capture: true });

const hudRoot = document.getElementById("hud")!;
void boot();

/**
 * Login and load flow (jetsam-platform.md): log in with Solid → age gate → load and verify the
 * save → hangar → match. Without a server or login, guests can still play; nothing is saved.
 */
async function boot(): Promise<void> {
  await preloadSuitModels(); // authored suit models, if any are deployed
  const params = new URLSearchParams(location.search);
  const devAutostart = params.has("mode") && params.has("suit");
  let me: MeView | null = null;
  if (!devAutostart) me = await api.me().catch(() => null);
  // Served as plain files (no Steelmerc server): offline play only, so there is nothing to log in to.
  const hasServer = devAutostart || me !== null;

  if (!me || !me.loggedIn) {
    if (!devAutostart && hasServer) await showLogin(hudRoot);
    const choice = await showMenu(hudRoot, hasServer);
    return launch(choice);
  }
  let view = me;
  if (view.needsAge) view = await showAgeGate(hudRoot);
  if (view.blocked) return showBlocked(hudRoot);
  if (view.status.kind === "rejected") view = await showRejected(hudRoot, view.status.reason);
  backdrop = "hangar";
  const l = await showHangar(hudRoot, view, preview);
  backdrop = "map";
  return launch({
    mode: l.mode,
    short: l.short,
    training: l.training,
    map: l.map,
    difficulty: l.difficulty,
    suit: l.mech,
    config: l.config,
    paint: paintFromScheme(l.mech, l.scheme),
  });
}

async function launch(choice: Launch): Promise<void> {
  if (choice.map !== map.id) {
    mapView.dispose();
    map = shared.getMapDef(choice.map);
    mapView = buildMap(scene, map);
    mapView.setShadows(shadows);
  }
  let source: GameSource;
  if (choice.mode.startsWith("online-")) {
    const status = document.createElement("div");
    status.className = "overlay menu";
    status.innerHTML = `<div class="card"><h1>STEELMERC</h1><p>Connecting to the match server…</p></div>`;
    hudRoot.appendChild(status);
    try {
      source = await NetSource.connect(
        choice.mode === "online-team"
          ? "team"
          : choice.mode === "online-survival"
            ? "survival"
            : "ffa",
        map.id,
      );
    } catch (e) {
      status.innerHTML = `<div class="card"><h1>CAN'T CONNECT</h1><p>${(e as Error).message}</p><button class="go" onclick="location.href=location.pathname">Back</button></div>`;
      return;
    }
    status.remove();
  } else {
    source = new LocalSource(
      buildLocalWorld(choice),
      PLAYER_ID,
      choice.mode === "ffa" ? "ffa" : choice.mode === "survival" ? "survival" : "range",
    );
  }
  runGame(source, choice);
}

/** The match loop: input → source (local sim or network) → render and HUD. */
function runGame(source: GameSource, choice: Launch): void {
  const effects = new Effects(scene);
  const objectives = source.mode === "team" ? new ObjectiveViews(scene, map) : null;
  const views = new Map<string, MechView>();
  let rosterVersion = -1;
  const input = new Input(canvas);
  let hud: Hud | null = null;
  const feedback = new Feedback(hudRoot);
  const pings = new Pings(hudRoot);
  const training = choice.training ? new Training(hudRoot, TOUCH) : null;
  let touch: TouchControls | null = null;
  if (TOUCH) {
    input.useTouch();
    touch = new TouchControls(hudRoot, input);
    hudRoot.insertAdjacentHTML(
      "beforeend",
      `<div class="rotate-hint">Turn your phone sideways to play</div>`,
    );
  }
  let thirdPerson = false;
  let aimSet = false;
  const lobby = document.createElement("div");
  lobby.className = "overlay menu lobby hidden";
  hudRoot.appendChild(lobby);

  const paintFor = (m: MechState): SuitPaint | null => {
    if (m.id === source.playerId && choice.paint) return choice.paint;
    const p = source.paintOf(m.id);
    if (p) return paintFromScheme(m.defId as SuitDef["id"], p as shared.PaintScheme);
    if (m.kind === "dummy") return DUMMY_PAINT;
    if (m.kind === "cpu") return cpuPaint(m.defId as SuitDef["id"], m.id);
    return null;
  };
  const rebuildViews = (world: WorldState) => {
    const keep = new Set(world.mechs.map((m) => m.id));
    for (const [id, v] of views) {
      const m = world.mechs.find((x) => x.id === id);
      if (!keep.has(id) || (m && v.defId !== m.defId)) {
        v.dispose();
        views.delete(id);
      }
    }
    for (const m of world.mechs)
      if (!views.has(m.id)) views.set(m.id, new MechView(m.defId, paintFor(m), scene));
  };

  let last = performance.now();
  let fpsSmooth = 60;
  const lockVec = new THREE.Vector3();
  const camPos = new THREE.Vector3();
  const lookDir = new THREE.Vector3();

  function frame(now: number): void {
    const frameDt = Math.min(0.25, (now - last) / 1000);
    last = now;
    fpsSmooth += (1 / Math.max(frameDt, 1e-4) - fpsSmooth) * 0.05;

    const status = source.status();
    lobby.classList.toggle("hidden", !status);
    if (status)
      lobby.innerHTML = `<div class="card"><h1>${source.mode === "team" ? "TEAM BATTLE" : "FREE-FOR-ALL"}</h1><p>${status}</p></div>`;

    const f = source.frame(frameDt, input, input.locked);
    if (!f) {
      backdrop = "map";
      requestAnimationFrame(frame);
      return;
    }
    backdrop = "none";
    const { world, prev: prevWorld, alpha } = f;
    if (source.rosterVersion !== rosterVersion || views.size !== world.mechs.length) {
      rosterVersion = source.rosterVersion;
      rebuildViews(world);
    }
    const me = world.mechs.find((m) => m.id === source.playerId);
    if (!hud && me) hud = new Hud(hudRoot, me, source.mode, map.name);
    if (me && !aimSet) {
      input.aimYaw = me.legYaw;
      aimSet = true;
    }

    // Events: shots start at the muzzle as drawn; hits flash; respawns rebuild the suit.
    for (const e of f.events) {
      if (e.type === "shot") {
        const shooter = world.mechs.find((m) => m.id === e.mechId);
        if (shooter && getMechDef(shooter.defId).mounts[e.mount])
          e.from = muzzlePosition(shooter, getMechDef(shooter.defId), e.mount);
        // Seen from outside, the shot leaves the barrel where the moving suit has it.
        if (shooter && (shooter.id !== source.playerId || thirdPerson))
          e.from =
            views.get(shooter.id)?.asDrawn(e.from, shooter.legYaw + shooter.torsoTwist) ?? e.from;
        views.get(e.mechId)?.fired();
      }
      if (e.type === "hit") views.get(e.mechId)?.hit(e.zone);
      if (e.type === "respawn") {
        views.get(e.mechId)?.dispose();
        views.delete(e.mechId);
        const m = world.mechs.find((x) => x.id === e.mechId);
        if (m) views.set(m.id, new MechView(m.defId, paintFor(m), scene));
        if (m && m.id === source.playerId) input.aimYaw = m.legYaw;
      }
    }
    effects.onEvents(f.events, (id) => world.mechs.find((m) => m.id === id)?.pos ?? null);
    if (hud && me) hud.onEvents(f.events, world, me.id);
    if (me) feedback.onEvents(f.events, world, me.id);
    audio.onEvents(f.events, world, me?.id ?? null);
    if (me) {
      training?.update(me, f.events, frameDt);
      touch?.update(me);
    }
    for (const p of source.takePings()) {
      pings.add(p);
      audio.ping();
    }

    if (input.takePing() && me && !me.destroyed) {
      const def = getMechDef(me.defId);
      const eye = eyePosition(me, def);
      const aim = aimAngles(me, def, world.time);
      const dir = dirFromYawPitch(aim.yaw, aim.pitch);
      const hit = shared.castRay(world.mechs, map, eye, dir, PING_RANGE, me.id);
      const foe = world.mechs.find((m) => m.id === hit?.mechId && shared.isEnemy(me, m));
      if (hit) source.sendPing({ from: me.id, pos: hit.point, targetId: foe?.id ?? null });
    }
    if (input.takeCameraToggle()) thirdPerson = !thirdPerson;

    // Mechs (interpolated; a respawned mech snaps to its new spot).
    for (const m of world.mechs) {
      const p = prevWorld.mechs.find((x) => x.id === m.id);
      const prev = p && p.destroyed === m.destroyed ? p : m;
      const probe = { ...m, pos: { ...m.pos, y: m.pos.y + 0.01 } };
      const groundAt = (x: number, z: number): number => {
        probe.pos.x = x;
        probe.pos.z = z;
        return supportHeight(probe, map);
      };
      const view = views.get(m.id);
      if (!view) continue;
      view.update(prev, m, alpha, frameDt, groundAt);
      for (const f of view.footfalls) {
        audio.footstep(m, m.id === me?.id, f.force);
        if (camPos.distanceTo(new THREE.Vector3(f.x, f.y, f.z)) < DUST_DISTANCE)
          effects.dust(f, (f.landing ? 1 : 0.45) * f.force, m.inWater ? SPRAY : mapView.dust);
      }
      view.setLod(camPos.distanceTo(new THREE.Vector3(m.pos.x, m.pos.y + 5, m.pos.z)));
      view.setTeam(
        source.mode === "team" && me && m.id !== me.id
          ? m.team === me.team
            ? "friend"
            : "foe"
          : null,
      );
    }
    effects.syncProjectiles(world.projectiles);
    effects.update(frameDt);
    mapView.update(world.time);
    if (objectives && world.match)
      objectives.update(world.match.objectives, me?.team ?? null, world.time);

    if (me) {
      // Camera
      const meView = views.get(me.id)!;
      const def = getMechDef(me.defId);
      const pm = prevWorld.mechs.find((x) => x.id === me.id)!;
      const prevMe = pm.destroyed === me.destroyed ? pm : me;
      const lerp = (a: number, b: number) => a + (b - a) * alpha;
      const eyeNow = eyePosition(me, def);
      const eyePrev = eyePosition(prevMe, def);
      const eye = new THREE.Vector3(
        lerp(eyePrev.x, eyeNow.x),
        lerp(eyePrev.y, eyeNow.y),
        lerp(eyePrev.z, eyeNow.z),
      );
      const aim = aimAngles(me, def, world.time); // includes heat sway
      if (me.destroyed) {
        meView.setVisible(true);
        const a = world.time * 0.25;
        camera.position.set(
          me.pos.x + Math.sin(a) * 30,
          me.pos.y + 14,
          me.pos.z + Math.cos(a) * 30,
        );
        camera.lookAt(me.pos.x, me.pos.y + 3, me.pos.z);
      } else if (thirdPerson) {
        meView.setVisible(true);
        const fwd = dirFromYawPitch(aim.yaw, aim.pitch);
        const back = 22 * (def.eye[1] / 8.6);
        camera.position.set(eye.x - fwd.x * back, eye.y + 5 - fwd.y * back, eye.z - fwd.z * back);
        camera.position.y = Math.max(camera.position.y, 2);
        camera.lookAt(eye.x + fwd.x * 40, eye.y + fwd.y * 40, eye.z + fwd.z * 40);
      } else {
        meView.setVisible(false);
        // The cockpit rides the suit's own steps and landings.
        const bob = settings.reducedMotion
          ? 0
          : THREE.MathUtils.clamp(meView.bob * COCKPIT_BOB, -0.45, 0.15);
        camera.position.set(eye.x, eye.y + bob, eye.z);
        camera.rotation.set(aim.pitch, aim.yaw, 0);
      }
    } else {
      // Spectating: slow orbit over the map.
      const a = world.time * 0.05;
      camera.position.set(Math.sin(a) * 380, 140, Math.cos(a) * 380);
      camera.lookAt(0, 0, 0);
    }
    const look = camera.getWorldDirection(lookDir);
    const camYaw = Math.atan2(-look.x, -look.z);
    if (me) {
      const shake = feedback.update(world, me, camYaw, frameDt);
      if (!me.destroyed) {
        camera.rotation.y += shake.yaw;
        camera.rotation.x += shake.pitch;
      }
    }
    audio.update(world, me, { ...camera.position, yaw: camYaw }, frameDt);
    pings.update(world, camera, frameDt);
    camPos.copy(camera.position);

    let lockScreen: { x: number; y: number } | null = null;
    const lt = me?.lock.targetId ? world.mechs.find((m) => m.id === me.lock.targetId) : undefined;
    if (lt) {
      const p = lockPoint(lt);
      lockVec.set(p.x, p.y, p.z).project(camera);
      if (lockVec.z < 1)
        lockScreen = {
          x: ((lockVec.x + 1) / 2) * innerWidth,
          y: ((1 - lockVec.y) / 2) * innerHeight,
        };
    }

    adaptResolution(frameDt);
    if (hud && me)
      hud.update(world, me, {
        fps: fpsSmooth,
        locked: input.locked,
        scoreboard: input.scoreboard,
        thirdPerson,
        lockScreen,
        debrief: source.debrief?.() ?? null,
      });
    if (!NO_RENDER) renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  addEventListener("beforeunload", () => source.leave());

  // Dev-only handle for automated checks (stripped from production builds).
  if (import.meta.env.DEV) {
    (window as unknown as { __steelmerc: unknown }).__steelmerc = {
      get world() {
        return source instanceof LocalSource
          ? source.current
          : source.frame(0, input, false)?.world;
      },
      source,
      input,
      renderer,
      audio,
      training,
      pings,
      shared,
      choice,
      get thirdPerson() {
        return thirdPerson;
      },
      get debrief() {
        return source.debrief?.() ?? null;
      },
    };
  }
}
