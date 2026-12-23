// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { CAP_ICON } from "./capicon";
import {
  OUTFITS,
  POWER_UP_S,
  STRIKE_STYLES,
  UPGRADE_MAX,
  UPGRADE_STEP,
  buy,
  equip,
  priceOf,
  type SavePayload,
  type ShopItem,
} from "@alleyrunner/shared";
import { OUTFIT_COLORS, RUNNERS } from "./runner";

/**
 * The shop (docs/game-plan.md › Rewards): bottle caps carried over between runs buy outfits, strike
 * styles (look and sound only, never the strikes needed) and longer power-ups. Buying and
 * wearing go through the shared save rules.
 */

const CSS = `
.shop { position: fixed; inset: 0; z-index: 8; background: #080a14; color: #eef; overflow-y: auto;
  font: 600 15px ui-rounded, system-ui, sans-serif; padding: max(14px, env(safe-area-inset-top)) 14px 24px; }
.shop .w { max-width: 520px; margin: 0 auto; }
.shop .top { display: flex; justify-content: space-between; align-items: center; }
.shop h2 { margin: 0; font-size: 26px; color: #ffd23d; }
.shop .caps { font-size: 20px; }
.shop .x { border: 0; background: rgba(255,255,255,.1); color: #fff; width: 42px; height: 42px; border-radius: 12px; font-size: 18px; cursor: pointer; }
.shop .tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 12px 0; }
.shop .tabs button { border: 0; border-radius: 10px; padding: 10px 12px; min-height: 42px; font: 700 14px ui-rounded, system-ui, sans-serif;
  background: rgba(255,255,255,.08); color: #ccd; cursor: pointer; }
.shop .tabs button.on { background: #ffd23d; color: #2a1606; }
.shop .item { display: grid; grid-template-columns: 44px minmax(0,1fr) auto; gap: 10px; align-items: center;
  background: rgba(255,255,255,.06); border-radius: 12px; padding: 10px; margin-bottom: 8px; }
.shop .sw { width: 44px; height: 44px; border-radius: 10px; display: flex; overflow: hidden; }
.shop .sw i { flex: 1; }
.shop .ico { width: 44px; height: 44px; border-radius: 10px; background: rgba(255,255,255,.08); display: flex; align-items: center; justify-content: center; font-size: 24px; }
.shop small { display: block; color: #9aa3c2; font-weight: 500; }
.shop .act { border: 0; border-radius: 10px; padding: 10px 14px; min-height: 42px; font: 800 14px ui-rounded, system-ui, sans-serif; cursor: pointer;
  background: #ffd23d; color: #2a1606; white-space: nowrap; }
.shop .act.alt { background: rgba(255,255,255,.12); color: #eef; }
.shop .act:disabled { opacity: .45; cursor: default; }
.shop .pips { letter-spacing: 3px; color: #ffd23d; }
.shop .msg { min-height: 20px; color: #ff9a8a; margin: 4px 0 8px; }
`;
const hex = (n: number | undefined, d: string) =>
  n === undefined ? d : `#${n.toString(16).padStart(6, "0")}`;
const ICON: Record<string, string> = {
  fists: "👊",
  newspaper: "📰",
  "foam-bat": "🏏",
  "rubber-chicken": "🐔",
  spring: "👟",
  skate: "🛹",
  magnet: "🧲",
  whistle: "📯",
};
const UPGRADE_NAMES: Record<string, string> = {
  spring: "Spring sneakers",
  skate: "Skateboard",
  magnet: "Cap magnet",
  whistle: "Whistle",
};

let styled = false;

/** How buying and wearing happen: on this device for guests, through the game server when logged in. */
export interface ShopOps {
  buy(
    s: SavePayload,
    item: ShopItem,
  ): Promise<{ ok: true; save: SavePayload } | { ok: false; error: string }>;
  equip(s: SavePayload, what: "outfit" | "style" | "runner", id: string): Promise<SavePayload>;
}

/** Guests: the shared save rules, right here. */
export const LOCAL_SHOP: ShopOps = {
  buy: async (s, item) => buy(s, item),
  equip: async (s, what, id) => equip(s, what, id),
};

