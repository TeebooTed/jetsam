// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * The mode button (top left) and its menu: Classic, Daily Dash, Weekly Gauntlet
 * (docs/game-plan.md › Modes and the leaderboard).
 */

export type Mode = "classic" | "daily" | "weekly";

export const MODE_NAMES: Record<Mode, string> = {
  classic: "Classic",
  daily: "Daily Dash",
  weekly: "Weekly Gauntlet",
};
const MODE_INFO: Record<Mode, string> = {
  classic: "Random pieces every run. Relaxed, endless play.",
  daily: "Today's pieces, the same for everyone. Ranked.",
  weekly: "This week's pieces, as many tries as you like. Ranked.",
};

const CSS = `
.pb-mode { position: fixed; top: max(10px, env(safe-area-inset-top)); left: 12px; height: 40px; padding: 0 12px;
  border-radius: 12px; border: 0; background: rgba(255,255,255,.08); color: #e8fbf6; z-index: 10; cursor: pointer;
  font: 800 14px ui-rounded, system-ui, sans-serif; display: flex; align-items: center; gap: 6px; }
.pb-mode .dot { width: 8px; height: 8px; border-radius: 50%; background: #8fc7bd; }
.pb-mode.ranked .dot { background: #ffd66b; box-shadow: 0 0 8px #ffd66b; }
.pb-modes { position: fixed; top: calc(max(10px, env(safe-area-inset-top)) + 48px); left: 12px; z-index: 10;
  width: min(300px, calc(100vw - 24px)); background: #13303b; border: 2px solid #5fd3c6; border-radius: 16px;
  padding: 6px; display: none; box-shadow: 0 10px 30px rgba(0,0,0,.4); font: 600 14px ui-rounded, system-ui, sans-serif; }
.pb-modes.open { display: block; }
.pb-modes button { display: block; width: 100%; text-align: left; background: none; border: 0; border-radius: 12px;
  padding: 10px 12px; color: #e8fbf6; cursor: pointer; font: inherit; }
.pb-modes button:hover, .pb-modes button.on { background: rgba(95,211,198,.14); }
.pb-modes b { font-size: 16px; display: block; }
.pb-modes span { color: #a9cbc4; font-size: 13px; }
.pb-modes .note { color: #ffd66b; font-size: 12px; padding: 4px 12px 8px; }
`;

export function mountModes(opts: {
  current: () => Mode;
  inRun: () => boolean;
  pick: (m: Mode) => void;
}): {
  refresh: () => void;
} {
  const style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);
  const btn = document.createElement("button");
  btn.className = "pb-mode";
  btn.setAttribute("aria-label", "Game mode");
  const menu = document.createElement("div");
  menu.className = "pb-modes";
  const refresh = () => {
    const m = opts.current();
    btn.innerHTML = `<i class="dot"></i>${MODE_NAMES[m]} ▾`;
    btn.classList.toggle("ranked", m !== "classic");
  };
  const render = () => {
    const m = opts.current();
    menu.innerHTML =
      (opts.inRun()
        ? `<div class="note">Picking a mode starts a new run (this one ends unranked).</div>`
        : "") +
      (Object.keys(MODE_NAMES) as Mode[])
        .map(
          (k) =>
            `<button data-mode="${k}" class="${k === m ? "on" : ""}"><b>${MODE_NAMES[k]}</b><span>${MODE_INFO[k]}</span></button>`,
        )
        .join("");
  };
  btn.addEventListener("click", () => {
    render();
    menu.classList.toggle("open");
  });
  menu.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-mode]");
    if (!b) return;
    menu.classList.remove("open");
    opts.pick(b.dataset.mode as Mode);
  });
  document.addEventListener("pointerdown", (e) => {
    if (!menu.contains(e.target as Node) && !btn.contains(e.target as Node))
      menu.classList.remove("open");
  });
  document.body.append(btn, menu);
  refresh();
  return { refresh };
}
