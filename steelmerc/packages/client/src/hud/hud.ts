// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  HEAT_WARNING_FRACTION,
  JUMP_FUEL_SECONDS,
  THROTTLE_MIN,
  WEAPONS,
  ZONE_IDS,
  getMechDef,
  heatCapacity,
  isWeaponReady,
  standings,
  type MechState,
  type SimEvent,
  type WorldState,
  type ZoneId,
} from "@steelmerc/shared";
import type { Debrief } from "../game/source";

const AREA: Record<ZoneId, string> = {
  head: "hd",
  center_torso: "ct",
  left_torso: "lt",
  right_torso: "rt",
  left_arm: "la",
  right_arm: "ra",
  left_leg: "ll",
  right_leg: "rl",
};

const RADAR_RANGE = 300; // m (game-design.md › Cockpit HUD)
const RADAR_PX = 150;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  cls = "",
  html = "",
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

/** Writes a style/text only when it changes, to keep DOM work per frame small. */
class Cache {
  private v = new Map<string, string>();
  set(key: string, value: string, apply: (v: string) => void): void {
    if (this.v.get(key) === value) return;
    this.v.set(key, value);
    apply(value);
  }
}

class Diagram {
  readonly root: HTMLDivElement;
  private cells = new Map<ZoneId, { cell: HTMLDivElement; s: HTMLDivElement }>();
  private cache = new Cache();
  constructor(small = false) {
    this.root = el("div", small ? "diagram small" : "diagram");
    for (const z of ZONE_IDS) {
      const cell = el("div");
      cell.style.gridArea = AREA[z];
      cell.title = z.replace("_", " ");
      const s = el("div", "s");
      cell.appendChild(s);
      this.root.appendChild(cell);
      this.cells.set(z, { cell, s });
    }
  }
  update(m: MechState): void {
    for (const z of ZONE_IDS) {
      const zs = m.zones[z];
      const { cell, s } = this.cells.get(z)!;
      const dead = zs.structure <= 0;
      const a = zs.maxArmor > 0 ? zs.armor / zs.maxArmor : 0;
      const st = zs.maxStructure > 0 ? zs.structure / zs.maxStructure : 0;
      // Green → yellow → orange as armor goes; red once structure is exposed.
      const color =
        a > 0 ? `hsl(${Math.round(30 + 110 * a)}, 90%, ${55 - (1 - a) * 8}%)` : "hsl(8, 90%, 50%)";
      this.cache.set(z + "c", dead ? "dead" : "", (v) => (cell.className = v));
      this.cache.set(z + "b", color, (v) => (cell.style.background = v));
      this.cache.set(
        z + "s",
        `${Math.round((1 - st) * 100)}%`,
        (v) => (s.style.height = dead ? "0" : v),
      );
    }
  }
}

export interface HudExtras {
  fps: number;
  locked: boolean;
  scoreboard: boolean;
  thirdPerson: boolean;
  /** Screen position of the lock target, or null if off-screen. */
  lockScreen: { x: number; y: number } | null;
  /** Match-end rewards (online). */
  debrief?: Debrief | null;
}

const SAVE_TEXT: Record<Debrief["saved"], string> = {
  saving: "Saving to your pod…",
  saved: "Signed and saved to your pod",
  pending: "Not backed up yet: kept for retry",
  failed: "Couldn't save this result",
  guest: "Guest: log in with Solid to keep commendations",
};

function debriefHtml(d: Debrief): string {
  const r = d.result;
  const rows = [
    ["Finished the match", r.breakdown.finish],
    [`Kills × ${r.kills}`, r.breakdown.kills],
    ["Survived to the end", r.breakdown.survive],
    ["Win", r.breakdown.win],
  ]
    .filter(([, v]) => (v as number) > 0)
    .map(([k, v]) => `<tr><td>${k}</td><td class="num">+${v}</td></tr>`)
    .join("");
  const ach = d.achievements
    .map((a) => `<div class="ach">★ ${a.name.replace(/[<>&]/g, "")}</div>`)
    .join("");
  return `<div class="label">Commendations</div>
    <table class="rewards"><tbody>${rows}<tr class="total"><td>Total</td><td class="num">+${r.commendations}</td></tr></tbody></table>
    ${d.challenges.map((c) => `<div class="ach">✓ ${c.text} +${c.reward}</div>`).join("")}
    ${ach ? `<div class="label">New achievement${d.achievements.length > 1 ? "s" : ""}</div>${ach}` : ""}
    <div class="saved ${d.saved}">${SAVE_TEXT[d.saved]}</div>`;
}

