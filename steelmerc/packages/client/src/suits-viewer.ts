// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { getMechDef } from "@steelmerc/shared";
import { initSuitKit } from "./render/suits/kit";
import { preloadSuitModels } from "./render/suits/gltf";
import { SUITS } from "./render/suits";
import { Suit } from "./render/mechView";

/** Dev showroom: all four suits side by side. Not part of the game. */
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color("#0f1216");
scene.fog = new THREE.Fog("#0f1216", 60, 140);
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.5, 400);
camera.position.set(0, 9, -42);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 5.5, 0);
controls.enableDamping = true;

scene.add(new THREE.HemisphereLight("#dfe8f5", "#2a2520", 0.9));
const key = new THREE.DirectionalLight("#fff2dc", 2.2);
key.position.set(-20, 30, -25);
scene.add(key);
const rim = new THREE.DirectionalLight("#9cc8ff", 1.4);
rim.position.set(25, 15, 30);
scene.add(rim);

const floor = new THREE.Mesh(
  new THREE.CircleGeometry(70, 64),
  new THREE.MeshStandardMaterial({ color: "#1b1f24", roughness: 0.9 }),
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

initSuitKit(renderer);
await preloadSuitModels();
const order = ["gull", "corsair", "breakwater", "kraken"] as const;
// Camera looks from −z, so +x is screen-left: list right-to-left to read Gull → Kraken.
const xs = [16.5, 5.5, -6, -18.5];
// ?only=gull shows one suit at the origin, for close-up checks.
const only = new URLSearchParams(location.search).get("only");
const shown = order.filter((id) => !only || id === only);
const suits = shown.map((id, i) => {
  const s = new Suit(SUITS[id]);
  s.root.position.set(only ? 0 : xs[i]!, 0, 0);
  scene.add(s.root);
  const tag = document.createElement("div");
  tag.className = "tag";
  tag.innerHTML = `<b>${SUITS[id].name.toUpperCase()}</b><span>${SUITS[id].label}</span>`;
  document.body.appendChild(tag);
  return { s, tag };
});
const meshes = suits.reduce((n, { s }) => n + s.meshCount, 0);
document.getElementById("stats")!.textContent = `${meshes} meshes for ${suits.length} suits`;

const state = { walk: false, run: false, twist: false, heat: 0 };
const toggle = (id: "walk" | "run" | "twist") => {
  const btn = document.getElementById(id)!;
  btn.addEventListener("click", () => {
    state[id] = !state[id];
    btn.classList.toggle("on", state[id]);
  });
};
toggle("walk");
toggle("run");
toggle("twist");
document
  .getElementById("fire")!
  .addEventListener("click", () => suits.forEach(({ s }) => s.fired()));
document
  .getElementById("heat")!
  .addEventListener("input", (e) => (state.heat = +(e.target as HTMLInputElement).value / 100));
document.getElementById("damage")!.addEventListener("click", () => {
  for (const { s } of suits)
    for (const m of s.zoneMaterials.get("left_arm") ?? []) m.color.multiplyScalar(0.3);
});

addEventListener("resize", () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
});

const clock = new THREE.Clock();
const v = new THREE.Vector3();
function frame(): void {
  const dt = Math.min(0.05, clock.getDelta());
  const t = clock.elapsedTime;
  for (const { s, tag } of suits) {
    // Yaw 0 faces −z, toward the default camera.
    s.walkInPlace(
      {
        speed: state.run ? getMechDef(s.def.id).topSpeed : state.walk ? 5 : 0,
        torsoYaw: state.twist ? Math.sin(t * 0.8) * 1.2 : 0,
        pitch: state.twist ? Math.sin(t * 0.6) * 0.3 : 0,
        heatFraction: state.heat,
      },
      dt,
    );
    v.set(s.root.position.x, 13.5 * s.def.scale, 0).project(camera);
    tag.style.left = `${((v.x + 1) / 2) * innerWidth}px`;
    tag.style.top = `${((1 - v.y) / 2) * innerHeight}px`;
    tag.style.display = v.z < 1 ? "block" : "none";
  }
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
frame();

if (import.meta.env.DEV) Object.assign(window, { __cam: camera, __ctl: controls });
