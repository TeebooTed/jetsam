// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Connect a Solid pod from the browser and read or write game saves in it.
// Nothing here talks to a Jetsam server: requests go from the player's browser to their own pod.
import { SessionCore } from "@uvdsl/solid-oidc-client-browser/core";
import { Parser } from "n3";
import { REMEMBER, remembered } from "./remember.js";

const RDF_TYPE = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type";
const PIM = "http://www.w3.org/ns/pim/space#";
const SOLID = "http://www.w3.org/ns/solid/terms#";
const GAME_STATE = "https://jetsam.world/ns#GameState";

/** Tokens stay in IndexedDB with a key the browser won't export. */
class TokenStore {
  init() {
    if (this.db) return Promise.resolve(this);
    return new Promise((resolve, reject) => {
      const open = indexedDB.open("jetsam-pod-session", 1);
      open.onupgradeneeded = () => open.result.createObjectStore("session");
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        this.db = open.result;
        resolve(this);
      };
    });
  }
  run(mode, fn) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction("session", mode);
      const req = fn(tx.objectStore("session"));
      tx.oncomplete = () => resolve(req.result ?? null);
      tx.onerror = () => reject(tx.error);
    });
  }
  setItem(id, value) {
    return this.run("readwrite", (s) => s.put(value, id));
  }
  getItem(id) {
    return this.run("readonly", (s) => s.get(id));
  }
  deleteItem(id) {
    return this.run("readwrite", (s) => s.delete(id));
  }
  clear() {
    return this.run("readwrite", (s) => s.clear());
  }
  close() {
    this.db?.close();
    this.db = null;
  }
}

/** Pod sign-in needs browser crypto, which browsers only allow on https or localhost. */
export const canConnect = () => globalThis.isSecureContext === true;

const docUrl = (u) => u.split("#")[0];
export function parent(u) {
  const url = new URL(u);
  url.hash = "";
  url.search = "";
  url.pathname = url.pathname.replace(/[^/]*\/?$/, "");
  return url.href;
}

async function quads(url, f) {
  const res = await f(url, { headers: { accept: "text/turtle" } });
  if (res.status === 404 || res.status === 403) return [];
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return new Parser({ baseIRI: url }).parse(await res.text());
}
const objects = (qs, s, p) =>
  qs.filter((q) => q.predicate.value === p && (!s || q.subject.value === s)).map((q) => q.object.value);