export class Hud {
  private cache = new Cache();
  private selfDiagram = new Diagram();
  private targetDiagram = new Diagram(true);
  private heatFill: HTMLDivElement;
  private heatText: HTMLSpanElement;
  private banner: HTMLDivElement;
  private throttleFill: HTMLDivElement;
  private speedMark: HTMLDivElement;
  private speedText: HTMLDivElement;
  private weaponRows: {
    tr: HTMLTableRowElement;
    fill: HTMLDivElement;
    cd: HTMLDivElement;
    ammo: HTMLTableCellElement;
  }[] = [];
  private groupTags: HTMLSpanElement[] = [];
  private jumpFill: HTMLDivElement;
  private jumpPanel: HTMLDivElement;
  private target: HTMLDivElement;
  private targetName: HTMLDivElement;
  private targetDist: HTMLDivElement;
  private targetLock: HTMLDivElement;
  private lockbox: HTMLDivElement;
  private twistLegs: HTMLDivElement;
  private radar: CanvasRenderingContext2D;
  private fps: HTMLDivElement;
  private intro: HTMLDivElement;
  private board: HTMLDivElement;
  private boardBody: HTMLTableSectionElement;
  private clock: HTMLDivElement;
  private kd: HTMLDivElement;
  private feed: HTMLDivElement;
  private feedLines: { html: string; until: number }[] = [];
  private respawn: HTMLDivElement;
  private end: HTMLDivElement;
  private endShown = false;

