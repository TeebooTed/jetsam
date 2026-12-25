// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { BrowserWindow, Menu, app, dialog, ipcMain, protocol, session, shell } from "electron";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Library, contentType, readCatalog, resolveInside } from "./library.mjs";
import { REPO, releasePage } from "./releases.mjs";
import { Updates } from "./updates.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const gamesDir = join(here, "games");
const catalog = readCatalog(gamesDir);

// Tests point this at an empty folder so they never touch a real library.
if (process.env.JETSAM_USER_DATA) app.setPath("userData", process.env.JETSAM_USER_DATA);

/** Pages come from files inside the app under their own scheme: jetsam://launcher, jetsam://popblock… */
protocol.registerSchemesAsPrivileged([
  {
    scheme: "jetsam",
    privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true },
  },
]);

let library;
let updates;
let launcher = null;
const gameWindows = new Map();

/** Serve one folder to one session, and keep that session off the network. */
function serve(ses, host, root) {
  ses.protocol.handle("jetsam", async (request) => {
    const url = new URL(request.url);
    if (url.host !== host) return new Response("Not found", { status: 404 });
    // Games ask these for their online services, which this version doesn't include.
    if (/^\/(api|auth|lb|ws)(\/|$)/.test(url.pathname))
      return Response.json({ error: "offline" }, { status: 503 });
    const file = resolveInside(root, url.pathname);
    if (!file) return new Response("Not found", { status: 404 });
    try {
      return new Response(await readFile(file), { headers: { "content-type": contentType(file) } });
    } catch {
      return new Response("Not found", { status: 404 });
    }
  });
  // The spell checker would download a dictionary from the internet.
  ses.setSpellCheckerEnabled(false);
  ses.webRequest.onBeforeRequest(
    { urls: ["http://*/*", "https://*/*", "ws://*/*", "wss://*/*"] },
    (_details, done) => done({ cancel: true }),
  );
  const allowed = new Set(["pointerLock", "fullscreen", "clipboard-sanitized-write"]);
  ses.setPermissionRequestHandler((_wc, permission, done) => done(allowed.has(permission)));
  ses.setPermissionCheckHandler((_wc, permission) => allowed.has(permission));
}

/** Pages stay on their own address; web links open in the player's browser. */
function fence(win, host) {
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) void shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (e) => {
    const url = new URL(e.url);
    if (url.protocol !== "jetsam:" || url.host !== host) e.preventDefault();
  });
  win.webContents.on("before-input-event", (e, input) => {
    if (input.type === "keyDown" && input.key === "F11") {
      win.setFullScreen(!win.isFullScreen());
      e.preventDefault();
    }
  });
}

const webPreferences = { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false };

function openLauncher() {
  launcher = new BrowserWindow({
    width: 1120,
    height: 760,
    minWidth: 420,
    minHeight: 520,
    title: "Jetsam",
    backgroundColor: "#05070D",
    icon: join(here, "ui", "icon.png"),
    webPreferences: { ...webPreferences, preload: join(here, "preload.cjs") },
  });
  fence(launcher, "launcher");
  launcher.on("closed", () => (launcher = null));
  void launcher.loadURL("jetsam://launcher/");
}

const gameSession = (id) => session.fromPartition(`persist:game-${id}`);
const served = new Set();

function play(id) {
  const game = catalog.find((g) => g.id === id);
  if (!game || !library.has(id)) return;
  const open = gameWindows.get(id);
  if (open) return open.focus();
  const ses = gameSession(id);
  if (!served.has(id)) {
    serve(ses, id, join(gamesDir, id));
    served.add(id);
  }
  // Game pages get no preload: they can't reach the launcher or the computer.
  const win = new BrowserWindow({
    width: game.window[0],
    height: game.window[1],
    title: game.name,
    backgroundColor: "#000000",
    icon: join(here, "ui", "icon.png"),
    webPreferences: { ...webPreferences, session: ses },
  });
  win.on("page-title-updated", (e) => e.preventDefault());
  // Some games ask "leave?" on close; closing the window always closes it.
  win.webContents.on("will-prevent-unload", (e) => e.preventDefault());
  fence(win, id);
  gameWindows.set(id, win);
  launcher?.hide();
  win.on("closed", () => {
    gameWindows.delete(id);
    if (gameWindows.size === 0) {
      if (launcher) launcher.show();
      else openLauncher();
    }
  });
  void win.loadURL(`jetsam://${id}/`);
}

const state = () => ({
  version: app.getVersion(),
  firstRun: library.added === null,
  update: updates.state(),
  games: catalog.map((g) => ({ ...g, added: library.has(g.id) })),
});

