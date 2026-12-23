// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { settings, setSetting, type Settings } from "./settings";

/**
 * The settings button (top right, under the score) and its panel: the account (log in or out) at
 * the top, then sound, haptics, reduced motion.
 */

const CSS = `
.ar-gear { position: fixed; top: calc(max(12px, env(safe-area-inset-top)) + 58px); right: 12px; width: 38px; height: 38px;
  border-radius: 12px; border: 0; background: rgba(0,0,0,.4); color: #dde; font-size: 18px; z-index: 6; cursor: pointer; }
.ar-panel { position: fixed; top: calc(max(12px, env(safe-area-inset-top)) + 102px); right: 12px; z-index: 6; display: none;
  background: rgba(12,14,26,.95); border: 2px solid #ffd23d; border-radius: 14px; padding: 6px 14px; min-width: 210px;
  font: 600 16px ui-rounded, system-ui, sans-serif; color: #eef; }
.ar-panel.open { display: block; }
.ar-panel label { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; gap: 14px; cursor: pointer; }
.ar-panel input { appearance: none; width: 44px; height: 26px; border-radius: 13px; background: #3a3d55; position: relative; cursor: pointer; margin: 0; }
.ar-panel input::after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: transform .15s; }
.ar-panel input:checked { background: #ffd23d; }
.ar-panel input:checked::after { transform: translateX(18px); }
.ar-port { display: block; padding: 8px 0 10px; color: inherit; font-size: 14px; }
`;
const ROWS: [keyof Settings, string][] = [
  ["sound", "Sound"],
  ["haptics", "Haptics"],
  ["reducedMotion", "Reduced motion"],
];

export interface SettingsPanel {
  /** Re-draw the panel (after logging in, or settings loaded from the pod). */
  refresh(): void;
}

/** Inside a Jetsam hub the game has a path of its own, and this is the way back out. */
const PORT_LINK = location.pathname.startsWith("/play/")
  ? `<a class="ar-port" href="/">← Back to the port</a>`
  : "";

export function mountSettings(
  account: {
    html: () => string;
    click: (el: HTMLElement) => void;
    change?: (el: HTMLInputElement) => void;
  } | null = null,
  onChange: (k: keyof Settings, v: boolean) => void = () => undefined,
): SettingsPanel {
  const st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);
  const gear = document.createElement("button");
  gear.className = "ar-gear";
  gear.setAttribute("aria-label", "Settings");
  gear.textContent = "⚙";
  const panel = document.createElement("div");
  panel.className = "ar-panel";
  const render = () =>
    (panel.innerHTML =
      PORT_LINK +
      (account?.html() ?? "") +
      ROWS.map(
        ([k, l]) =>
          `<label>${l}<input type="checkbox" data-k="${k}" ${settings[k] ? "checked" : ""}></label>`,
      ).join(""));
  render();
  const applyRm = () => document.body.classList.toggle("rm", settings.reducedMotion);
  applyRm();
  gear.addEventListener("click", (e) => {
    e.stopPropagation();
    panel.classList.toggle("open");
  });
  for (const ev of ["touchstart", "mousedown"]) {
    gear.addEventListener(ev, (e) => e.stopPropagation());
    panel.addEventListener(ev, (e) => e.stopPropagation());
  }
  panel.addEventListener("change", (e) => {
    const el = e.target as HTMLInputElement;
    if (!el.dataset.k) return account?.change?.(el);
    setSetting(el.dataset.k as keyof Settings, el.checked);
    applyRm();
    onChange(el.dataset.k as keyof Settings, el.checked);
  });
  panel.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("button");
    if (b) account?.click(b);
  });
  // Typing a WebID shouldn't steer the runner.
  panel.addEventListener("keydown", (e) => e.stopPropagation());
  document.body.append(gear, panel);
  return {
    refresh() {
      render();
      applyRm();
    },
  };
}