  constructor(
    root: HTMLElement,
    player: MechState,
    private mode: "range" | "ffa" | "team" | "survival",
    mapName = "Tide Flats",
  ) {
    const def = getMechDef(player.defId);

    const cross = el("div", "crosshair");
    cross.innerHTML = `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#9cffc9" stroke-width="2">
      <path d="M18 2v10M18 24v10M2 18h10M24 18h10"/><circle cx="18" cy="18" r="1.5" fill="#9cffc9" stroke="none"/></svg>`;
    root.appendChild(cross);
    const twist = el("div", "twist");
    twist.title = "Torso twist: the marker shows where the legs point";
    twist.appendChild(el("div", "center"));
    this.twistLegs = el("div", "legs");
    twist.appendChild(this.twistLegs);
    root.appendChild(twist);
    this.lockbox = el("div", "lockbox");
    root.appendChild(this.lockbox);

    // Heat
    const heat = el("div", "panel heat");
    const row = el("div", "row");
    row.appendChild(el("span", "label", "Heat"));
    this.heatText = el("span");
    row.appendChild(this.heatText);
    heat.appendChild(row);
    const bar = el("div", "bar");
    this.heatFill = el("div", "fill");
    bar.appendChild(this.heatFill);
    // Bar spans 0–130%; marks at 70% and 100%.
    for (const f of [HEAT_WARNING_FRACTION, 1]) {
      const mark = el("div", "mark");
      mark.style.left = `${(f / 1.3) * 100}%`;
      bar.appendChild(mark);
    }
    heat.appendChild(bar);
    root.appendChild(heat);
    this.banner = el("div", "banner");
    root.appendChild(this.banner);

    // Self: damage + throttle
    const self = el("div", "panel self");
    const dWrap = el("div");
    dWrap.appendChild(el("div", "label", def.name));
    dWrap.appendChild(this.selfDiagram.root);
    self.appendChild(dWrap);
    const tWrap = el("div");
    tWrap.appendChild(el("div", "label", "Thr"));
    const thr = el("div", "throttle");
    this.throttleFill = el("div", "fill");
    this.speedMark = el("div", "speed");
    const zero = el("div", "zero");
    const zeroFrac = -THROTTLE_MIN / (1 - THROTTLE_MIN);
    zero.style.bottom = `${zeroFrac * 100}%`;
    thr.append(this.throttleFill, zero, this.speedMark);
    tWrap.appendChild(thr);
    this.speedText = el("div", "", "0 km/h");
    tWrap.appendChild(this.speedText);
    self.appendChild(tWrap);
    root.appendChild(self);

    // Weapons
    const weapons = el("div", "panel weapons");
    const groups = el("div", "groups");
    for (let g = 0; g < 3; g++) {
      const t = el("span", "", `G${g + 1}`);
      this.groupTags.push(t);
      groups.appendChild(t);
    }
    weapons.appendChild(groups);
    const table = el("table");
    for (const w of player.weapons) {
      const tr = el("tr");
      const mount = def.mounts[w.mount]!;
      tr.appendChild(el("td", "", `${w.group + 1}`));
      tr.appendChild(el("td", "name", WEAPONS[w.weapon].name));
      tr.appendChild(
        el(
          "td",
          "label",
          mount.zone.replace("left_", "L ").replace("right_", "R ").replace("torso", "torso"),
        ),
      );
      const cdTd = el("td");
      const cd = el("div", "cd");
      const fill = el("div", "fill");
      cd.appendChild(fill);
      cdTd.appendChild(cd);
      tr.appendChild(cdTd);
      const ammo = el("td");
      tr.appendChild(ammo);
      table.appendChild(tr);
      this.weaponRows.push({ tr, fill, cd, ammo });
    }
    weapons.appendChild(table);
    root.appendChild(weapons);

    // Jump jets: a column in the self panel, beside the throttle.
    this.jumpPanel = el("div", "jump");
    this.jumpPanel.appendChild(el("div", "label", "Jump"));
    const jb = el("div", "bar");
    this.jumpFill = el("div", "fill");
    jb.appendChild(this.jumpFill);
    this.jumpPanel.appendChild(jb);
    self.appendChild(this.jumpPanel);
    if (!def.jumpJets) this.jumpPanel.classList.add("hidden");

    // Target
    this.target = el("div", "panel target");
    this.target.appendChild(el("div", "label", "Target"));
    this.targetName = el("div", "name");
    this.targetDist = el("div");
    this.targetLock = el("div", "lock");
    this.target.append(this.targetName, this.targetDist, this.targetDiagram.root, this.targetLock);
    root.appendChild(this.target);

    // Radar
    const radarPanel = el("div", "panel radar");
    const canvas = el("canvas");
    canvas.width = RADAR_PX * devicePixelRatio;
    canvas.height = RADAR_PX * devicePixelRatio;
    canvas.style.width = canvas.style.height = `${RADAR_PX}px`;
    radarPanel.appendChild(canvas);
    root.appendChild(radarPanel);
    this.radar = canvas.getContext("2d")!;

    this.fps = el("div", "fps");
    root.appendChild(this.fps);

    this.intro = el("div", "overlay");
    this.intro.innerHTML = `<div class="card">
      <h1>STEELMERC</h1>
      <div class="label">${mode === "team" ? "Team battle" : mode === "ffa" ? "Free-for-all" : mode === "survival" ? "Survival" : "Target range"} · ${mapName} · ${def.name}</div>
      <p>Click to take the controls. ${
        mode === "survival"
          ? "Waves of CPU mechs are coming, each bigger and smarter than the last. Hold out as long as you can; everyone is repaired between waves."
          : mode === "team"
            ? "Destroy the other team, or hold more of the three capture points when the 12-minute clock runs out. Blue chevrons are your team."
            : mode === "ffa"
              ? "Most kills when the clock runs out wins."
              : "Five target mechs stand to the north."
      }</p>
      <table>
        <tr><td>W / S</td><td>Throttle up / down</td></tr>
        <tr><td>A / D</td><td>Turn legs</td></tr>
        <tr><td>Mouse</td><td>Torso twist and aim</td></tr>
        <tr><td>Left / right / middle click</td><td>Fire groups 1 / 2 / 3</td></tr>
        <tr><td>1, 2, 3</td><td>Toggle chain-fire for a group</td></tr>
        <tr><td>Space</td><td>Jump jets</td></tr>
        <tr><td>O (hold)</td><td>Heat override</td></tr>
        <tr><td>X</td><td>Zero throttle</td></tr>
        <tr><td>Tab</td><td>Scoreboard</td></tr>
        <tr><td>F</td><td>Ping what you're aiming at</td></tr>
        <tr><td>V</td><td>First / third person</td></tr>
        <tr><td>Esc</td><td>Release the mouse</td></tr>
      </table></div>`;
    root.appendChild(this.intro);

    this.board = el("div", "overlay hidden");
    const card = el("div", "card");
    card.innerHTML = `<h1>SCOREBOARD</h1><div class="label">${mode === "ffa" ? "Free-for-all" : "Target range — no match running"}</div>`;
    const bt = el("table");
    bt.innerHTML = `<thead><tr><td>Pilot</td><td>Suit</td><td></td><td class="num">Kills</td><td class="num">Deaths</td><td>Status</td></tr></thead>`;
    this.boardBody = el("tbody");
    bt.appendChild(this.boardBody);
    card.appendChild(bt);
    this.board.appendChild(card);
    root.appendChild(this.board);

    this.clock = el("div", "clock");
    this.kd = el("div", "kd");
    this.feed = el("div", "feed");
    this.respawn = el("div", "respawn");
    this.end = el("div", "overlay end hidden");
    root.append(this.clock, this.kd, this.feed, this.respawn, this.end);
    if (mode === "range") {
      this.clock.classList.add("hidden");
      this.kd.classList.add("hidden");
    }
  }

