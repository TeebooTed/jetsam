// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { newPartyCode, parsePartyCode } from "@steelmerc/shared";

/** The party code for online matches; "" is public matchmaking. Lasts for this tab only. */
let code = parsePartyCode(new URLSearchParams(location.search).get("party"));
if (!code) {
  try {
    code = parsePartyCode(sessionStorage.getItem("steelmerc.party"));
  } catch {
    /* storage blocked */
  }
}
function set(v: string): void {
  code = v;
  try {
    sessionStorage.setItem("steelmerc.party", v);
  } catch {
    /* storage blocked */
  }
}
set(code);

export const partyCode = (): string => code;

/** Party controls for the online modes: start one, join with a code, copy the invite, leave. */
export function partyPanel(): HTMLElement {
  const el = document.createElement("div");
  el.className = "party";
  const render = (note = "") => {
    el.innerHTML = code
      ? `<div class="label">Party</div><div class="party-row"><b class="code">${code}</b>
          <button data-p="copy">Copy invite link</button><button data-p="leave">Leave party</button></div>
          <p class="note">${note || "Friends who use this code, the same mode and the same map land in your match. In team battle you share a side against CPUs."}</p>`
      : `<div class="label">Party</div><div class="party-row"><button data-p="new">Start a party</button>
          <input maxlength="5" placeholder="CODE" aria-label="Party code" /><button data-p="join">Join</button></div>
          <p class="note">${note}</p>`;
  };
  el.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest("button");
    if (!b) return;
    e.stopPropagation();
    if (b.dataset.p === "new") set(newPartyCode(Math.random));
    if (b.dataset.p === "leave") set("");
    if (b.dataset.p === "join") {
      const c = parsePartyCode(el.querySelector("input")!.value);
      if (!c) return render("That isn't a party code. Codes are 5 letters and numbers.");
      set(c);
    }
    if (b.dataset.p === "copy") {
      const link = `${location.origin}${location.pathname}?party=${code}`;
      navigator.clipboard.writeText(link).then(
        () => render("Invite link copied."),
        () => render(link),
      );
      return;
    }
    render();
  });
  render();
  return el;
}
