// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// The hub page around a game: it owns the save and the pod, and the game only sees its own data.
import { GameSave, MAX_SAVE_BYTES } from "../sdk/saves.js";
import { remembered } from "../sdk/remember.js";

const LABEL = {
  local: "Saved in this browser",
  unsaved: "This browser won't store saves",
  syncing: "Saving to your pod",
  synced: "Saved to your pod",
  offline: "Pod unreachable, saved here",
};
const frame = document.querySelector("iframe");
const chip = document.querySelector("[data-save]");
const soundButton = document.querySelector("[data-sound]");
const { game, merge } = document.body.dataset;

let sound = localStorage.getItem("jetsam:sound") !== "off";
let ready = false;
let sent = "";
const save = new GameSave({ game, rule: merge });
// The frame's origin is opaque, so "*" is the only possible target; `source` below is the check.
const post = (message) => frame.contentWindow.postMessage({ jetsam: 1, ...message }, "*");

function label(state, text = LABEL[state]) {
  chip.dataset.state = state;
  chip.querySelector("span").textContent = text;
}
save.onChange = (s) => {
  label(s.state);
  const now = JSON.stringify(s.data);
  if (ready && now !== sent) {
    sent = now;
    post({ type: "save", save: s.data });
  }
};
label(save.state);

addEventListener("message", (e) => {
  if (e.source !== frame.contentWindow || e.data?.jetsam !== 1) return;
  if (e.data.type === "ready") {
    ready = true;
    sent = JSON.stringify(save.data);
    post({ type: "hello", save: save.data, sound });
    frame.focus();
  }
  if (e.data.type === "store") {
    const { data } = e.data;
    const text = JSON.stringify(data);
    if (!data || typeof data !== "object" || Array.isArray(data) || text.length > MAX_SAVE_BYTES)
      return label("unsaved", "This game sent a save that can't be stored");
    sent = text;
    save.update(JSON.parse(text));
  }
});

function showSound() {
  soundButton.textContent = sound ? "Sound on" : "Sound off";
}
soundButton.addEventListener("click", () => {
  sound = !sound;
  localStorage.setItem("jetsam:sound", sound ? "on" : "off");
  showSound();
  post({ type: "sound", sound });
  frame.focus();
});
showSound();
// Set here rather than in the HTML so the game can't say it's ready before anyone is listening.
frame.src = frame.dataset.src;

addEventListener("online", () => void save.sync());
document.addEventListener("visibilitychange", () => {
  if (document.hidden && save.state !== "synced") void save.sync();
});

if (remembered()) {
  try {
    const { Pod } = await import("../sdk/pod.js");
    const pod = new Pod();
    if (await pod.restore()) await save.attach(pod);
  } catch {
    label("offline", "Pod signed out, saved here");
  }
}
