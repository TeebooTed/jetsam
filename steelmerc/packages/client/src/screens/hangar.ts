// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  CALLSIGN_MAX,
  EMBLEMS,
  MAX_SCHEMES_PER_MECH,
  MECH_LADDER,
  MECH_PRICE,
  PATTERNS,
  PLATING_ARMOR_PER_TON,
  PLATING_PRICE_PER_TON,
  PRESET_PALETTES,
  WEAPONS,
  WEAPON_PRICE,
  WEAPON_WEIGHT,
  checkCallsign,
  configWeight,
  getMechDef,
  suitConfigOf,
  weightSpeedFactor,
  type HangarAction,
  type MechId,
  type PaintScheme,
  type SuitConfig,
  type WeaponId,
  dailyChallenges,
  dailyProgress,
  dayKey,
  pilotLevel,
} from "@steelmerc/shared";
import { api, type PlayerView } from "../api";
import { audio } from "../audio/audio";
import { partyPanel } from "../party";
import { settingsPanel } from "../settings";
import { DIFFICULTY_LABEL, MODES, MODE_LABEL, type Mode } from "../menu";
import { CPU_DIFFICULTIES, MAPS, MAP_IDS, type CpuDifficulty, type MapId } from "@steelmerc/shared";
import { emblemDataUrl } from "../render/suits/markings";
import { paintFromScheme, type HangarPreview } from "../render/preview";

export type LaunchMode = Mode;
export interface LaunchChoice {
  mode: LaunchMode;
  /** Three-minute offline match (the Play button). */
  short: boolean;
  training: boolean;
  map: MapId;
  difficulty: CpuDifficulty;
  mech: MechId;
  config: SuitConfig;
  scheme: PaintScheme;
}

type Tab = "suits" | "upgrade" | "paint" | "pilot";

