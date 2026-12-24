// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Alley Runner service worker: offline play once the game has been opened online.
// The game (page, scripts, icon) is cached as it loads. The server, login and leaderboard are
// never cached: they need the network, and the game falls back to guest Endless runs without them.
const CACHE = "alleyrunner-v2";
const SKIP = ["/api/", "/auth/", "/ws", "/lb/"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(["./", "./index.html", "./manifest.webmanifest", "./icon.svg"])),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (
    e.request.method !== "GET" ||
    url.origin !== location.origin ||
    SKIP.some((p) => url.pathname.includes(p))
  )
    return;
  // The page: network first (so updates arrive), the cached copy when offline.
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          // Never keep an error page (the game was removed from the port, say) as the offline copy.
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html")),
    );
    return;
  }
  // Scripts and other files: hashed names never change, so the cache first.
  e.respondWith(
    caches.match(e.request).then(
      (hit) =>
        hit ??
        fetch(e.request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
          }
          return res;
        }),
    ),
  );
});
