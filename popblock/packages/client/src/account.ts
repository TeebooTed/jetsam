// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * The player's account (step 5): log in with Solid, the age question, and what's in their pod.
 * The game server does the Solid login and keeps the session; this side only asks it. Guests play
 * fully without logging in; their bests stay in this browser and nothing reaches a pod.
 */

export type AgeBracket = "under-13" | "13+" | "18+";

export interface Me {
  loggedIn: boolean;
  webId?: string;
  name?: string;
  age?: AgeBracket | null;
  needsAge?: boolean;
  canPublish?: boolean;
  status?: { kind: "loaded" | "new" | "rejected" | "pending" | "revoked"; reason?: string };
  save?: {
    best: Record<"classic" | "daily" | "weekly", number>;
    bestSplits: Record<"classic" | "daily" | "weekly", Record<string, number>>;
    dailyDays: string[];
  } | null;
  settings?: {
    sound: boolean;
    haptics: boolean;
    reducedMotion: boolean;
    startLook: string;
    importFriends: boolean;
  } | null;
  looks?: string[];
  friends?: { webId: string; name: string | null }[] | null;
  signed?: unknown;
  notice?: string | null;
  dev?: boolean;
}

export async function fetchMe(): Promise<Me> {
  try {
    const r = await fetch("./api/me", { cache: "no-store" });
    return r.ok ? ((await r.json()) as Me) : { loggedIn: false };
  } catch {
    return { loggedIn: false };
  }
}

