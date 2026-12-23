// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { esc, post, toast, type Me } from "./account";

/**
 * Daily Alley boards (step 7): the farthest and the highest-scoring runs on each day's track, from
 * results players chose to publish. The leaderboard service reads each one from the player's pod
 * and checks the game server's signature. Logged-in players also see their own signed results here
 * and publish or unpublish each one; unpublished ones leave the board within hours.
 */

interface Row {
  rank: number;
  subject: string;
  displayName: string;
  value: number;
}
interface MyResult {
  period: string;
  score: number;
  distance: number;
  published: boolean;
}

const CSS = `
.boards { position: fixed; inset: 0; z-index: 8; background: #080a14; color: #eef; overflow-y: auto;
  font: 600 15px ui-rounded, system-ui, sans-serif; padding: max(14px, env(safe-area-inset-top)) 14px 24px; }
.boards .w { max-width: 520px; margin: 0 auto; }
.boards .top { display: flex; justify-content: space-between; align-items: center; }
.boards h2 { margin: 0; font-size: 26px; color: #ffd23d; }
.boards .x { border: 0; background: rgba(255,255,255,.1); color: #fff; width: 42px; height: 42px; border-radius: 12px; font-size: 18px; cursor: pointer; }
.boards .tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 12px 0 8px; }
.boards .tabs button, .boards select { border: 0; border-radius: 10px; padding: 10px 12px; min-height: 42px; font: 700 14px ui-rounded, system-ui, sans-serif;
  background: rgba(255,255,255,.08); color: #ccd; cursor: pointer; }
.boards .tabs button.on { background: #ffd23d; color: #2a1606; }
.boards table { width: 100%; border-collapse: collapse; margin-top: 6px; }
.boards td { padding: 9px 6px; border-bottom: 1px solid rgba(255,255,255,.07); }
.boards td.n { width: 36px; color: #9aa3c2; text-align: right; }
.boards td.v { text-align: right; font-variant-numeric: tabular-nums; }
.boards tr.me td { color: #ffd23d; }
.boards .empty, .boards .note { color: #9aa3c2; font-weight: 500; margin: 14px 2px; line-height: 1.45; }
.boards .res { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 10px; align-items: center;
  background: rgba(255,255,255,.06); border-radius: 12px; padding: 10px; margin-bottom: 8px; }
.boards .res small { display: block; color: #9aa3c2; font-weight: 500; }
.boards .act { border: 0; border-radius: 10px; padding: 10px 14px; min-height: 42px; font: 800 14px ui-rounded, system-ui, sans-serif; cursor: pointer;
  background: #ffd23d; color: #2a1606; }
.boards .act.alt { background: rgba(255,255,255,.12); color: #eef; }
`;
let styled = false;

const today = () => new Date().toISOString().slice(0, 10);

