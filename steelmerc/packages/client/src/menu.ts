// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  CPU_DIFFICULTIES,
  MAPS,
  MAP_IDS,
  MECH_LADDER,
  getMechDef,
  type CpuDifficulty,
  type MapId,
  type MechId,
} from "@steelmerc/shared";
import { audio } from "./audio/audio";
import { partyPanel } from "./party";
import { settings, settingsPanel } from "./settings";

export type Mode = "range" | "ffa" | "survival" | "online-ffa" | "online-team" | "online-survival";
export const MODES: readonly Mode[] = [
  "online-team",
  "online-ffa",
  "online-survival",
  "ffa",
  "survival",
  "range",
];
export interface SessionChoice {
  mode: Mode;
  suit: MechId;
  map: MapId;
  /** CPU skill for offline play (online CPUs fill at Veteran). */
  difficulty: CpuDifficulty;
  /** A three-minute free-for-all against fewer CPUs (offline). */
  short?: boolean;
  /** Guided training on the target range. */
  training?: boolean;
}

export const MODE_LABEL: Record<Mode, [string, string]> = {
  "online-team": ["Online: team battle", "Two teams of six; CPUs fill empty seats"],
  "online-ffa": ["Online: free-for-all", "Up to 12 players; CPUs fill empty seats"],
  "online-survival": ["Online: survival", "Players together against waves of CPUs"],
  ffa: ["Offline: free-for-all", "10 minutes vs 11 CPUs"],
  survival: ["Offline: survival", "You against growing waves of CPUs"],
  range: ["Offline: target range", "Five stationary target mechs"],
};
export const MAP_BLURB: Record<MapId, string> = {
  tide_flats: "Open sand and shallow water · long range, heat management",
  wreck_yard: "Stranded ships and cargo stacks · close-range ambushes",
  basalt_ridge: "Cliffs, a tunnel and high ground · jump jets and sightlines",
};
export const DIFFICULTY_LABEL: Record<CpuDifficulty, string> = {
  recruit: "Recruit",
  veteran: "Veteran",
  ace: "Ace",
};

/** Dev/test shortcut: ?mode=…&suit=…[&map=…][&cpu=…] skips the menu. */
export function choiceFromUrl(): SessionChoice | null {
  const params = new URLSearchParams(location.search);
  const pm = params.get("mode") as Mode | null;
  const ps = params.get("suit");
  if (!pm || !MODES.includes(pm) || !ps || !(MECH_LADDER as readonly string[]).includes(ps))
    return null;
  const pmap = params.get("map");
  const pcpu = params.get("cpu");
  return {
    mode: pm,
    suit: ps as MechId,
    map: pmap && (MAP_IDS as readonly string[]).includes(pmap) ? (pmap as MapId) : "tide_flats",
    training: pm === "range" && params.has("training"),
    short: pm === "ffa" && params.has("short"),
    difficulty:
      pcpu && (CPU_DIFFICULTIES as readonly string[]).includes(pcpu)
        ? (pcpu as CpuDifficulty)
        : "recruit",
  };
}

/**
 * Guest menu: mode, map, CPU skill and suit. Logged-in players use the hangar instead, where new
 * players start in a Gull and earn the rest (game-design.md › Progression). Without a server
 * (`online` false) only the offline modes are listed.
 */
export function showMenu(root: HTMLElement, online = true): Promise<SessionChoice> {
  const fromUrl = choiceFromUrl();
  if (fromUrl) return Promise.resolve(fromUrl);
  return new Promise((resolve) => {
    const c: SessionChoice = {
      mode: "ffa",
      suit: "gull",
      map: "tide_flats",
      difficulty: "recruit",
    };
    const modes = MODES.filter((m) => online || !m.startsWith("online"));
    const home =
      import.meta.env.BASE_URL === "/" ? "" : `<a class="port" href="/">← Back to the port</a>`;
    const el = document.createElement("div");
    el.className = "overlay menu";
    const render = () => {
      const isOnline = c.mode.startsWith("online");
      el.innerHTML = `<div class="card wide">
        ${home}
        <h1>STEELMERC</h1>
        <button class="play" data-play><b>PLAY</b><span>3-minute match · ${getMechDef(c.suit).name} vs 5 CPUs · ${MAPS[c.map]!.name}</span></button>
        <button class="train" data-train><b>${settings.trained ? "Training again" : "New here? Start with training"}</b><span>Learn to walk, aim and fire · about 2 minutes</span></button>
        <div class="label">Mode</div>
        <div class="choices three">${modes.map((m) => `<button data-mode="${m}" class="${c.mode === m ? "on" : ""}"><b>${MODE_LABEL[m][0]}</b><span>${MODE_LABEL[m][1]}</span></button>`).join("")}</div>
        <div class="label">Map</div>
        <div class="choices three">${MAP_IDS.map((m) => `<button data-map="${m}" class="${c.map === m ? "on" : ""}"><b>${MAPS[m]!.name}</b><span>${MAP_BLURB[m]}</span></button>`).join("")}</div>
        ${
          isOnline || c.mode === "range" || c.mode === "survival"
            ? ""
            : `<div class="label">CPU skill</div><div class="choices three">${CPU_DIFFICULTIES.map((d) => `<button data-cpu="${d}" class="${c.difficulty === d ? "on" : ""}"><b>${DIFFICULTY_LABEL[d]}</b></button>`).join("")}</div>`
        }
        <div class="label">Suit</div>
        <div class="choices four">${MECH_LADDER.map((id) => {
          const d = getMechDef(id);
          const locked = isOnline && id !== "gull";
          return `<button data-suit="${id}" class="${c.suit === id ? "on" : ""}" ${locked ? "disabled" : ""}><b>${d.name}</b><span>${d.tons} t · ${Math.round(d.topSpeed * 3.6)} km/h</span></button>`;
        }).join("")}</div>
        <p class="label">${online ? "Guest play: offline, every suit is open; online, guests pilot a Gull. Nothing is saved. Log in with Solid to keep a hangar." : "Offline play: every suit is open and nothing is saved. Run your own port to play online and keep a hangar in your pod."}</p>
        <button class="go">Launch</button>
      </div>`;
      if (online) el.querySelector(".go")!.before(partyPanel());
      el.querySelector(".card")!.appendChild(settingsPanel(() => audio.applySettings()));
    };
    el.addEventListener("click", (e) => {
      const b = (e.target as HTMLElement).closest("button");
      if (!b || b.disabled || b.dataset.p) return;
      if ("train" in b.dataset) {
        el.remove();
        resolve({ ...c, mode: "range", training: true });
        return;
      }
      if ("play" in b.dataset) {
        el.remove();
        resolve({ ...c, mode: "ffa", short: true });
        return;
      }
      if (b.dataset.mode) c.mode = b.dataset.mode as Mode;
      if (b.dataset.map) c.map = b.dataset.map as MapId;
      if (b.dataset.cpu) c.difficulty = b.dataset.cpu as CpuDifficulty;
      if (b.dataset.suit) c.suit = b.dataset.suit as MechId;
      if (c.mode.startsWith("online")) c.suit = "gull";
      if (b.classList.contains("go")) {
        el.remove();
        resolve(c);
        return;
      }
      render();
    });
    root.appendChild(el);
    render();
  });
}
