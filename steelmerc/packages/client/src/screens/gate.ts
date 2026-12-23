// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { api, type PlayerView } from "../api";

function card(root: HTMLElement, html: string): HTMLDivElement {
  const el = document.createElement("div");
  el.className = "overlay menu";
  el.innerHTML = `<div class="card">${html}</div>`;
  root.appendChild(el);
  return el;
}

const LOGIN_ERRORS: Record<string, string> = {
  no_issuer: "Couldn't find an identity provider for that WebID.",
  issuer_not_allowed:
    "That provider isn't allowed in this build. Dev builds only use the local test pod.",
  login_failed: "Login failed. Please try again.",
  not_logged_in: "Login was cancelled.",
  no_session: "Your login session expired. Please try again.",
};

/** Step 1 of the login flow: pick a pod provider or enter your own WebID. Or play as a guest. */
export async function showLogin(root: HTMLElement): Promise<"guest"> {
  const providers = await api.providers().catch(() => null);
  const err = new URLSearchParams(location.search).get("login_error");
  return new Promise((resolve) => {
    // Pod servers only take logins from https or localhost.
    const canLogIn = providers && window.isSecureContext;
    const help = import.meta.env.BASE_URL === "/" ? "" : ` <a href="/solid/">What's a pod?</a>`;
    const list = canLogIn
      ? providers
          .map(
            (p) =>
              `<button data-issuer="${p.issuer}"><b>Log in with Solid</b><span>${p.name} · ${p.issuer}</span></button>`,
          )
          .join("")
      : providers
        ? `<p class="label">Pods need a secure address, and this page was opened over plain http, so you can only play as a guest.${help}</p>`
        : `<p class="label">The Steelmerc server isn't reachable, so you can only play as a guest.</p>`;
    const el = card(
      root,
      `<h1>STEELMERC</h1>
      <div class="label">Your hangar lives in your own Solid Pod. Steelmerc keeps nothing.</div>
      ${err ? `<p class="error">${LOGIN_ERRORS[err] ?? "Login failed."}</p>` : ""}
      <div class="choices one">${list}</div>
      ${canLogIn && providers[0] ? `<p class="label">No pod yet? ${providers[1] ? "Choose where yours will live" : "Press the button above"}, then Sign up there.${help}</p>` : ""}
      ${canLogIn ? `<form class="webid"><input name="webId" placeholder="…or your WebID, e.g. https://pods.example.com/you/profile/card#me" /><button type="submit">Go</button></form>` : ""}
      <button class="guest">Play as guest (nothing is saved)</button>`,
    );
    el.addEventListener("click", (e) => {
      const b = (e.target as HTMLElement).closest("button");
      if (!b) return;
      if (b.dataset.issuer)
        location.href = `/auth/login?issuer=${encodeURIComponent(b.dataset.issuer)}`;
      if (b.classList.contains("guest")) {
        el.remove();
        resolve("guest");
      }
    });
    el.querySelector("form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const webId = (el.querySelector("input[name=webId]") as HTMLInputElement).value.trim();
      if (webId) location.href = `/auth/login?webId=${encodeURIComponent(webId)}`;
    });
  });
}

/** Step 6: age gate. Required before play; written to the player's pod. */
export function showAgeGate(root: HTMLElement): Promise<PlayerView> {
  return new Promise((resolve) => {
    const el = card(
      root,
      `<h1>BEFORE YOU PLAY</h1>
      <p>Steelmerc needs your age bracket. It's saved in your own pod (<code>player.ttl</code>), and other Jetsam games can read it.</p>
      <div class="choices">
        <button data-b="13+"><b>13 to 17</b></button>
        <button data-b="18+"><b>18 or older</b></button>
        <button data-b="under-13"><b>Under 13</b></button>
      </div>`,
    );
    el.addEventListener("click", async (e) => {
      const b = (e.target as HTMLElement).closest("button");
      if (!b?.dataset.b) return;
      const view = await api.age(b.dataset.b);
      el.remove();
      resolve(view);
    });
  });
}

export function showBlocked(root: HTMLElement): void {
  card(
    root,
    `<h1>SORRY</h1><p>Steelmerc is for players 13 and older.</p><button class="logout">Log out</button>`,
  ).addEventListener("click", async (e) => {
    if ((e.target as HTMLElement).closest(".logout")) {
      await api.logout();
      location.href = import.meta.env.BASE_URL;
    }
  });
}

const REASONS: Record<string, string> = {
  bad_signature: "its signature doesn't match. It may have been edited by hand",
  wrong_subject: "it belongs to a different player",
  stale_seq: "it's older than a save this server has already seen (a rollback)",
  wrong_issuer: "it wasn't issued by Steelmerc",
  unknown_schema: "it's from a newer version of Steelmerc",
  bad_payload: "its contents are damaged",
  not_json: "it isn't readable",
};

/** Step 8: a save that fails verification is never loaded; offer a fresh start. */
export function showRejected(root: HTMLElement, reason: string): Promise<PlayerView> {
  return new Promise((resolve) => {
    const el = card(
      root,
      `<h1>SAVE REJECTED</h1>
      <p>The Steelmerc save in your pod couldn't be loaded because ${REASONS[reason] ?? reason}.</p>
      <p class="label">Starting fresh writes a new signed save over it. Your old file stays readable in your pod's history only if your provider keeps versions.</p>
      <div class="choices"><button class="fresh"><b>Start fresh</b><span>One Gull, no commendations</span></button><button class="logout"><b>Log out</b></button></div>`,
    );
    el.addEventListener("click", async (e) => {
      const b = (e.target as HTMLElement).closest("button");
      if (!b) return;
      if (b.classList.contains("logout")) {
        await api.logout();
        location.href = import.meta.env.BASE_URL;
        return;
      }
      if (b.classList.contains("fresh")) {
        const view = await api.freshStart();
        el.remove();
        resolve(view);
      }
    });
  });
}