/** A typed-in address is either a WebID (its profile names the provider) or the provider itself. */
export async function resolveIssuer(input, f = fetch) {
  let text = input.trim();
  if (!/^https?:\/\//i.test(text)) text = `https://${text}`;
  const url = new URL(text);
  if (url.hash) {
    const [issuer] = objects(await quads(docUrl(url.href), f), url.href, `${SOLID}oidcIssuer`);
    if (!issuer) throw new Error("That WebID doesn't name a login provider.");
    return issuer;
  }
  const res = await f(`${url.origin}/.well-known/openid-configuration`);
  if (!res.ok) throw new Error(`No Solid login found at ${url.host}.`);
  return (await res.json()).issuer;
}

export async function findStorage(webId, f) {
  const [declared] = objects(await quads(docUrl(webId), f), webId, `${PIM}storage`);
  if (declared) return declared.endsWith("/") ? declared : `${declared}/`;
  for (let url = parent(webId), i = 0; i < 10; i++) {
    const res = await f(url, { method: "HEAD" });
    if (/<http:\/\/www\.w3\.org\/ns\/pim\/space#Storage>\s*;\s*rel="?type"?/.test(res.headers.get("link") ?? ""))
      return url;
    const up = parent(url);
    if (up === url) break;
    url = up;
  }
  throw new Error("Couldn't find the storage for this WebID.");
}

/**
 * The pod's games folder. If a Jetsam game is already registered in the pod's Type Index, use the
 * folder it sits in; otherwise `games/` at the top of the pod. Read-only: nothing is registered,
 * because these unsigned saves are not jetsam:GameState records (docs/pod-saves.md).
 */
export async function findGames(webId, f) {
  const storage = await findStorage(webId, f);
  try {
    const profile = await quads(docUrl(webId), f);
    const [prefs] = objects(profile, webId, `${PIM}preferencesFile`);
    const [index] = prefs ? objects(await quads(prefs, f), webId, `${SOLID}privateTypeIndex`) : [];
    if (index) {
      const qs = await quads(index, f);
      for (const reg of qs.filter(
        (q) => q.predicate.value === `${SOLID}forClass` && q.object.value === GAME_STATE,
      )) {
        const [state] = objects(qs, reg.subject.value, `${SOLID}instance`);
        if (state?.startsWith(storage)) return parent(parent(state));
      }
    }
  } catch {
    // The index is only a hint.
  }
  return `${storage}games/`;
}

export class Pod {
  constructor() {
    this.db = new TokenStore();
    this.session = new SessionCore(
      { client_name: "Jetsam", redirect_uris: [new URL("/pod/", location.href).href] },
      { database: this.db },
    );
    this.games = null;
  }
  get webId() {
    return this.session.webId;
  }

  /** Go to the pod's own login page; the browser comes back to /pod/. */
  async login(address) {
    const issuer = await resolveIssuer(address);
    sessionStorage.setItem("jetsam:issuer", issuer);
    await this.session.login(issuer, new URL("/pod/", location.href).href);
  }

  /** Finish a login on /pod/. Returns true when this page load was one. */
  async finishLogin() {
    const params = new URLSearchParams(location.search);
    if (params.has("error")) {
      history.replaceState(null, "", location.pathname);
      throw new Error("Login was cancelled.");
    }
    if (!params.has("code")) return false;
    await this.session.handleRedirectFromLogin();
    this.games = await findGames(this.webId, this.fetch);
    localStorage.setItem(
      REMEMBER,
      JSON.stringify({
        webId: this.webId,
        issuer: sessionStorage.getItem("jetsam:issuer"),
        games: this.games,
      }),
    );
    return true;
  }

  /** Reconnect without leaving the page. Returns false when there is nothing to restore. */
  async restore() {
    const last = remembered();
    if (!last || !canConnect()) return false;
    // Refresh tokens are single-use, so only one tab may spend one at a time.
    const go = () => this.session.restore();
    await (navigator.locks ? navigator.locks.request("jetsam-pod-refresh", go) : go());
    if (this.webId !== last.webId) throw new Error("The pod session belongs to someone else.");
    this.games = last.games;
    return true;
  }

  async logout() {
    localStorage.removeItem(REMEMBER);
    await this.session.logout().catch(() => {});
    await this.db.init().then((d) => d.clear()).catch(() => {});
    this.db.close();
  }

  fetch = (url, init) => this.session.authFetch(url, { cache: "no-store", ...init });

  saveUrl(game) {
    return `${this.games}${game}/save.json`;
  }
  async readSave(game) {
    const res = await this.fetch(this.saveUrl(game), { headers: { accept: "application/json" } });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`Reading your pod failed (${res.status}).`);
    return { body: await res.text(), etag: res.headers.get("etag") };
  }
  /** Conditional write. Returns false when the pod's copy changed since it was read. */
  async writeSave(game, doc, etag) {
    const headers = { "content-type": "application/json" };
    if (etag) headers["if-match"] = etag;
    else headers["if-none-match"] = "*";
    const res = await this.fetch(this.saveUrl(game), {
      method: "PUT",
      headers,
      body: JSON.stringify(doc, null, 2),
    });
    if (res.status === 412) return false;
    if (!res.ok) throw new Error(`Writing to your pod failed (${res.status}).`);
    return true;
  }
  async deleteSave(game) {
    const res = await this.fetch(this.saveUrl(game), { method: "DELETE" });
    if (!res.ok && res.status !== 404) throw new Error(`Deleting failed (${res.status}).`);
  }
}
