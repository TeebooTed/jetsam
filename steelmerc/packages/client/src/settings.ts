// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * Device settings: volumes, reduced motion, whether training was finished on this device. Kept in
 * this browser only, like key repeat or pointer speed; nothing about the player is sent anywhere.
 */
export interface DeviceSettings {
  master: number; // 0–1
  effects: number;
  music: number;
  reducedMotion: boolean;
  trained: boolean;
}
const KEY = "steelmerc.device";

function load(): DeviceSettings {
  const base: DeviceSettings = {
    master: 0.8,
    effects: 0.9,
    music: 0.45,
    reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
    trained: false,
  };
  try {
    return { ...base, ...(JSON.parse(localStorage.getItem(KEY) ?? "{}") as object) };
  } catch {
    return base;
  }
}

export const settings = load();

export function setSetting<K extends keyof DeviceSettings>(k: K, v: DeviceSettings[K]): void {
  settings[k] = v;
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    /* private window: the setting lasts for this visit */
  }
}

/** Volume sliders and the motion switch; `onChange` runs after each change. */
export function settingsPanel(onChange: () => void): HTMLElement {
  const el = document.createElement("div");
  el.className = "settings";
  const slider = (k: "master" | "effects" | "music", label: string) =>
    `<label><span>${label}</span><input type="range" min="0" max="100" value="${Math.round(settings[k] * 100)}" data-k="${k}"></label>`;
  el.innerHTML = `<div class="label">Settings (this device)</div>
    ${slider("master", "Volume")}${slider("effects", "Effects")}${slider("music", "Music")}
    <label><span>Reduced motion</span><input type="checkbox" data-k="reducedMotion" ${settings.reducedMotion ? "checked" : ""}></label>`;
  el.addEventListener("input", (e) => {
    const t = e.target as HTMLInputElement;
    const k = t.dataset.k;
    if (k === "reducedMotion") setSetting(k, t.checked);
    else if (k === "master" || k === "effects" || k === "music") setSetting(k, +t.value / 100);
    onChange();
  });
  return el;
}