export async function post<T = Me>(path: string, body: unknown = {}): Promise<T | null> {
  try {
    const r = await fetch(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
}

export async function providers(): Promise<{ name: string; issuer: string }[]> {
  try {
    const r = await fetch("./auth/providers");
    return r.ok
      ? ((await r.json()) as { providers: { name: string; issuer: string }[] }).providers
      : [];
  } catch {
    return [];
  }
}

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

const CSS = `
.pb-modal { position: fixed; inset: 0; z-index: 30; background: rgba(4,10,14,.72); display: flex; align-items: center;
  justify-content: center; font: 600 15px ui-rounded, system-ui, sans-serif; color: #e8fbf6; padding: 16px; }
.pb-modal .card { background: #13303b; border: 2px solid #5fd3c6; border-radius: 18px; padding: 20px; width: min(340px, 100%); }
.pb-modal h2 { margin: 0 0 6px; font-size: 21px; }
.pb-modal p { margin: 0 0 14px; color: #bcd8d2; font-weight: 500; line-height: 1.4; }
.pb-btn { display: block; width: 100%; margin-top: 8px; padding: 12px; border-radius: 12px; border: 0; cursor: pointer;
  font: 800 16px ui-rounded, system-ui, sans-serif; background: #5fd3c6; color: #0b1a22; }
.pb-btn.alt { background: rgba(255,255,255,.08); color: #e8fbf6; }
.pb-acct { padding: 4px 0 10px; border-bottom: 1px solid rgba(255,255,255,.1); margin-bottom: 4px; }
.pb-acct .who { font-size: 15px; } .pb-acct .st { font-size: 13px; color: #a9cbc4; margin-top: 2px; }
.pb-acct .st.warn { color: #ffd66b; } .pb-acct .st.bad { color: #ff9a8a; }
.pb-acct a { color: inherit; }
.pb-acct .row { display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap; }
.pb-acct .row button, .pb-acct input { flex: 1 1 auto; padding: 9px 10px; border-radius: 10px; border: 0; cursor: pointer;
  font: 700 14px ui-rounded, system-ui, sans-serif; background: #5fd3c6; color: #0b1a22; min-width: 0; }
.pb-acct .row button.alt { background: rgba(255,255,255,.1); color: #e8fbf6; }
.pb-acct input { background: #0b1a22; color: #e8fbf6; border: 1px solid #2a4a55; cursor: text; font-weight: 500; font-size: 16px; }
.pb-banner { position: fixed; left: 50%; transform: translateX(-50%); bottom: max(10px, env(safe-area-inset-bottom)); z-index: 20;
  background: #3a2f12; color: #ffe7a8; border: 1px solid #ffd66b; border-radius: 12px; padding: 8px 12px;
  font: 700 13px ui-rounded, system-ui, sans-serif; display: flex; gap: 10px; align-items: center; max-width: calc(100vw - 24px); }
.pb-banner button { border: 0; border-radius: 8px; padding: 6px 10px; font: inherit; cursor: pointer; background: #ffd66b; color: #241c05; }
`;
let styled = false;
function style(): void {
  if (styled) return;
  styled = true;
  const s = document.createElement("style");
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** A modal card with buttons; resolves with the chosen button's value. */
export function ask(
  title: string,
  text: string,
  buttons: { label: string; value: string; alt?: boolean }[],
): Promise<string> {
  style();
  return new Promise((resolve) => {
    const m = document.createElement("div");
    m.className = "pb-modal";
    m.innerHTML = `<div class="card" role="dialog" aria-modal="true"><h2>${esc(title)}</h2><p>${esc(text)}</p>${buttons
      .map(
        (b) =>
          `<button class="pb-btn${b.alt ? " alt" : ""}" data-v="${esc(b.value)}">${esc(b.label)}</button>`,
      )
      .join("")}</div>`;
    m.addEventListener("click", (e) => {
      const v = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-v]")?.dataset.v;
      if (v === undefined) return;
      m.remove();
      resolve(v);
    });
    document.body.appendChild(m);
  });
}

/** Age gate (jetsam-platform.md › Login and load flow, step 6). Every bracket can play. */
export async function askAge(): Promise<AgeBracket> {
  return (await ask(
    "How old are you?",
    "Your answer is saved in your own pod, not on our servers. Everyone can play; players under 13 can't publish times to the public leaderboard.",
    [
      { label: "Under 13", value: "under-13", alt: true },
      { label: "13 to 17", value: "13+", alt: true },
      { label: "18 or over", value: "18+" },
    ],
  )) as AgeBracket;
}

/** Inside a Jetsam hub, its page on what a pod is and how to make one. */
const POD_HELP = location.pathname.startsWith("/play/")
  ? ` <a href="/solid/">What's a pod?</a>`
  : "";

/** Ways to log in, or why there aren't any: pod servers only take logins from https or localhost. */
function loginHtml(provs: { name: string; issuer: string }[]): string {
  if (!window.isSecureContext)
    return `<div class="st">Pods need a secure address, and this page was opened over plain http. Your progress stays in this browser.${POD_HELP}</div>`;
  const first = provs[0]
    ? `<div class="st"><b>No pod yet?</b> ${provs[1] ? "Choose where yours will live" : `Press ${esc(provs[0].name)}`}, then Sign up there.${POD_HELP}</div>`
    : POD_HELP && `<div class="st">${POD_HELP}</div>`;
  return `<div class="row">${provs
    .map((p) => `<button data-login="${esc(p.issuer)}">Log in: ${esc(p.name)}</button>`)
    .join("")}</div>
    ${first}
    <div class="row"><input id="pb-webid" type="url" placeholder="Or your WebID" autocomplete="url"><button class="alt" data-login-webid>Go</button></div>`;
}

/** The account section at the top of the settings panel. */
export function accountHtml(me: Me, provs: { name: string; issuer: string }[]): string {
  style();
  if (!me.loggedIn)
    return `<div class="pb-acct"><div class="who">Playing as a guest</div>
      <div class="st">Log in with your Solid pod to keep your bests, unlocks and ranked times. What you earn as a guest stays in this browser and doesn't move over.</div>
      ${loginHtml(provs)}</div>`;
  const st = me.status?.kind;
  const line =
    st === "loaded" || st === "new"
      ? `<div class="st">✓ Saved to your pod</div>`
      : st === "pending"
        ? `<div class="st warn">Not backed up yet: your pod can't be reached. Retrying.</div>`
        : st === "revoked"
          ? `<div class="st bad">PopBlock can't write to your pod any more. Log in again to keep saving.</div>`
          : `<div class="st bad">Your save couldn't be verified, so it wasn't loaded.</div>`;
  return `<div class="pb-acct"><div class="who">${esc(me.name ?? "Player")}</div>${line}
    <div class="row"><button class="alt" data-results>My ranked results</button><button class="alt" data-logout>Log out</button></div></div>`;
}