// Tests stand in for GitHub with a server on this computer. Nothing else is accepted.
const testServer = /^http:\/\/127\.0\.0\.1:\d+$/.exec(process.env.JETSAM_UPDATE_SERVER ?? "")?.[0];

/**
 * Windows installs and the Linux AppImage can replace themselves. A Mac only lets signed apps do
 * that, and a .deb needs the computer's password, so there the player runs the new installer.
 */
const replacesItself = app.isPackaged && (process.platform === "win32" || (process.platform === "linux" && !!process.env.APPIMAGE));
let updater = null;
async function fetchUpdate(onPercent) {
  if (!updater) {
    updater = (await import("electron-updater")).default.autoUpdater;
    updater.autoDownload = false;
    // Every release uses the same file names, so there's no older copy on GitHub to compare with.
    updater.disableDifferentialDownload = true;
    // Failures are also thrown; without a listener this event would crash the app.
    updater.on("error", () => {});
    if (testServer) updater.setFeedURL({ provider: "generic", url: testServer });
  }
  updater.removeAllListeners("download-progress");
  updater.on("download-progress", (p) => onPercent(p.percent));
  // Look again now: a newer version may have come out since the notice appeared.
  const found = await updater.checkForUpdates();
  if (!found?.isUpdateAvailable) throw new Error("the release has no update for this system");
  await updater.downloadUpdate(); // checks the file against the release's checksum
}
function installUpdate() {
  app.releaseSingleInstanceLock(); // the new version can start before this one has gone
  updater.quitAndInstall(true, true);
}

/** Only the launcher page may call these. */
function handle(name, fn) {
  ipcMain.handle(name, async (e, ...args) => {
    if (!launcher || e.sender !== launcher.webContents) throw new Error("not allowed");
    return fn(...args);
  });
}
handle("state", state);
handle("add", (ids) => {
  if (Array.isArray(ids)) library.add(ids);
  void updates.check(); // the first run waits until the player has seen the setting
  return state();
});
handle("play", (id) => play(id));
handle("remove", async (id) => {
  const game = catalog.find((g) => g.id === id);
  if (!game || !library.has(id)) return state();
  const { response } = await dialog.showMessageBox(launcher, {
    type: "question",
    message: `Remove ${game.name} from your games?`,
    detail: game.saves
      ? "You can keep your progress on this computer in case you add it again."
      : "You can add it again any time.",
    buttons: game.saves
      ? ["Remove, keep progress", "Remove and delete progress", "Cancel"]
      : ["Remove", "Cancel"],
    defaultId: 0,
    cancelId: game.saves ? 2 : 1,
  });
  if (response === (game.saves ? 2 : 1)) return state();
  if (game.saves && response === 1) await gameSession(id).clearStorageData();
  library.remove(id);
  return state();
});
handle("updates-on", (on) => {
  void updates.turn(on === true);
  return state();
});
handle("update", async () => {
  const { available, phase, installs } = updates.state();
  if (phase === "ready") return installUpdate();
  if (!available) return;
  if (!installs || phase === "failed") return shell.openExternal(releasePage(available));
  // Don't close a game that was opened while this was downloading.
  if ((await updates.download()) && gameWindows.size === 0) installUpdate();
});
handle("whats-new", () => shell.openExternal(updates.state().available ? releasePage(updates.state().available) : `${REPO}/releases`));

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on("second-instance", () => {
    const win = [...gameWindows.values()][0] ?? launcher;
    if (win?.isMinimized()) win.restore();
    win?.focus();
  });
  app.on("window-all-closed", () => app.quit());
  // Not awaited at the top level: Electron is only ready once this file has finished loading.
  void app.whenReady().then(() => {
    if (process.platform !== "darwin") Menu.setApplicationMenu(null);
    library = new Library(join(app.getPath("userData"), "library.json"), catalog);
    // The launcher's own pages stay off the network, so this one question goes through a session of its own.
    const github = session.fromPartition("updates");
    updates = new Updates({
      file: join(app.getPath("userData"), "updates.json"),
      version: app.getVersion(),
      fetchFn: (url, options) => github.fetch(url, options),
      url: testServer && `${testServer}/latest`,
      install: replacesItself ? fetchUpdate : null,
      onChange: () => launcher?.webContents.send("update", updates.state()),
    });
    serve(session.defaultSession, "launcher", join(here, "ui"));
    openLauncher();
    if (library.added !== null) void updates.check();
    setInterval(() => library.added !== null && void updates.check(), 3600_000);
  });
}
