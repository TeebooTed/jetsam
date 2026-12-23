// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { fetchMe, post, type Me } from "./account";

/**
 * Leaderboards (step 6): Daily Dash and Weekly Gauntlet, five boards each (time to 1,000, 5,000,
 * 10,000 and 25,000 points, and final score), everyone or friends only. Plus "My results": the
 * player's signed ranked results, each with its own Publish / Unpublish switch (opt-in, P2).
 * The leaderboard service is reached at /lb (passed through by the game's own address).
 */

type BoardMode = "daily" | "weekly";
const BOARDS: [string, string][] = [
  ["t1000", "1,000"],
  ["t5000", "5,000"],
  ["t10000", "10,000"],
  ["t25000", "25,000"],
  ["score", "Score"],
];

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
const fmt = (ms: number) => {
  const s = ms / 1000;
  return `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
};
const pts = (n: number) => n.toLocaleString("en-US");

/** Today's day and this ISO week, in UTC (the server's periods). */
function currentPeriod(mode: BoardMode): string {
  const at = new Date();
  if (mode === "daily") return at.toISOString().slice(0, 10);
  const d = new Date(Date.UTC(at.getUTCFullYear(), at.getUTCMonth(), at.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const year = d.getUTCFullYear();
  const week = Math.ceil(((d.getTime() - Date.UTC(year, 0, 1)) / 86_400_000 + 1) / 7);
  return `${year}-W${String(week).padStart(2, "0")}`;
}

const CSS = `
.pb-trophy { position: fixed; top: max(10px, env(safe-area-inset-top)); right: 60px; width: 40px; height: 40px;
  border-radius: 12px; border: 0; background: rgba(255,255,255,.08); color: #ffd66b; font-size: 19px; z-index: 10; cursor: pointer; }
.pb-boards { position: fixed; inset: 0; z-index: 25; background: #0b1a22; color: #e8fbf6; overflow-y: auto;
  font: 600 15px ui-rounded, system-ui, sans-serif; padding: max(12px, env(safe-area-inset-top)) 14px 24px; }
.pb-boards .top { display: flex; align-items: center; justify-content: space-between; max-width: 560px; margin: 0 auto 10px; }
.pb-boards h2 { margin: 0; font-size: 22px; }
.pb-boards .x { border: 0; background: rgba(255,255,255,.08); color: #e8fbf6; width: 40px; height: 40px; border-radius: 12px; font-size: 18px; cursor: pointer; }
.pb-boards .wrap { max-width: 560px; margin: 0 auto; }
.pb-boards .tabs, .pb-boards .chips { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.pb-boards .tabs button, .pb-boards .chips button { border: 0; border-radius: 10px; padding: 9px 12px; cursor: pointer;
  font: 700 14px ui-rounded, system-ui, sans-serif; background: rgba(255,255,255,.08); color: #cfe3df; min-height: 40px; }
.pb-boards .tabs button.on { background: #5fd3c6; color: #0b1a22; }
.pb-boards .chips button.on { background: #ffd66b; color: #241c05; }
.pb-boards .sub { color: #8fc7bd; font-size: 13px; margin: 2px 0 8px; }
.pb-boards ol { list-style: none; padding: 0; margin: 0; }
.pb-boards li { display: grid; grid-template-columns: 2.4em minmax(0,1fr) auto; gap: 8px; align-items: center;
  padding: 10px 12px; border-radius: 12px; background: #10262f; margin-bottom: 6px; }
.pb-boards li.me { outline: 2px solid #5fd3c6; }
.pb-boards li .n { color: #8fc7bd; font-weight: 800; } .pb-boards li .v { font-variant-numeric: tabular-nums; font-weight: 800; white-space: nowrap; }
.pb-boards li .who { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pb-boards .empty { color: #8fc7bd; padding: 18px 4px; }
.pb-boards .mine li { grid-template-columns: minmax(0,1fr) auto; }
.pb-boards .mine button { border: 0; border-radius: 10px; padding: 8px 12px; cursor: pointer; font: 800 13px ui-rounded, system-ui, sans-serif;
  background: #5fd3c6; color: #0b1a22; min-height: 40px; }
.pb-boards .mine button.on { background: rgba(255,255,255,.1); color: #e8fbf6; }
.pb-boards .tog { display: flex; align-items: center; gap: 8px; margin: 6px 0 10px; color: #cfe3df; font-size: 14px; }
`;

let el: HTMLDivElement | null = null;
const state = { tab: "daily" as BoardMode | "mine", board: "t1000", friends: false };

export function mountBoardsButton(): void {
  const s = document.createElement("style");
  s.textContent = CSS;
  document.head.appendChild(s);
  const b = document.createElement("button");
  b.className = "pb-trophy";
  b.setAttribute("aria-label", "Leaderboards");
  b.textContent = "🏆";
  b.addEventListener("click", () => void openBoards());
  document.body.appendChild(b);
}

export async function openBoards(tab?: BoardMode | "mine"): Promise<void> {
  if (tab) state.tab = tab;
  if (!el) {
    el = document.createElement("div");
    el.className = "pb-boards";
    el.setAttribute("role", "dialog");
    el.addEventListener("click", (e) => void onClick(e));
    document.body.appendChild(el);
  }
  await render();
}

function close(): void {
  el?.remove();
  el = null;
}

async function onClick(e: Event): Promise<void> {
  const t = (e.target as HTMLElement).closest<HTMLElement>("button, input");
  if (!t) return;
  if (t.classList.contains("x")) return close();
  if (t.dataset.tab) state.tab = t.dataset.tab as BoardMode | "mine";
  if (t.dataset.board) state.board = t.dataset.board;
  if (t.dataset.friends !== undefined) {
    state.friends = !state.friends;
    // First use: the player approves importing their Podsta friends (kept in their pod's settings).
    if (state.friends) {
      const me = await fetchMe();
      if (me.loggedIn && !me.friends) await post("./api/settings", { importFriends: true });
    }
  }
  if (t.dataset.pub) {
    const [mode, period, on] = t.dataset.pub.split("|");
    await post(on === "1" ? "./api/unpublish" : "./api/publish", { mode, period });
  }
  await render();
}

async function render(): Promise<void> {
  if (!el) return;
  const me = await fetchMe();
  const tabs = `<div class="tabs">${(
    [
      ["daily", "Daily Dash"],
      ["weekly", "Weekly Gauntlet"],
      ["mine", "My results"],
    ] as const
  )
    .map(([k, l]) => `<button data-tab="${k}" class="${state.tab === k ? "on" : ""}">${l}</button>`)
    .join("")}</div>`;
  const body = state.tab === "mine" ? await mine(me) : await board(me, state.tab);
  el.innerHTML = `<div class="top"><h2>Leaderboards</h2><button class="x" aria-label="Close">✕</button></div><div class="wrap">${tabs}${body}</div>`;
}

async function board(me: Me, mode: BoardMode): Promise<string> {
  const period = currentPeriod(mode);
  const chips = `<div class="chips">${BOARDS.map(
    ([k, l]) =>
      `<button data-board="${k}" class="${state.board === k ? "on" : ""}">${k === "score" ? l : `Time to ${l}`}</button>`,
  ).join("")}</div>`;
  const canFriends = me.loggedIn;
  const tog = canFriends
    ? `<label class="tog"><input type="checkbox" data-friends ${state.friends ? "checked" : ""}> Friends only (your Podsta friends)</label>`
    : "";
  let rows: { rank: number; subject: string; displayName: string; value: number }[] = [];
  let failed = false;
  try {
    const friends =
      state.friends && me.friends ? [...me.friends.map((f) => f.webId), me.webId ?? ""] : undefined;
    const r = await fetch("./lb/boards", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mode, period, board: state.board, friends }),
    });
    if (!r.ok) throw new Error(String(r.status));
    rows = ((await r.json()) as { rows: typeof rows }).rows;
  } catch {
    failed = true;
  }
  const value = (v: number) => (state.board === "score" ? pts(v) : fmt(v));
  const list = failed
    ? `<div class="empty">The leaderboard can't be reached right now.</div>`
    : rows.length
      ? `<ol>${rows
          .map(
            (r) =>
              `<li class="${r.subject === me.webId ? "me" : ""}"><span class="n">${r.rank}</span><span class="who">${esc(r.displayName)}</span><span class="v">${value(r.value)}</span></li>`,
          )
          .join("")}</ol>`
      : `<div class="empty">No published times yet${state.friends ? " from your friends" : ""}. Play ${mode === "daily" ? "today's Daily Dash" : "this week's Weekly Gauntlet"} and publish yours.</div>`;
  return `${chips}<div class="sub">${mode === "daily" ? "Today" : "This week"} · ${period} · times from the first piece placed, checked by the game server</div>${tog}${list}`;
}

async function mine(me: Me): Promise<string> {
  if (!me.loggedIn)
    return `<div class="empty">Log in with your Solid pod (gear menu) to keep your ranked times and publish them.</div>`;
  let results: {
    mode: BoardMode;
    period: string;
    score: number;
    splits: { points: number; ms: number }[];
    published: boolean;
  }[] = [];
  try {
    const r = await fetch("./api/results");
    results = r.ok ? ((await r.json()) as { results: typeof results }).results : [];
  } catch {
    // shown as empty
  }
  const note = me.canPublish
    ? `<div class="sub">Your best for each day or week, signed by the game server and kept in your pod. Publishing copies it to your pod's public folder for the leaderboard; unpublishing removes it, and the leaderboard drops it.</div>`
    : `<div class="sub">Players under 13 can't publish to the public leaderboard. Your times and splits are still saved in your pod.</div>`;
  if (!results.length)
    return `${note}<div class="empty">No ranked results yet. Play a Daily Dash or Weekly Gauntlet.</div>`;
  return `${note}<ol class="mine">${results
    .map((r) => {
      const name = r.mode === "daily" ? "Daily Dash" : "Weekly Gauntlet";
      const splits = r.splits.map((s) => `${pts(s.points)} in ${fmt(s.ms)}`).join(" · ");
      const btn = me.canPublish
        ? `<button data-pub="${r.mode}|${esc(r.period)}|${r.published ? 1 : 0}" class="${r.published ? "on" : ""}">${r.published ? "Unpublish" : "Publish"}</button>`
        : "";
      return `<li><span class="who">${name} · ${esc(r.period)}<br><small>${pts(r.score)} points${splits ? ` · ${splits}` : ""}</small></span>${btn}</li>`;
    })
    .join("")}</ol>`;
}
