// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { CAP_ICON } from "./capicon";
import { HEARTS } from "@alleyrunner/shared";

/** Hearts, distance, the title screen and the results card (DOM over the 3D view). */

const CSS = `
.hud { position: fixed; inset: 0; pointer-events: none; font: 800 18px ui-rounded, system-ui, sans-serif; color: #fff;
  text-shadow: 0 2px 6px rgba(0,0,0,.6); user-select: none; -webkit-user-select: none; }
.hud .top { position: absolute; top: max(12px, env(safe-area-inset-top)); left: 14px; right: 14px; display: flex;
  justify-content: space-between; align-items: center; }
.hud .hearts { font-size: 26px; letter-spacing: 2px; }
.hud .hearts span { display: inline-block; }
.hud .hearts .lost { opacity: .25; filter: grayscale(1); }
.hud .hearts .crack { animation: crack .7s ease-out forwards; }
@keyframes crack { 0% { transform: scale(1.5) rotate(-12deg); filter: none; opacity: 1; } 30% { transform: scale(1.2) rotate(10deg); }
  100% { transform: scale(1) rotate(0); filter: grayscale(1); opacity: .25; } }
.hud .hearts .fade { animation: fadeHeart .6s forwards; }
@keyframes fadeHeart { to { opacity: .25; filter: grayscale(1); } }
.hud .dist { font-size: 30px; font-variant-numeric: tabular-nums; }
.hud .dist small { font-size: 15px; opacity: .75; margin-left: 3px; }
.hud .right { text-align: right; }
.hud .capsrun { position: absolute; top: calc(max(12px, env(safe-area-inset-top)) + 76px); left: 14px; font-size: 18px; }
.hud .powers { position: absolute; top: calc(max(12px, env(safe-area-inset-top)) + 104px); left: 14px; display: flex; flex-direction: column; gap: 6px; }
.hud .powers div { display: flex; align-items: center; gap: 6px; font-size: 20px; }
.hud .powers b { display: block; width: 54px; height: 6px; border-radius: 3px; background: rgba(255,255,255,.2); overflow: hidden; }
.hud .powers b i { display: block; height: 100%; background: #9cfff0; }
.card .row { display: flex; gap: 10px; justify-content: center; }
.card button.alt { background: rgba(255,255,255,.12); color: #eef; box-shadow: none; }
.hud .score { font-size: 16px; opacity: .9; font-variant-numeric: tabular-nums; }
.hud .mult { position: absolute; top: calc(max(12px, env(safe-area-inset-top)) + 40px); left: 14px; font-size: 22px; color: #ffd23d;
  transition: transform .15s, color .3s; padding: 2px 10px; border-radius: 10px; background: rgba(0,0,0,.35); }
.hud .mult:empty { display: none; }
.hud .pop { position: absolute; left: 50%; top: 38%; transform: translateX(-50%); font-size: 26px; color: #ffd23d; opacity: 0;
  transition: opacity .5s, top .5s; }
.hud .pop.on { opacity: 1; top: 34%; transition: none; }
.hud .flash { position: absolute; inset: 0; box-shadow: inset 0 0 80px 20px rgba(255,40,40,.0); transition: box-shadow .25s; }
.hud .flash.on { box-shadow: inset 0 0 90px 30px rgba(255,40,40,.55); transition: none; }
.hud .flash.soft { box-shadow: inset 0 0 90px 30px rgba(255,40,40,.25); transition: box-shadow .4s; }
.card { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 5;
  background: radial-gradient(ellipse at center, rgba(8,10,20,.55), rgba(8,10,20,.85)); font: 600 16px ui-rounded, system-ui, sans-serif; color: #eef; }
.card .in { text-align: center; padding: 22px; max-width: 360px; }
.card.results .in { animation: slideUp .45s cubic-bezier(.2,1.3,.4,1) both; }
@keyframes slideUp { from { transform: translateY(70vh); } to { transform: none; } }
.rm .card.results .in { animation: fadeIn .4s both; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.card h1 { margin: 0 0 4px; font-size: 40px; letter-spacing: .04em; color: #ffd23d; text-shadow: 0 0 18px rgba(255,210,61,.6), 0 3px 0 #b3402e; }
.card h2 { margin: 0 0 6px; font-size: 26px; }
.card p { margin: 6px 0; color: #c9cde0; line-height: 1.45; }
.card .big { font-size: 52px; font-weight: 900; color: #fff; }
.card .status { min-height: 22px; font-size: 14px; }
.card .status .ok { color: #7dffa8; } .card .status .no { color: #ffb08a; }
.card button.mini { margin: 0 0 0 6px; padding: 6px 12px; font-size: 14px; box-shadow: 0 2px 0 #b3402e; }
.card .who { font-size: 13px; color: #9aa3c2; margin-top: 12px; }
.card .row button { padding-left: 22px; padding-right: 22px; }
.card .keys { font-size: 14px; color: #9aa3c2; margin-top: 14px; }
.card .pick { display: flex; gap: 10px; justify-content: center; margin-top: 14px; }
.card .pick button { margin: 0; padding: 10px 12px; font-size: 14px; background: rgba(255,255,255,.1); color: #eef; box-shadow: none;
  border: 2px solid rgba(255,255,255,.2); }
.card .pick button.on { border-color: #ffd23d; background: rgba(255,210,61,.18); }
.card button { margin-top: 18px; padding: 14px 34px; border: 0; border-radius: 14px; font: 900 20px ui-rounded, system-ui, sans-serif;
  background: #ffd23d; color: #2a1606; cursor: pointer; box-shadow: 0 4px 0 #b3402e; }
`;