export function openBoards(me: Me): void {
  if (!styled) {
    const s = document.createElement("style");
    s.textContent = CSS;
    document.head.appendChild(s);
    styled = true;
  }
  let tab: "boards" | "mine" = "boards";
  let board: "distance" | "score" = "distance";
  let who: "all" | "friends" = "all";
  let period = today();
  let periods: string[] = [today()];
  let rows: Row[] | null = null;
  let mine: MyResult[] | null = null;
  let note = "";

  const el = document.createElement("div");
  el.className = "boards";
  for (const ev of ["touchstart", "touchend", "mousedown"])
    el.addEventListener(ev, (e) => e.stopPropagation());
  document.body.appendChild(el);

  const loadBoard = async () => {
    rows = null;
    note = "";
    render();
    try {
      const friends = who === "friends" ? (me.friends ?? []).map((f) => f.webId) : undefined;
      const q = { period, board };
      const r = friends
        ? await fetch("./lb/boards", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ ...q, friends }),
          })
        : await fetch(`./lb/boards?${new URLSearchParams(q)}`);
      rows = r.ok ? ((await r.json()) as { rows: Row[] }).rows : [];
      if (!r.ok) note = "The leaderboard can't be reached right now.";
    } catch {
      rows = [];
      note = "The leaderboard can't be reached right now.";
    }
    render();
  };
  const loadMine = async () => {
    mine = null;
    render();
    try {
      const r = await fetch("./api/results", { cache: "no-store" });
      mine = r.ok ? ((await r.json()) as { results: MyResult[] }).results : [];
    } catch {
      mine = [];
    }
    render();
  };

  const render = () => {
    let body = "";
    if (tab === "boards") {
      const unit = board === "distance" ? " m" : "";
      body = `<div class="tabs">
          <button data-board="distance" class="${board === "distance" ? "on" : ""}">Farthest</button>
          <button data-board="score" class="${board === "score" ? "on" : ""}">Top score</button>
          ${me.loggedIn ? `<button data-who="${who === "all" ? "friends" : "all"}">${who === "all" ? "Everyone" : "Friends"}</button>` : ""}
          <select data-period aria-label="Day">${periods
            .map((p) => `<option ${p === period ? "selected" : ""}>${p}</option>`)
            .join("")}</select></div>`;
      if (rows === null) body += `<div class="empty">Loading…</div>`;
      else if (!rows.length)
        body += `<div class="empty">${note || (who === "friends" ? (me.friends ? "None of your friends have published a run for this day." : 'Turn on "Friends on the boards" in ⚙ to see your friends from your pod.') : "Nobody has published a run for this day yet. Be the first!")}</div>`;
      else
        body += `<table>${rows
          .map(
            (r) =>
              `<tr class="${r.subject === me.webId ? "me" : ""}"><td class="n">${r.rank}</td><td>${esc(r.displayName)}</td><td class="v">${Math.floor(r.value).toLocaleString("en-US")}${unit}</td></tr>`,
          )
          .join("")}</table>`;
      body += `<div class="note">Only runs players chose to publish. Play the Daily Alley and publish your best from "My results".</div>`;
    } else if (mine === null) body = `<div class="empty">Loading…</div>`;
    else if (!mine.length)
      body = `<div class="empty">No Daily Alley results yet. Your best run each day is signed and kept in your pod.</div>`;
    else
      body =
        mine
          .map(
            (m) =>
              `<div class="res"><div>${m.period}<small>${Math.floor(m.distance).toLocaleString("en-US")} m · ${Math.floor(m.score).toLocaleString("en-US")} pts${m.published ? " · on the leaderboard" : ""}</small></div>${
                m.published
                  ? `<button class="act alt" data-unpub="${m.period}">Unpublish</button>`
                  : me.canPublish
                    ? `<button class="act" data-pub="${m.period}">Publish</button>`
                    : ""
              }</div>`,
          )
          .join("") +
        (me.canPublish
          ? ""
          : `<div class="note">Players under 13 can't publish to the public leaderboard.</div>`);
    el.innerHTML = `<div class="w"><div class="top"><h2>Daily Alley</h2><button class="x" aria-label="Close">✕</button></div>
      ${me.loggedIn ? `<div class="tabs"><button data-tab="boards" class="${tab === "boards" ? "on" : ""}">Leaderboard</button><button data-tab="mine" class="${tab === "mine" ? "on" : ""}">My results</button></div>` : ""}
      ${body}</div>`;
  };

  el.addEventListener("change", (e) => {
    const s = e.target as HTMLSelectElement;
    if (s.dataset.period === undefined) return;
    period = s.value;
    void loadBoard();
  });
  el.addEventListener("click", async (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("button");
    if (!b) return;
    if (b.classList.contains("x")) return el.remove();
    if (b.dataset.tab) {
      tab = b.dataset.tab as typeof tab;
      return tab === "mine" ? void loadMine() : void loadBoard();
    }
    if (b.dataset.board) {
      board = b.dataset.board as typeof board;
      return void loadBoard();
    }
    if (b.dataset.who) {
      who = b.dataset.who as typeof who;
      return void loadBoard();
    }
    if (b.dataset.pub || b.dataset.unpub) {
      (b as HTMLButtonElement).disabled = true;
      const pub = !!b.dataset.pub;
      const r = await post<{ ok?: boolean; error?: string }>(
        pub ? "./api/publish" : "./api/unpublish",
        {
          period: b.dataset.pub ?? b.dataset.unpub,
        },
      );
      if (!r?.ok)
        toast(
          r?.error === "under_13"
            ? "Players under 13 can't publish."
            : "That didn't work. Try again.",
        );
      else toast(pub ? "Published to the leaderboard" : "Taken off the leaderboard");
      return void loadMine();
    }
  });

  render();
  void (async () => {
    try {
      const r = await fetch("./lb/periods");
      if (r.ok) {
        const got = ((await r.json()) as { periods: string[] }).periods;
        periods = [...new Set([today(), ...got])].sort().reverse();
      }
    } catch {
      /* today only */
    }
    await loadBoard();
  })();
}