/** Open the shop. `onChange` gets each new save (to store it and rebuild the runner). */
export function openShop(
  save: SavePayload,
  onChange: (s: SavePayload) => void,
  ops: ShopOps = LOCAL_SHOP,
): void {
  if (!styled) {
    const st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    styled = true;
  }
  let s = save;
  let tab: "outfits" | "styles" | "upgrades" | "runner" = "outfits";
  let msg = "";
  const el = document.createElement("div");
  el.className = "shop";
  for (const ev of ["touchstart", "touchend", "mousedown"])
    el.addEventListener(ev, (e) => e.stopPropagation());
  document.body.appendChild(el);

  const row = (icon: string, name: string, sub: string, action: string) =>
    `<div class="item">${icon}<div>${name}<small>${sub}</small></div>${action}</div>`;
  const buyBtn = (item: ShopItem, label = "Buy") => {
    const price = priceOf(s, item);
    return price === null
      ? ""
      : `<button class="act" data-buy='${JSON.stringify(item)}' ${s.caps < price ? "disabled" : ""}>${label} · ${price} ${CAP_ICON}</button>`;
  };

  const render = () => {
    let body = "";
    if (tab === "outfits")
      body = OUTFITS.map((o) => {
        const c = OUTFIT_COLORS[o.id] ?? {};
        const sw = `<div class="sw"><i style="background:${hex(c.top, "#f1efe8")}"></i><i style="background:${hex(c.pants, "#1f2f5c")}"></i><i style="background:${hex(c.shoe, "#f3f3ef")}"></i></div>`;
        const owned = s.owned.outfits.includes(o.id);
        const act = !owned
          ? buyBtn({ kind: "outfit", id: o.id })
          : s.equipped.outfit === o.id
            ? `<button class="act alt" disabled>Wearing</button>`
            : `<button class="act alt" data-equip="outfit:${o.id}">Wear</button>`;
        return row(sw, o.name, owned ? "Owned" : "Colours for your runner", act);
      }).join("");
    if (tab === "styles")
      body = STRIKE_STYLES.map((o) => {
        const owned = s.owned.styles.includes(o.id);
        const act = !owned
          ? buyBtn({ kind: "style", id: o.id })
          : s.equipped.style === o.id
            ? `<button class="act alt" disabled>Using</button>`
            : `<button class="act alt" data-equip="style:${o.id}">Use</button>`;
        return row(
          `<div class="ico">${ICON[o.id]}</div>`,
          o.name,
          "Look and sound only: same strikes",
          act,
        );
      }).join("");
    if (tab === "upgrades")
      body = (["spring", "skate", "magnet", "whistle"] as const)
        .map((k) => {
          const lvl = s.upgrades[k];
          const secs = (POWER_UP_S[k] * (1 + UPGRADE_STEP * lvl)).toFixed(1).replace(/\.0$/, "");
          const pips = "●".repeat(lvl) + "○".repeat(UPGRADE_MAX - lvl);
          return row(
            `<div class="ico">${ICON[k]}</div>`,
            `${UPGRADE_NAMES[k]} <span class="pips">${pips}</span>`,
            `Lasts ${secs} s${lvl < UPGRADE_MAX ? ` → ${(POWER_UP_S[k] * (1 + UPGRADE_STEP * (lvl + 1))).toFixed(1).replace(/\.0$/, "")} s` : " (max)"}`,
            buyBtn({ kind: "upgrade", id: k }, "Upgrade"),
          );
        })
        .join("");
    if (tab === "runner")
      body = RUNNERS.map((r) =>
        row(
          `<div class="ico">🏃</div>`,
          r.name,
          "Both runners wear your outfit",
          s.equipped.runner === r.id
            ? `<button class="act alt" disabled>Running</button>`
            : `<button class="act alt" data-equip="runner:${r.id}">Pick</button>`,
        ),
      ).join("");
    el.innerHTML = `<div class="w"><div class="top"><h2>Shop</h2><span class="caps">${CAP_ICON} ${s.caps.toLocaleString("en-US")}</span><button class="x" aria-label="Close">✕</button></div>
      <div class="tabs">${(
        [
          ["outfits", "Outfits"],
          ["styles", "Strike styles"],
          ["upgrades", "Power-ups"],
          ["runner", "Runner"],
        ] as const
      )
        .map(([k, l]) => `<button data-tab="${k}" class="${tab === k ? "on" : ""}">${l}</button>`)
        .join("")}</div><div class="msg">${msg}</div>${body}</div>`;
  };

  let busy = false;
  el.addEventListener("click", async (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("button");
    if (!b || busy) return;
    msg = "";
    if (b.classList.contains("x")) return el.remove();
    if (b.dataset.tab) tab = b.dataset.tab as typeof tab;
    busy = true;
    try {
      if (b.dataset.buy) {
        (b as HTMLButtonElement).disabled = true;
        const r = await ops.buy(s, JSON.parse(b.dataset.buy) as ShopItem);
        if (r.ok) {
          s = r.save;
          onChange(s);
        } else
          msg =
            r.error === "too_few_caps"
              ? "Not enough caps yet: run, fight and climb for more."
              : r.error === "offline"
                ? "Can't reach the game server to save that. Try again."
                : "Can't buy that.";
      }
      if (b.dataset.equip) {
        const [what, id] = b.dataset.equip.split(":") as ["outfit" | "style" | "runner", string];
        s = await ops.equip(s, what, id);
        onChange(s);
      }
    } finally {
      busy = false;
    }
    render();
  });
  render();
}