export class Hud {
  private hearts: HTMLDivElement;
  private dist: HTMLDivElement;
  private flashEl: HTMLDivElement;
  private card: HTMLDivElement | null = null;

  constructor() {
    const s = document.createElement("style");
    s.textContent = CSS;
    document.head.appendChild(s);
    const root = document.createElement("div");
    root.className = "hud";
    root.innerHTML = `<div class="flash"></div><div class="top"><div class="hearts"></div><div class="right"><div class="dist"></div><div class="score"></div></div></div><div class="mult"></div><div class="capsrun"></div><div class="powers"></div><div class="pop"></div>`;
    document.body.appendChild(root);
    this.hearts = root.querySelector(".hearts")!;
    this.dist = root.querySelector(".dist")!;
    this.flashEl = root.querySelector(".flash")!;
    this.scoreEl = root.querySelector(".score")!;
    this.multEl = root.querySelector(".mult")!;
    this.popEl = root.querySelector(".pop")!;
    this.capsEl = root.querySelector(".capsrun")!;
    this.powersEl = root.querySelector(".powers")!;
  }
  private capsEl: HTMLDivElement;
  private powersEl: HTMLDivElement;

  /** Caps this run, and running power-ups with how long they have left. */
  rewards(caps: number, power: Record<string, number>, full: Record<string, number>): void {
    this.capsEl.innerHTML = caps ? `${CAP_ICON} ${caps}` : "";
    const icons: Record<string, string> = {
      spring: "👟",
      skate: "🛹",
      magnet: "🧲",
      whistle: "📯",
    };
    this.powersEl.innerHTML = Object.entries(power)
      .filter(([, t]) => t > 0)
      .map(
        ([k, t]) =>
          `<div>${icons[k]}<b><i style="width:${Math.round((t / (full[k] || 1)) * 100)}%"></i></b></div>`,
      )
      .join("");
  }
  private scoreEl: HTMLDivElement;
  private multEl: HTMLDivElement;
  private popEl: HTMLDivElement;
  private lastMult = 1;

  /** Points for a defeat float up in the middle of the screen. */
  points(n: number): void {
    this.popEl.textContent = `+${n}`;
    this.popEl.classList.add("on");
    requestAnimationFrame(() => requestAnimationFrame(() => this.popEl.classList.remove("on")));
  }

  update(hearts: number, meters: number, score: number, multiplier: number): void {
    this.scoreEl.textContent = `${Math.floor(score).toLocaleString("en-US")} pts`;
    this.multEl.textContent = multiplier > 1 ? `×${multiplier}` : "";
    // The badge changes colour with each step, and pulses as it rises.
    this.multEl.style.color =
      ["#ffd23d", "#ffd23d", "#7dffa8", "#3df2ff", "#ff6adf", "#ffb43d"][multiplier] ?? "#ffd23d";
    if (multiplier > this.lastMult && !document.body.classList.contains("rm")) {
      this.multEl.style.transform = "scale(1.6)";
      setTimeout(() => (this.multEl.style.transform = ""), 160);
    }
    this.lastMult = multiplier;
    // Rebuild only when the count changes, so a heart that just cracked plays its animation.
    if (hearts !== this.lastHearts) {
      const rmOn = document.body.classList.contains("rm");
      const cracked = this.lastHearts > hearts ? hearts : -1;
      this.hearts.innerHTML = Array.from({ length: HEARTS }, (_, i) => {
        if (i === cracked)
          return `<span class="${rmOn ? "fade" : "crack"}">${rmOn ? "❤️" : "💔"}</span>`;
        return `<span class="${i < hearts ? "" : "lost"}">❤️</span>`;
      }).join("");
      this.lastHearts = hearts;
    }
    this.dist.innerHTML = `${Math.floor(meters)}<small>m</small>`;
  }

  /** A red flash at the screen edge when hit. */
  private lastHearts = -1;

  hit(reduced = false): void {
    // Reduced motion: a gentle fade instead of a sharp flash.
    const cls = reduced ? "soft" : "on";
    this.flashEl.classList.add(cls);
    setTimeout(() => this.flashEl.classList.remove(cls), reduced ? 350 : 30);
  }

