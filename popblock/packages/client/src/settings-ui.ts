// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { settings, setSetting, type Settings } from "./settings";

/**
 * The settings button (top right) and its panel: sound, haptics, reduced motion, and the look
 * each run starts in (locked looks show but can't be picked yet).
 */

const CSS = `
.pb-gear { position: fixed; top: max(10px, env(safe-area-inset-top)); right: 12px; width: 40px; height: 40px;
  border-radius: 12px; border: 0; background: rgba(255,255,255,.08); color: #cfeee7; font-size: 20px; z-index: 10;
  display: flex; align-items: center; justify-content: center; cursor: pointer; }
.pb-panel { position: fixed; top: calc(max(10px, env(safe-area-inset-top)) + 48px); right: 12px; z-index: 10;
  background: #13303b; border: 2px solid #5fd3c6; border-radius: 16px; padding: 8px 14px 12px; width: min(300px, calc(100vw - 48px));
  font: 600 16px ui-rounded, system-ui, sans-serif; color: #e8fbf6; display: none; box-shadow: 0 10px 30px rgba(0,0,0,.4);
  max-height: calc(100vh - 90px); overflow-y: auto; }
.pb-panel.open { display: block; }
.pb-panel label { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; gap: 16px; cursor: pointer; }
.pb-panel input { appearance: none; width: 46px; height: 26px; border-radius: 13px; background: #2a4a55; position: relative;
  transition: background .15s; cursor: pointer; margin: 0; flex: none; }
.pb-panel input::after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%;
  background: #e8fbf6; transition: transform .15s; }
.pb-panel input:checked { background: #5fd3c6; }
.pb-panel input:checked::after { transform: translateX(20px); }
.pb-panel h3 { margin: 10px 0 8px; font-size: 13px; letter-spacing: .08em; color: #8fc7bd; text-transform: uppercase; }
.pb-looks { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
.pb-look { border: 2px solid transparent; border-radius: 10px; padding: 3px; background: none; cursor: pointer;
  position: relative; display: flex; flex-direction: column; align-items: center; color: #cfe3df; font: 600 9px ui-rounded, system-ui, sans-serif; }
.pb-look img { width: 100%; aspect-ratio: 1; border-radius: 6px; }
.pb-look.on { border-color: #5fd3c6; background: rgba(95,211,198,.12); }
.pb-look.locked { cursor: default; }
.pb-look.locked img { filter: grayscale(.85) brightness(.55); }
.pb-hint { margin-top: 8px; min-height: 18px; font-size: 13px; color: #ffd66b; }
.pb-look.locked::after { content: "🔒"; position: absolute; top: 30%; left: 50%; transform: translate(-50%, -50%); font-size: 14px; }
.pb-port { display: block; padding: 8px 0 10px; color: #5fd3c6; font-size: 14px; }
`;

const ROWS: [keyof Settings, string][] = [
  ["sound", "Sound"],
  ["haptics", "Haptics"],
  ["reducedMotion", "Reduced motion"],
];

export interface LookChoice {
  id: string;
  name: string;
  swatch: string;
  locked: boolean;
  /** How to unlock it (locked looks). */
  how?: string;
}

/** Inside a Jetsam hub the game has a path of its own, and this is the way back out. */
const PORT_LINK = location.pathname.startsWith("/play/")
  ? `<a class="pb-port" href="/">← Back to the port</a>`
  : "";

export function mountSettings(opts: {
  onChange: (k: keyof Settings) => void;
  looks: () => LookChoice[];
  onLook: (id: string) => void;
  /** The account section (log in, backup status, log out), shown first. */
  account?: () => string;
  onAccount?: (action: "login" | "login-webid" | "logout" | "results", value?: string) => void;
}): { refresh: () => void } {
  const style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);
  const gear = document.createElement("button");
  gear.className = "pb-gear";
  gear.setAttribute("aria-label", "Settings");
  gear.textContent = "⚙";
  const panel = document.createElement("div");
  panel.className = "pb-panel";
  let hint = "Tap a locked look to see how to earn it.";
  const render = () => {
    panel.innerHTML =
      PORT_LINK +
      (opts.account?.() ?? "") +
      ROWS.map(
        ([k, label]) =>
          `<label>${label}<input type="checkbox" data-k="${k}" ${settings[k] ? "checked" : ""}></label>`,
      ).join("") +
      `<h3>Starting look</h3><div class="pb-looks">` +
      opts
        .looks()
        .map(
          (l) =>
            `<button class="pb-look${l.locked ? " locked" : ""}${settings.startLook === l.id ? " on" : ""}" data-look="${l.id}"
              title="${l.name}${l.locked ? `: ${l.how ?? "locked"}` : ""}"><img src="${l.swatch}" alt="">${l.name}</button>`,
        )
        .join("") +
      `</div><div class="pb-hint">${hint}</div>`;
  };
  gear.addEventListener("click", () => {
    if (!panel.classList.contains("open")) {
      hint = "Tap a locked look to see how to earn it.";
      render();
    }
    panel.classList.toggle("open");
  });
  panel.addEventListener("change", (e) => {
    const el = e.target as HTMLInputElement;
    const k = el.dataset.k as "sound" | "haptics" | "reducedMotion";
    setSetting(k, el.checked);
    opts.onChange(k);
  });
  panel.addEventListener("click", (e) => {
    const el = e.target as HTMLElement;
    const login = el.closest<HTMLElement>("[data-login]");
    if (login) return opts.onAccount?.("login", login.dataset.login);
    if (el.closest("[data-login-webid]"))
      return opts.onAccount?.(
        "login-webid",
        panel.querySelector<HTMLInputElement>("#pb-webid")?.value.trim(),
      );
    if (el.closest("[data-logout]")) return opts.onAccount?.("logout");
    if (el.closest("[data-results]")) {
      panel.classList.remove("open");
      return opts.onAccount?.("results");
    }
    const b = el.closest<HTMLButtonElement>(".pb-look");
    if (!b) return;
    const look = opts.looks().find((l) => l.id === b.dataset.look);
    if (b.classList.contains("locked")) hint = `🔒 ${look?.name}: ${look?.how ?? "locked"}`;
    else {
      hint = "";
      opts.onLook(b.dataset.look!);
    }
    render();
  });
  // Close when tapping elsewhere.
  document.addEventListener("pointerdown", (e) => {
    if (!panel.contains(e.target as Node) && e.target !== gear) panel.classList.remove("open");
  });
  document.body.append(gear, panel);
  return { refresh: () => panel.classList.contains("open") && render() };
}