  /** Kill feed lines from this step's events. */
  onEvents(events: readonly SimEvent[], world: WorldState, meId: string): void {
    const name = (id: string | null) => world.mechs.find((m) => m.id === id)?.name ?? "?";
    for (const e of events) {
      if (e.type !== "mech_destroyed") continue;
      const mine = e.mechId === meId || e.killerId === meId;
      const text =
        e.killerId && e.killerId !== e.mechId
          ? `${name(e.killerId)} ▸ ${name(e.mechId)}`
          : `${name(e.mechId)} burned out`;
      this.feedLines.push({
        html: `<div class="${mine ? "me" : ""}">${text}</div>`,
        until: world.time + 6,
      });
    }
  }

  update(world: WorldState, me: MechState, x: HudExtras): void {
    const def = getMechDef(me.defId);
    const cap = heatCapacity(def.heatSinks);
    const frac = me.heat / cap;
    const c = this.cache;

    c.set("intro", x.locked || this.endShown ? "1" : "0", (v) =>
      this.intro.classList.toggle("hidden", v === "1"),
    );
    c.set("fps", `${Math.round(x.fps)} fps`, (v) => (this.fps.textContent = v));
    if (this.endShown && x.debrief)
      c.set("debrief", JSON.stringify(x.debrief), () => {
        const box = this.end.querySelector(".debrief");
        if (box) box.innerHTML = debriefHtml(x.debrief!);
      });

    // Heat
    c.set("heatW", `${Math.min(1, frac / 1.3) * 100}%`, (v) => (this.heatFill.style.width = v));
    const heatColor =
      frac >= 1 ? "var(--danger)" : frac > HEAT_WARNING_FRACTION ? "var(--warn)" : "var(--hud)";
    c.set("heatC", heatColor, (v) => (this.heatFill.style.background = v));
    c.set("heatT", `${Math.round(frac * 100)}%`, (v) => (this.heatText.textContent = v));

    const lines: string[] = [];
    if (me.destroyed && this.mode !== "ffa")
      lines.push(`<div class="danger">MECH DESTROYED — reload to restart</div>`);
    else if (me.shutdown > 0)
      lines.push(`<div class="danger">SHUTDOWN ${me.shutdown.toFixed(1)}s</div>`);
    else if (me.overriding) lines.push(`<div class="danger">OVERRIDE — CENTER TORSO BURNING</div>`);
    else if (frac >= 0.9) lines.push(`<div class="warn">HEAT CRITICAL — HOLD O TO OVERRIDE</div>`);
    else if (frac > HEAT_WARNING_FRACTION) lines.push(`<div class="warn">HEAT HIGH</div>`);
    if (me.inWater && !me.destroyed) lines.push(`<div class="cool">WATER COOLING ×1.5</div>`);
    c.set("banner", lines.join(""), (v) => (this.banner.innerHTML = v));

    // Self
    this.selfDiagram.update(me);
    const span = 1 - THROTTLE_MIN;
    const zero = -THROTTLE_MIN / span;
    const t = me.throttle / span;
    c.set("thr", `${t}`, () => {
      this.throttleFill.style.bottom = `${(t >= 0 ? zero : zero + t) * 100}%`;
      this.throttleFill.style.height = `${Math.abs(t) * 100}%`;
      this.throttleFill.style.background = t < 0 ? "var(--warn)" : "var(--hud)";
    });
    const s = me.speed / def.topSpeed / span;
    c.set("spd", `${(zero + s) * 100}%`, (v) => (this.speedMark.style.bottom = v));
    c.set("spdT", `${Math.round(me.speed * 3.6)} km/h`, (v) => (this.speedText.textContent = v));

    // Twist indicator: legs relative to torso, ±75° maps to ±90 px.
    const legRel = -me.torsoTwist / def.torsoTwistLimit;
    c.set("twist", `${50 - legRel * 50}%`, (v) => (this.twistLegs.style.left = v));

    // Weapons
    me.groups.forEach((g, i) =>
      c.set(`g${i}`, g.chain ? "chain" : "", (v) => {
        this.groupTags[i]!.className = v;
        this.groupTags[i]!.textContent = `G${i + 1}${v ? " CHAIN" : ""}`;
      }),
    );
    me.weapons.forEach((w, i) => {
      const row = this.weaponRows[i]!;
      const wd = WEAPONS[w.weapon];
      const off = me.zones[w.zone].structure <= 0;
      const ready = isWeaponReady(me, w);
      c.set(`wr${i}`, off ? "off" : ready ? "ready" : "", (v) => (row.tr.className = v));
      const charging = w.charge > 0;
      const p = charging ? 1 - w.charge / wd.chargeTime : 1 - w.cooldown / wd.cooldown;
      c.set(`wf${i}`, `${Math.round(p * 100)}%`, (v) => (row.fill.style.width = v));
      c.set(`wc${i}`, charging ? "cd charging" : "cd", (v) => (row.cd.className = v));
      const ammo = w.ammo === null ? "∞" : `${w.ammo}`;
      c.set(`wa${i}`, ammo, (v) => (row.ammo.textContent = v));
    });

    // Jump
    c.set(
      "jump",
      `${(me.jumpFuel / JUMP_FUEL_SECONDS) * 100}%`,
      (v) => (this.jumpFill.style.height = v),
    );

    // Target readout
    const target = me.targetId ? world.mechs.find((m) => m.id === me.targetId) : undefined;
    c.set("tgt", target ? "block" : "none", (v) => (this.target.style.display = v));
    if (target) {
      c.set("tgtN", target.name, (v) => (this.targetName.textContent = v));
      const d = Math.hypot(
        target.pos.x - me.pos.x,
        target.pos.y - me.pos.y,
        target.pos.z - me.pos.z,
      );
      c.set(
        "tgtD",
        `${Math.round(d)} m · ${getMechDef(target.defId).name}`,
        (v) => (this.targetDist.textContent = v),
      );
      this.targetDiagram.update(target);
      const lockText =
        me.lock.targetId === target.id
          ? me.lock.locked
            ? `<span style="color:var(--danger)">MISSILE LOCK</span>`
            : `<span style="color:var(--warn)">LOCKING ${Math.round((me.lock.time / WEAPONS.missile_rack.lockTime) * 100)}%</span>`
          : `<span class="label">no lock</span>`;
      c.set("tgtL", lockText, (v) => (this.targetLock.innerHTML = v));
    }

    // Lock box over the target
    const lb = me.lock.targetId && x.lockScreen ? x.lockScreen : null;
    c.set("lb", lb ? `${Math.round(lb.x)},${Math.round(lb.y)},${me.lock.locked}` : "", () => {
      this.lockbox.style.display = lb ? "block" : "none";
      if (lb) {
        this.lockbox.style.left = `${lb.x}px`;
        this.lockbox.style.top = `${lb.y}px`;
        this.lockbox.classList.toggle("locked", me.lock.locked);
      }
    });

    this.drawRadar(world, me);

    // Match: clock, own score, kill feed, respawn countdown, end screen.
    const match = world.match;
    if (match && match.mode !== "range") {
      const t = Math.ceil(match.timeLeft);
      const sv = match.survival;
      c.set(
        "clock",
        sv
          ? sv.phase === "fighting"
            ? `WAVE ${sv.wave}`
            : `WAVE ${sv.wave + 1} IN ${Math.ceil(sv.nextIn)}`
          : `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`,
        (v) => (this.clock.textContent = v),
      );
      const sc = match.scores[me.id] ?? { kills: 0, deaths: 0 };
      if (sv) {
        const left = world.mechs.filter((m) => m.team === 1 && !m.destroyed).length;
        const allies = world.mechs.filter((m) => m.team === 0 && !m.destroyed).length;
        c.set(
          "kd",
          `Enemies left ${left} · pilots up ${allies} · waves cleared ${sv.cleared} · K ${sc.kills}`,
          (v) => (this.kd.textContent = v),
        );
      } else if (match.mode === "team" && me.team !== null) {
        const mine = me.team;
        const held = (t: number) => match.objectives.filter((o) => o.owner === t).length;
        const alive = (t: number) => world.mechs.filter((m) => m.team === t && !m.destroyed).length;
        const pts = match.objectives
          .map((o, i) => {
            const cls = o.owner === null ? "n" : o.owner === mine ? "f" : "e";
            return `<b class="obj ${cls}">${"ABC"[i]}</b>`;
          })
          .join("");
        c.set(
          "kd",
          `${pts} &nbsp;<span class="wide">Your team: ${held(mine)} held · ${alive(mine)} up &nbsp;|&nbsp; Enemy: ${held(1 - mine)} held · ${alive(1 - mine)} up &nbsp;|&nbsp; K ${sc.kills}</span>` +
            `<span class="compact">held ${held(mine)}–${held(1 - mine)} · up ${alive(mine)}–${alive(1 - mine)} · K ${sc.kills}</span>`,
          (v) => (this.kd.innerHTML = v),
        );
      } else {
        const place = standings(match).findIndex((x) => x.id === me.id) + 1;
        c.set(
          "kd",
          `K ${sc.kills} · D ${sc.deaths} · #${place} of ${world.mechs.length}`,
          (v) => (this.kd.textContent = v),
        );
      }
      const r = match.respawnIn[me.id];
      c.set(
        "respawn",
        r !== undefined
          ? `DESTROYED<br><span class="label">respawn in ${Math.ceil(r)}</span>`
          : match.survival && me.destroyed
            ? `DESTROYED<br><span class="label">back in the next wave, if your team holds</span>`
            : "",
        (v) => (this.respawn.innerHTML = v),
      );
      if (match.ended && !this.endShown) this.showEnd(world, me);
    }
    this.feedLines = this.feedLines.filter((l) => l.until > world.time).slice(-6);
    c.set("feed", this.feedLines.map((l) => l.html).join(""), (v) => (this.feed.innerHTML = v));

    c.set("board", x.scoreboard ? "1" : "0", (v) =>
      this.board.classList.toggle("hidden", v !== "1"),
    );
    if (x.scoreboard) {
      const scores = world.match?.scores ?? {};
      const teamOf = (id: string) => world.mechs.find((m) => m.id === id)?.team ?? 0;
      const order = (
        world.match ? standings(world.match).map((x) => x.id) : world.mechs.map((m) => m.id)
      ).sort((a, b) =>
        world.match?.mode === "team"
          ? (teamOf(a) === me.team ? 0 : 1) - (teamOf(b) === me.team ? 0 : 1)
          : 0,
      );
      const rows = order
        .map((id) => world.mechs.find((m) => m.id === id))
        .filter((m): m is MechState => !!m)
        .map((m) => {
          const kind =
            (m.team === null ? "" : m.team === me.team ? "Your team · " : "Enemy · ") +
            (m.kind === "player" ? "" : m.kind === "dummy" ? "Target" : "CPU · Recruit");
          const sc = scores[m.id];
          const status = m.destroyed
            ? world.match?.respawnIn[m.id] !== undefined
              ? "Respawning"
              : "Destroyed"
            : "Active";
          return `<tr class="${m.id === me.id ? "me" : ""}"><td>${m.name}</td><td>${getMechDef(m.defId).name}</td><td>${kind}</td><td class="num">${sc?.kills ?? "–"}</td><td class="num">${sc?.deaths ?? "–"}</td><td>${status}</td></tr>`;
        })
        .join("");
      c.set("boardRows", rows, (v) => (this.boardBody.innerHTML = v));
    }
  }