const ZONE_SHORT: Record<string, string> = {
  head: "Head",
  center_torso: "C torso",
  left_torso: "L torso",
  right_torso: "R torso",
  left_arm: "L arm",
  right_arm: "R arm",
  left_leg: "L leg",
  right_leg: "R leg",
};
const BACKUP_KEY = "steelmerc.unsavedBackup";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** The hangar: owned suits and the shop, the upgrade bay and the paint bay. Every change is a signed checkpoint. */
export function showHangar(
  root: HTMLElement,
  initial: PlayerView,
  preview: HangarPreview,
): Promise<LaunchChoice> {
  return new Promise((resolve) => {
    let view = initial;
    let tab: Tab = "suits";
    let draft: PaintScheme | null = null;
    let draftIndex = 0;
    let busy = false;
    let toast = "";
    let mode: LaunchMode = "online-team";
    let mapId: MapId = "tide_flats";
    let difficulty: CpuDifficulty = "recruit";
    let retryTimer = 0;
    let retryDelay = 2000;

    const el = document.createElement("div");
    el.className = "hangar";
    root.appendChild(el);

    const save = () => view.save!;
    const active = () => save().hangar.activeMech;
    const owned = (m: MechId) => !!save().hangar.mechs[m];
    const activeScheme = () => {
      const om = save().hangar.mechs[active()]!;
      return om.schemes[om.activeScheme] ?? om.schemes[0]!;
    };

    /** Service record and friends (jetsam-platform.md › Friends: import only after approval). */
    function pilotTab(): string {
      const r = save().record;
      const lv = pilotLevel(r);
      const day = dayKey(new Date());
      const progress = dailyProgress(save(), day);
      const daily = dailyChallenges(day)
        .map(
          (c, i) =>
            `<div class="row"><div><b>${progress[i]! >= c.goal ? "✓ " : ""}${c.text}</b><span>${progress[i]} / ${c.goal} · ${c.reward} commendations</span></div></div>`,
        )
        .join("");
      const stats = `<div class="label">Level ${lv.level} · ${lv.rank} · ${lv.into} / ${lv.need} to the next</div>
        <div class="level-bar"><i style="width:${(lv.into / lv.need) * 100}%"></i></div>
        <div class="label">Today's challenges (online matches; new ones at midnight UTC)</div>${daily}
        <div class="label">Service record</div>
        <div class="row"><div><b>${r.matches}</b><span>matches</span></div><div><b>${r.wins}</b><span>wins</span></div><div><b>${r.kills}</b><span>kills</span></div><div><b>${r.deaths}</b><span>deaths</span></div></div>`;
      const f = view.friends;
      const friends =
        f === null
          ? `<div class="label">Friends</div>
            <p class="note">Import your Podsta friends as your in-game friends list? Steelmerc will read the friends listed in your pod's profile each time you log in. The list isn't stored on our servers, and you can stop at any time.</p>
            <button data-act="friends-approve" class="primary">Import my friends</button>`
          : `<div class="label">Friends (${f.length})</div>
            ${view.friendsError ? `<p class="error">Couldn't read your friends list from your pod.</p>` : ""}
            ${f.length ? f.map((x) => `<div class="row friend"><div><b>${esc(x.name ?? x.webId)}</b><span>${esc(x.webId)}</span></div></div>`).join("") : `<p class="note">No friends listed in your pod's profile yet.</p>`}
            <button data-act="friends-stop">Stop importing friends</button>`;
      return stats + friends;
    }

    async function setFriends(approve: boolean): Promise<void> {
      busy = true;
      toast = "";
      render();
      try {
        view = await api.friends(approve);
      } catch (e) {
        toast = `Server unreachable: ${(e as Error).message}`;
      } finally {
        busy = false;
        render();
      }
    }

    async function act(action: HangarAction): Promise<boolean> {
      if (busy) return false;
      busy = true;
      toast = "";
      render();
      try {
        const v = await api.hangar(action);
        view = v;
        if (v.error) toast = `Not done: ${v.error.replaceAll("_", " ")}`;
        afterSave();
        return !v.error;
      } catch (e) {
        toast = `Server unreachable: ${(e as Error).message}`;
        return false;
      } finally {
        busy = false;
        render();
      }
    }

    /** Pod unreachable → keep the signed save locally and retry with backoff (jetsam-platform.md › Saving). */
    function afterSave(): void {
      if (view.notice) toast = view.notice;
      if (view.status.kind === "pending" && view.signed) {
        localStorage.setItem(BACKUP_KEY, JSON.stringify(view.signed));
        clearTimeout(retryTimer);
        retryTimer = window.setTimeout(async () => {
          view = await api.retry().catch(() => view);
          retryDelay = Math.min(60_000, retryDelay * 2);
          afterSave();
          render();
        }, retryDelay);
      } else if (view.status.kind === "loaded") {
        localStorage.removeItem(BACKUP_KEY);
        retryDelay = 2000;
      }
    }

    function suitsTab(): string {
      return MECH_LADDER.map((id, i) => {
        const d = getMechDef(id);
        const own = owned(id);
        const prevOwned = i === 0 || owned(MECH_LADDER[i - 1]!);
        const price = MECH_PRICE[id];
        const action = own
          ? id === active()
            ? `<span class="tag on">Active</span>`
            : `<button data-act="select" data-mech="${id}">Use</button>`
          : prevOwned
            ? `<button data-act="buy-mech" data-mech="${id}" ${save().commendations < price ? "disabled" : ""}>Buy · ${price}</button>`
            : `<span class="tag">Needs ${getMechDef(MECH_LADDER[i - 1]!).name}</span>`;
        return `<div class="row ${own ? "" : "locked"}"><div><b>${d.name}</b><span>${d.weightClass} · ${d.tons} t · ${Math.round(d.topSpeed * 3.6)} km/h · ${d.armorTotal} armor · ${d.mounts.length} hardpoints${d.jumpJets ? " · jets" : ""}</span></div>${action}</div>`;
      }).join("");
    }

    function upgradeTab(): string {
      const id = active();
      const d = getMechDef(id);
      const om = save().hangar.mechs[id]!;
      const cfg = suitConfigOf(save(), id);
      const w = configWeight(cfg);
      const speed = Math.round(d.topSpeed * weightSpeedFactor(d, w) * 3.6);
      const armor = d.armorTotal + om.armorPlating * PLATING_ARMOR_PER_TON;
      const armory = save().armory;
      const hardpoints = d.mounts
        .map((m, i) => {
          const cur = om.loadout[i] ?? null;
          const options = [cur, ...Object.keys(armory)].filter(
            (x, j, a) => x !== null && a.indexOf(x) === j,
          ) as WeaponId[];
          const opts = [
            `<option value="">— empty —</option>`,
            ...options.map(
              (wid) =>
                `<option value="${wid}" ${wid === cur ? "selected" : ""}>${WEAPONS[wid].name} (${WEAPON_WEIGHT[wid]} t)${wid === cur ? "" : ` · armory ×${armory[wid]}`}</option>`,
            ),
          ].join("");
          return `<div class="row"><div><b>${ZONE_SHORT[m.zone]}</b><span>hardpoint ${i + 1}</span></div><select data-act="fit" data-hp="${i}">${opts}</select></div>`;
        })
        .join("");
      const shop = (Object.keys(WEAPONS) as WeaponId[])
        .map(
          (wid) =>
            `<div class="row"><div><b>${WEAPONS[wid].name}</b><span>${WEAPON_WEIGHT[wid]} t · in armory ${armory[wid] ?? 0}</span></div><button data-act="buy-weapon" data-weapon="${wid}" ${save().commendations < WEAPON_PRICE[wid] ? "disabled" : ""}>Buy · ${WEAPON_PRICE[wid]}</button></div>`,
        )
        .join("");
      return `
        <div class="weight"><div class="bar"><div class="fill" style="width:${(w / d.maxTonnage) * 100}%"></div><div class="mark" style="left:${(d.tons / d.maxTonnage) * 100}%"></div></div>
          <span>${w} / ${d.maxTonnage} t · top speed ${speed} km/h · armor ${armor}</span></div>
        <div class="row"><div><b>Armor plating</b><span>${om.armorPlating} t · +${PLATING_ARMOR_PER_TON} armor per ton · ${PLATING_PRICE_PER_TON} per ton</span></div>
          <div><button data-act="strip" ${om.armorPlating ? "" : "disabled"}>− 1 t</button> <button data-act="plate" ${w + 1 > d.maxTonnage || save().commendations < PLATING_PRICE_PER_TON ? "disabled" : ""}>+ 1 t</button></div></div>
        <h3>Hardpoints</h3>${hardpoints}
        <h3>Buy weapons for the armory</h3>${shop}
        <p class="label">Stripped plating isn't refunded. Weapons you remove go back to the armory.</p>`;
    }

    function paintTab(): string {
      const om = save().hangar.mechs[active()]!;
      if (!draft) {
        draftIndex = om.activeScheme;
        draft = structuredClone(om.schemes[draftIndex]!);
      }
      const d = draft;
      const slots = om.schemes
        .map(
          (s, i) =>
            `<button data-act="slot" data-i="${i}" class="${i === draftIndex ? "on" : ""}">${esc(s.name)}</button>`,
        )
        .join("");
      const newSlot =
        om.schemes.length < MAX_SCHEMES_PER_MECH
          ? `<button data-act="slot-new" class="${draftIndex === om.schemes.length ? "on" : ""}">+ New</button>`
          : "";
      const presets = PRESET_PALETTES.map(
        (p, i) =>
          `<button data-act="preset" data-i="${i}" title="${p.name}" class="swatch3"><i style="background:${p.primary}"></i><i style="background:${p.secondary}"></i><i style="background:${p.accent}"></i></button>`,
      ).join("");
      const patterns = PATTERNS.map(
        (p) =>
          `<button data-act="pattern" data-p="${p}" class="${d.pattern === p ? "on" : ""}">${p}</button>`,
      ).join("");
      const emblems = save()
        .unlocks.emblems.filter((e) => (EMBLEMS as readonly string[]).includes(e))
        .map(
          (e) =>
            `<button data-act="emblem" data-e="${e}" class="emb ${d.emblem === e ? "on" : ""}" title="${e}"><img src="${emblemDataUrl(e)}" alt="${e}"></button>`,
        )
        .join("");
      const csErr = checkCallsign(d.callsign);
      return `
        <div class="slots">${slots}${newSlot}</div>
        <label>Scheme name <input data-field="name" maxlength="24" value="${esc(d.name)}"></label>
        <div class="colors">
          <label>Primary <input type="color" data-field="primary" value="${d.primary}"></label>
          <label>Secondary <input type="color" data-field="secondary" value="${d.secondary}"></label>
          <label>Accent <input type="color" data-field="accent" value="${d.accent}"></label>
        </div>
        <div class="presets">${presets}</div>
        <h3>Pattern</h3><div class="patterns">${patterns}</div>
        <label>Callsign <input data-field="callsign" maxlength="${CALLSIGN_MAX}" value="${esc(d.callsign)}"></label>
        ${csErr ? `<p class="error">Callsign: ${csErr.replace("_", " ")}</p>` : ""}
        <h3>Emblem</h3><div class="emblems">${emblems}</div>
        <div class="actions"><button data-act="save-scheme" class="primary" ${csErr ? "disabled" : ""}>Save scheme</button>
        ${draftIndex < om.schemes.length && om.schemes.length > 1 ? `<button data-act="delete-scheme">Delete</button>` : ""}</div>`;
    }

    function render(): void {
      if (!view.save) return;
      const status =
        view.status.kind === "pending"
          ? `<div class="banner warn">Not backed up yet: your pod is unreachable. Retrying…</div>`
          : view.status.kind === "revoked"
            ? `<div class="banner danger">Steelmerc's access to your pod was revoked. <a href="/api/save/download">Download your signed save</a>, then log in again.</div>`
            : "";
      el.innerHTML = `
        <div class="panel hangar-panel">
          <div class="top"><h1>HANGAR</h1><span class="comm">${save().commendations} commendations</span></div>
          <div class="who label">${esc(view.webId)} · <a href="#" data-act="logout">log out</a>${view.dev ? ` · <a href="#" data-act="grant">dev: +500</a>` : ""}</div>
          ${status}${toast ? `<div class="banner">${esc(toast)}</div>` : ""}
          <div class="tabs">${(["suits", "upgrade", "paint", "pilot"] as Tab[]).map((t) => `<button data-tab="${t}" class="${tab === t ? "on" : ""}">${{ suits: "Suits", upgrade: "Upgrade bay", paint: "Paint bay", pilot: "Pilot" }[t]}</button>`).join("")}</div>
          <div class="body ${busy ? "busy" : ""}">${tab === "suits" ? suitsTab() : tab === "upgrade" ? upgradeTab() : tab === "paint" ? paintTab() : pilotTab()}</div>
          <div class="launch modes">${MODES.map((m) => `<button data-mode="${m}" class="${mode === m ? "on" : ""}" title="${MODE_LABEL[m][1]}">${MODE_LABEL[m][0].replace("Online: ", "").replace("Offline: ", "Offline ")}</button>`).join("")}</div>
          <div class="launch">${MAP_IDS.map((m) => `<button data-map="${m}" class="${mapId === m ? "on" : ""}">${MAPS[m]!.name}</button>`).join("")}</div>
          ${
            mode === "ffa"
              ? `<div class="launch">${CPU_DIFFICULTIES.map((d) => `<button data-cpu="${d}" class="${difficulty === d ? "on" : ""}">CPU ${DIFFICULTY_LABEL[d]}</button>`).join("")}</div>`
              : ""
          }
          <div class="launch">
            <button data-act="train">Training</button>
            <button data-act="play">Quick 3-minute match</button>
            <button data-act="launch" class="primary">Launch in ${getMechDef(active()).name}</button>
          </div>
        </div>`;
      if (mode.startsWith("online"))
        el.querySelector("[data-act=launch]")!.parentElement!.before(partyPanel());
      if (tab === "pilot")
        el.querySelector(".body")!.appendChild(settingsPanel(() => audio.applySettings()));
      preview.show(
        active(),
        paintFromScheme(active(), tab === "paint" && draft ? draft : activeScheme()),
      );
    }

    el.addEventListener("click", async (e) => {
      const t = e.target as HTMLElement;
      const b = t.closest("button,a") as HTMLElement | null;
      if (!b || busy) return;
      if (b.tagName === "A" && b.dataset.act) e.preventDefault();
      const id = active();
      if (b.dataset.tab) {
        tab = b.dataset.tab as Tab;
        draft = null;
        return render();
      }
      if (b.dataset.mode) {
        mode = b.dataset.mode as LaunchMode;
        return render();
      }
      if (b.dataset.map) {
        mapId = b.dataset.map as MapId;
        return render();
      }
      if (b.dataset.cpu) {
        difficulty = b.dataset.cpu as CpuDifficulty;
        return render();
      }
      switch (b.dataset.act) {
        case "logout":
          await api.logout();
          location.href = import.meta.env.BASE_URL;
          return;
        case "friends-approve":
          await setFriends(true);
          return;
        case "friends-stop":
          await setFriends(false);
          return;
        case "grant":
          await act({ type: "dev_grant", amount: 500 });
          return;
        case "select":
          draft = null;
          await act({ type: "select_mech", mech: b.dataset.mech as MechId });
          return;
        case "buy-mech":
          if (await act({ type: "buy_mech", mech: b.dataset.mech as MechId }))
            await act({ type: "select_mech", mech: b.dataset.mech as MechId });
          return;
        case "plate":
          await act({ type: "buy_plating", mech: id, tons: 1 });
          return;
        case "strip":
          await act({ type: "strip_plating", mech: id, tons: 1 });
          return;
        case "buy-weapon":
          await act({ type: "buy_weapon", weapon: b.dataset.weapon as WeaponId });
          return;
        case "slot": {
          const om = save().hangar.mechs[id]!;
          draftIndex = Number(b.dataset.i);
          draft = structuredClone(om.schemes[draftIndex]!);
          return render();
        }
        case "slot-new":
          draftIndex = save().hangar.mechs[id]!.schemes.length;
          draft = { ...structuredClone(activeScheme()), name: `Scheme ${draftIndex + 1}` };
          return render();
        case "preset": {
          const p = PRESET_PALETTES[Number(b.dataset.i)]!;
          Object.assign(draft!, { primary: p.primary, secondary: p.secondary, accent: p.accent });
          return render();
        }
        case "pattern":
          draft!.pattern = b.dataset.p as PaintScheme["pattern"];
          return render();
        case "emblem":
          draft!.emblem = b.dataset.e as PaintScheme["emblem"];
          return render();
        case "save-scheme":
          if (await act({ type: "save_scheme", mech: id, index: draftIndex, scheme: draft! })) {
            draft = null;
            render();
          }
          return;
        case "delete-scheme":
          if (await act({ type: "delete_scheme", mech: id, index: draftIndex })) {
            draft = null;
            render();
          }
          return;
        case "train":
        case "play":
        case "launch": {
          el.remove();
          clearTimeout(retryTimer);
          resolve({
            mode: b.dataset.act === "play" ? "ffa" : b.dataset.act === "train" ? "range" : mode,
            training: b.dataset.act === "train",
            short: b.dataset.act === "play",
            map: mapId,
            difficulty,
            mech: id,
            config: suitConfigOf(save(), id),
            scheme: activeScheme(),
          });
          return;
        }
      }
    });
    el.addEventListener("change", async (e) => {
      const t = e.target as HTMLSelectElement;
      if (t.dataset.act === "fit") {
        const weapon = (t.value || null) as WeaponId | null;
        await act({ type: "fit_weapon", mech: active(), hardpoint: Number(t.dataset.hp), weapon });
      }
    });
    el.addEventListener("input", (e) => {
      const t = e.target as HTMLInputElement;
      const f = t.dataset.field as keyof PaintScheme | undefined;
      if (!f || !draft) return;
      (draft as unknown as Record<string, string>)[f] =
        f === "callsign" ? t.value.toUpperCase() : t.value;
      // Re-render only the preview and validation, keeping focus in the field.
      preview.show(active(), paintFromScheme(active(), draft));
      if (f === "callsign") {
        const err = checkCallsign(draft.callsign);
        (el.querySelector("[data-act=save-scheme]") as HTMLButtonElement).disabled = !!err;
      }
    });

    afterSave();
    render();
  });
}
