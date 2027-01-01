// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import type { Mode } from "./motion";
import { loadFigures } from "./figure";
import { buildRunner } from "./runner";
import { buildRat, SKIN_TONES } from "./enemies";
import { build as buildObstacle } from "./obstacles";
import { build as buildPlatform } from "./platforms";
import { HIGH_TOP, LOW_TOP, type ObstacleKind } from "@alleyrunner/shared";

/**
 * Dev page (lineup.html): every character side by side, for judging the models.
 * ?view=front|three|side|back, ?pose=stand|run|walk|jump|slide|guard|ride|strike, ?t=seconds into the cycle,
 * ?zoom=1 for heads only, ?outfit=…&style=… for the shop items.
 */
const q = new URLSearchParams(location.search);
const view = q.get("view") ?? "three";
const poseName = q.get("pose") ?? "stand";
const t = Number(q.get("t") ?? 0.3);
const zoom = q.get("zoom") === "1";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x20243a);
// The game's lighting: cool hemisphere and moon, plus the runner's warm key and cool rim.
scene.add(new THREE.HemisphereLight(0x7080c0, 0x2a2430, 1.4));
const moon = new THREE.DirectionalLight(0x9fb0ff, 0.5);
moon.position.set(-20, 40, -10);
scene.add(moon);
const key = new THREE.DirectionalLight(0xffd9b0, 1.6);
key.position.set(2, 3, 5);
scene.add(key);
const rim = new THREE.DirectionalLight(0x7fb8ff, 1.2);
rim.position.set(-2, 2.5, -4);
scene.add(rim);
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 20),
  new THREE.MeshStandardMaterial({ color: 0x2a2c38, roughness: 1 }),
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// ?props=1: the obstacles and platforms instead of the people.
if (q.get("props") === "1") {
  const kinds: ObstacleKind[] = ["crate", "fence", "sign", "pipe", "car", "wall"];
  kinds.forEach((k, i) => {
    const o = buildObstacle(k, i);
    o.position.set((i - 2.5) * 2.6, 0, 0);
    o.rotation.y = 0.5;
    scene.add(o);
  });
  const base = { lane: 1, plankIn: true, plankFrom: 0, plankDown: false, plankTo: 0 };
  (
    [
      ["dumpster", LOW_TOP, -5],
      ["cans", LOW_TOP, 0],
      ["scaffold", HIGH_TOP, 5],
    ] as const
  ).forEach(([kind, h, x], i) => {
    const pl = buildPlatform({ ...base, id: i + 1, kind, z0: 8, z1: 14, h });
    pl.position.set(x, 0, 0);
    pl.rotation.y = 0.5;
    scene.add(pl);
  });
}
await loadFigures();
const cast = [
  buildRunner("cargo", {
    outfit: q.get("outfit") ?? undefined,
    style: q.get("style") ?? undefined,
  }),
  buildRunner("joggers", { outfit: q.get("outfit") ?? undefined }),
  buildRunner("thug", { skin: SKIN_TONES[0] }),
  buildRunner("thug", { skin: SKIN_TONES[5] }),
  buildRunner("mugger"),
];
const spacing = 1.3;
if (q.get("props") !== "1")
  cast.forEach((c, i) => {
    c.root.position.x = (i - 2.5) * spacing;
    scene.add(c.root);
  });
const rat = buildRat();
rat.root.position.x = 3 * spacing;
if (q.get("props") !== "1") scene.add(rat.root);

const yaw = { front: 0, three: 0.6, side: Math.PI / 2, back: Math.PI }[view] ?? 0.6;
for (const c of [...cast.map((c) => c.root), rat.root]) c.rotation.y = yaw;

// ?who=0…4: one person, filling the picture.
const who = q.get("who");
if (who !== null) {
  cast.forEach((c, i) => (c.root.visible = i === Number(who)));
  rat.root.visible = false;
}
const camera = new THREE.PerspectiveCamera(zoom ? 22 : 30, innerWidth / innerHeight, 0.1, 100);
if (who !== null) {
  const x = cast[Number(who)]!.root.position.x;
  camera.position.set(x, zoom ? 1.78 : 1.15, zoom ? 2 : 4.3);
  camera.lookAt(x, zoom ? 1.74 : 1.0, 0);
} else if (zoom) {
  camera.position.set(-0.65, 1.8, 7);
  camera.lookAt(-0.65, 1.7, 0);
} else if (q.get("props") === "1") {
  camera.position.set(0, 4.5, -12);
  camera.lookAt(0, 1.2, 4);
} else {
  camera.position.set(0, 1.4, 10.5);
  camera.lookAt(0, 0.95, 0);
}

const MODES: Record<string, Mode> = {
  run: "move",
  walk: "move",
  jump: "air",
  slide: "slide",
  guard: "guard",
  ride: "ride",
};
function frame(time: number) {
  // Play the move up to that moment, so the picture is one the game would show.
  const dt = 1 / 60;
  for (let at = 0; at <= time; at += dt)
    for (const c of cast)
      c.pose({
        dt,
        mode: MODES[poseName] ?? "idle",
        speed: poseName === "run" ? Number(q.get("speed") ?? 12) : poseName === "walk" ? 1.5 : 0,
        vy: poseName === "jump" ? 9.6 - 32 * at : 0,
        strike: poseName === "strike" ? { combo: Number(q.get("combo") ?? 0), age: 0.1 } : null,
      });
  rat.run(time * 3);
  renderer.render(scene, camera);
}
frame(t);
(window as unknown as { __ready: boolean }).__ready = true;