  private showEnd(world: WorldState, me: MechState): void {
    this.endShown = true;
    const rows = standings(world.match!)
      .map((s, i) => {
        const m = world.mechs.find((x) => x.id === s.id);
        return `<tr class="${s.id === me.id ? "me" : ""}"><td>${i + 1}</td><td>${m?.name ?? s.id}</td><td>${m ? getMechDef(m.defId).name : ""}</td><td>${m?.kind === "cpu" ? "CPU" : ""}</td><td class="num">${s.kills}</td><td class="num">${s.deaths}</td></tr>`;
      })
      .join("");
    const winner = standings(world.match!)[0];
    const winName = world.mechs.find((m) => m.id === winner?.id)?.name ?? "";
    const m = world.match!;
    const verdict =
      m.mode === "survival"
        ? `Survived ${m.survival?.cleared ?? 0} wave${m.survival?.cleared === 1 ? "" : "s"}`
        : m.mode === "team"
          ? m.winnerTeam === null
            ? "Draw"
            : m.winnerTeam === me.team
              ? "Your team wins"
              : "Your team loses"
          : winner?.id === me.id
            ? "You win · most kills"
            : `${winName} wins · most kills`;
    this.end.innerHTML = `<div class="card"><h1>MATCH OVER</h1>
      <div class="label">${verdict}</div>
      <div class="debrief"></div>
      <table><thead><tr><td>#</td><td>Pilot</td><td>Suit</td><td></td><td class="num">Kills</td><td class="num">Deaths</td></tr></thead><tbody>${rows}</tbody></table>
      <button class="again">Back to hangar</button></div>`;
    this.end.classList.remove("hidden");
    this.end.querySelector(".again")!.addEventListener("click", () => {
      location.href = location.pathname;
    });
    void document.exitPointerLock?.();
  }