  title(
    touch: boolean,
    caps: number,
    onShop: () => void,
    runners: { id: string; name: string }[],
    current: string,
    onPick: (id: string) => void,
    onStart: () => void,
    more: { onDaily: () => void; onBoards: () => void; who: string | null },
  ): void {
    this.show(
      `<h1>ALLEY RUNNER</h1><p>Run the back alleys of the harbor district. Jump the crates, slide under the signs, and take on the rats, thugs and muggers, or dodge them.</p>
       <div class="pick">${runners
         .map(
           (r) =>
             `<button data-runner="${r.id}" class="${r.id === current ? "on" : ""}">${r.name}</button>`,
         )
         .join("")}</div>
       <div class="row"><button data-go>Run</button><button data-daily>Daily Alley</button></div>
       <div class="row"><button class="alt" data-shop>Shop · ${CAP_ICON} ${caps.toLocaleString("en-US")}</button><button class="alt" data-boards>Boards</button></div>
       <p class="who">${more.who ? `Playing as ${more.who}` : "Playing as a guest · log in from ⚙"}</p>
       <div class="keys">${touch ? "Swipe ← → change lane · ↑ jump · ↓ slide · tap to strike" : "A / D or ← → change lane · W, ↑ or Space jump · S or ↓ slide · J or click strike"}</div>`,
      onStart,
    );
    this.on("[data-shop]", onShop);
    this.on("[data-boards]", more.onBoards);
    this.on("[data-daily]", () => {
      this.close();
      more.onDaily();
    });
    this.card!.querySelectorAll<HTMLButtonElement>("[data-runner]").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        this.card!.querySelectorAll("[data-runner]").forEach((x) =>
          x.classList.toggle("on", x === b),
        );
        onPick(b.dataset.runner!);
      }),
    );
  }

  /** A button on the open card (clicks don't fall through to the game). */
  private on(sel: string, fn: () => void): void {
    const b = this.card?.querySelector(sel);
    if (!b) return;
    const go = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      fn();
    };
    b.addEventListener("click", go);
    for (const ev of ["touchstart", "mousedown"])
      b.addEventListener(ev, (e) => e.stopPropagation());
  }

  close(): void {
    this.card?.remove();
    this.card = null;
  }

  /** The line under the results: how the server judged the run, and a Publish button. */
  resultStatus(html: string, action?: { label: string; fn: () => void }): void {
    const el = this.card?.querySelector(".status");
    if (!el) return;
    el.innerHTML = html + (action ? ` <button class="mini" data-act>${action.label}</button>` : "");
    if (action) this.on("[data-act]", action.fn);
  }

  /** Update the caps line once the server has the real total. */
  resultCaps(run: number, total: number): void {
    const el = this.card?.querySelector(".capsline");
    if (el) el.innerHTML = `${CAP_ICON} +${run} caps · ${total.toLocaleString("en-US")} to spend`;
  }

  results(
    meters: number,
    best: number,
    score: number,
    bestScore: number,
    defeated: { rat: number; thug: number; mugger: number },
    caps: { run: number; total: number },
    onAgain: () => void,
    onShop: () => void,
    daily = false,
    onMenu: () => void = () => undefined,
  ): void {
    const fought = [
      defeated.rat ? `${defeated.rat} rat${defeated.rat > 1 ? "s" : ""}` : "",
      defeated.thug ? `${defeated.thug} thug${defeated.thug > 1 ? "s" : ""}` : "",
      defeated.mugger ? `${defeated.mugger} mugger${defeated.mugger > 1 ? "s" : ""}` : "",
    ].filter(Boolean);
    this.show(
      `<h2>${daily ? "Daily Alley · out of hearts!" : "Out of hearts!"}</h2><div class="big">${Math.floor(score).toLocaleString("en-US")}</div>
       <p>${score > bestScore ? "New best score!" : `Best ${Math.floor(bestScore).toLocaleString("en-US")}`}</p>
       <p>${Math.floor(meters)} m${Math.floor(meters) > Math.floor(best) ? " (best distance)" : ""}${fought.length ? ` · beat ${fought.join(", ")}` : ""}</p>
       <p class="capsline">${CAP_ICON} +${caps.run} caps · ${caps.total.toLocaleString("en-US")} to spend</p>
       <p class="status"></p>
       <div class="row"><button data-go>${daily ? "Try again" : "Run again"}</button><button class="alt" data-shop>Shop</button><button class="alt" data-menu>Menu</button></div>`,
      onAgain,
    );
    this.card!.classList.add("results");
    this.on("[data-shop]", onShop);
    this.on("[data-menu]", () => {
      this.close();
      onMenu();
    });
  }

  private show(html: string, go: () => void): void {
    this.card?.remove();
    const c = document.createElement("div");
    c.className = "card";
    c.innerHTML = `<div class="in">${html}</div>`;
    const start = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      c.remove();
      this.card = null;
      go();
    };
    c.querySelector("[data-go]")!.addEventListener("click", start);
    c.querySelector("[data-go]")!.addEventListener("touchend", start);
    document.body.appendChild(c);
    this.card = c;
  }

  get showingResults(): boolean {
    return !!this.card?.classList.contains("results");
  }

  get showing(): boolean {
    return !!this.card;
  }
}
