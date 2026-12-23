// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// /status/: what this port is running. Counts only.
const $ = (s) => document.querySelector(s);
const MODE = { ffa: "Free-for-all", team: "Team battle", survival: "Survival" };
const MAP = { tide_flats: "Tide Flats", wreck_yard: "Wreck Yard", basalt_ridge: "Basalt Ridge" };

function ago(s) {
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))} min`;
  if (s < 172_800) return `${Math.round(s / 3600)} h`;
  return `${Math.round(s / 86_400)} days`;
}
async function refresh() {
  let port;
  try {
    const res = await fetch("/port.json", { cache: "no-store" });
    if (!res.ok) throw new Error();
    port = await res.json();
  } catch {
    $("#status-note").textContent = "The port isn't answering.";
    return;
  }
  const { steelmerc, games } = port;
  const added = games.some((g) => g.id === "steelmerc");
  $("#status-name").textContent = port.name;
  $("#status-up").textContent = ago(port.uptimeSeconds);
  $("#status-games").textContent = games.length;
  $("#status-pilots").textContent = steelmerc.pilots;
  $("#status-matches").replaceChildren(
    ...steelmerc.matches.map((m) =>
      Object.assign(document.createElement("li"), {
        textContent: `${MODE[m.mode] ?? m.mode} on ${MAP[m.map] ?? m.map}: ${m.pilots} pilot${m.pilots === 1 ? "" : "s"}${m.phase === "lobby" ? ", waiting to start" : ""}`,
      }),
    ),
  );
  $("#status-note").textContent = !added
    ? "Steelmerc isn't on this port, so there are no online matches."
    : !steelmerc.online
      ? "Steelmerc's match server is starting."
      : steelmerc.matches.length
        ? ""
        : "No matches right now. Start one, then share this port's address.";
}
void refresh();
setInterval(() => document.hidden || void refresh(), 5000);