  private drawRadar(world: WorldState, me: MechState): void {
    const g = this.radar;
    const dpr = devicePixelRatio;
    const R = (RADAR_PX / 2) * dpr;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, R * 2, R * 2);
    g.translate(R, R);
    g.strokeStyle = "rgba(156,255,201,0.35)";
    g.lineWidth = dpr;
    for (const f of [1, 0.5]) {
      g.beginPath();
      g.arc(0, 0, (R - 2) * f, 0, Math.PI * 2);
      g.stroke();
    }
    // Torso-up radar: rotate so the torso's facing is up.
    const yaw = me.legYaw + me.torsoTwist;
    const scale = (R - 4) / RADAR_RANGE;
    // View cone
    g.fillStyle = "rgba(156,255,201,0.08)";
    g.beginPath();
    g.moveTo(0, 0);
    g.arc(0, 0, R - 2, -Math.PI / 2 - 0.6, -Math.PI / 2 + 0.6);
    g.fill();
    // Legs direction
    const legRel = me.legYaw - yaw;
    g.strokeStyle = "#ffd23f";
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(-Math.sin(legRel) * 14 * dpr, -Math.cos(legRel) * 14 * dpr);
    g.stroke();
    for (const m of world.mechs) {
      if (m.id === me.id) continue;
      const dx = m.pos.x - me.pos.x;
      const dz = m.pos.z - me.pos.z;
      // Rotate world offset into the torso frame (forward = −z local).
      const c = Math.cos(-yaw);
      const s = Math.sin(-yaw);
      const lx = dx * c + dz * s;
      const lz = -dx * s + dz * c;
      const d = Math.hypot(lx, lz);
      if (d > RADAR_RANGE) continue;
      // Team colors come with M2/M4; dummies show as hostile red.
      const friend = m.team !== null && m.team === me.team;
      g.fillStyle = m.destroyed
        ? "#666"
        : m.id === me.targetId
          ? "#ffd23f"
          : friend
            ? "#3aa6ff"
            : "#ff5a3c";
      g.fillRect(lx * scale - 2.5 * dpr, lz * scale - 2.5 * dpr, 5 * dpr, 5 * dpr);
    }
    g.fillStyle = "#9cffc9";
    g.beginPath();
    g.moveTo(0, -5 * dpr);
    g.lineTo(4 * dpr, 4 * dpr);
    g.lineTo(-4 * dpr, 4 * dpr);
    g.fill();
  }
}
