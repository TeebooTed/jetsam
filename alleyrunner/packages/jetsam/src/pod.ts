// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  buildThing,
  createContainerAt,
  createSolidDataset,
  createThing,
  getBoolean,
  getSolidDataset,
  getStringNoLocale,
  getThing,
  getThingAll,
  getUrl,
  getUrlAll,
  saveSolidDatasetAt,
  setThing,
  type SolidDataset,
} from "@inrupt/solid-client";

type Fetch = typeof fetch;

const SOLID = "http://www.w3.org/ns/solid/terms#";
const PIM = "http://www.w3.org/ns/pim/space#";
const RDF_TYPE = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type";
const SCHEMA_NAME = "https://schema.org/name";
const FOAF_NAME = "http://xmlns.com/foaf/0.1/name";
const FOAF_KNOWS = "http://xmlns.com/foaf/0.1/knows";
const VCARD_FN = "http://www.w3.org/2006/vcard/ns#fn";
/** Alley Runner's own settings terms (game-specific, not jetsam: vocabulary). */
export const ALLEYRUNNER_NS = "https://alleyrunner.jetsam.world/ns#";
export const JETSAM = "https://jetsam.world/ns#";

/** Where Alley Runner's data lives in one player's pod (jetsam-platform.md › Pod layout). */
export interface PodLocations {
  storage: string;
  typeIndex: string;
  playerDoc: string;
  player: string;
  avatars: string;
  achievements: string;
  entitlements: string;
  gameFolder: string;
  state: string;
  settings: string;
}

export type AgeBracket = "under-13" | "13+" | "18+";
export const AGE_BRACKETS: readonly AgeBracket[] = ["under-13", "13+", "18+"];
/** Alley Runner is for all ages: every bracket may play (docs/game-plan.md › Decisions). */
export function ageAllowsPlay(_b: AgeBracket): boolean {
  return true;
}
/** Players under 13 can't publish to the public leaderboard (game-plan.md; spec proposal P6). */
export function ageAllowsPublishing(b: AgeBracket | null): boolean {
  return b === "13+" || b === "18+";
}

const docUrl = (u: string) => u.split("#")[0]!;
const parent = (u: string) => {
  const url = new URL(u);
  url.hash = "";
  url.search = "";
  const p = url.pathname.endsWith("/") ? url.pathname.slice(0, -1) : url.pathname;
  url.pathname = p.slice(0, p.lastIndexOf("/") + 1);
  return url.href;
};

async function tryGet(url: string, f: Fetch): Promise<SolidDataset | null> {
  try {
    return await getSolidDataset(url, { fetch: f });
  } catch (e) {
    const status =
      (e as { statusCode?: number; response?: { status?: number } }).statusCode ??
      (e as { response?: { status?: number } }).response?.status;
    if (status === 404) return null;
    throw e;
  }
}

/** The pod's storage root: pim:storage from the profile, else walk up to the container typed pim:Storage. */
export async function discoverStorage(webId: string, f: Fetch): Promise<string> {
  const profile = await getSolidDataset(docUrl(webId), { fetch: f });
  const me = getThing(profile, webId);
  const declared = me && getUrl(me, `${PIM}storage`);
  if (declared) return declared;
  let url = parent(webId);
  for (let i = 0; i < 10; i++) {
    const res = await f(url, { method: "HEAD" });
    const link = res.headers.get("link") ?? "";
    if (/<http:\/\/www\.w3\.org\/ns\/pim\/space#Storage>\s*;\s*rel="type"/.test(link)) return url;
    const up = parent(url);
    if (up === url) break;
    url = up;
  }
  throw new Error("Could not find the pod's storage root");
}

/** Find or create the private Type Index (via the profile's preferences file). */
async function ensureTypeIndex(webId: string, storage: string, f: Fetch): Promise<string> {
  const profileUrl = docUrl(webId);
  let profile = await getSolidDataset(profileUrl, { fetch: f });
  let me = getThing(profile, webId);
  if (!me) throw new Error("WebID profile has no subject for the WebID");
  let prefsUrl = getUrl(me, `${PIM}preferencesFile`);
  if (!prefsUrl) {
    prefsUrl = `${storage}settings/prefs.ttl`;
    me = buildThing(me).addUrl(`${PIM}preferencesFile`, prefsUrl).build();
    profile = setThing(profile, me);
    await saveSolidDatasetAt(profileUrl, profile, { fetch: f });
  }
  let prefs = (await tryGet(prefsUrl, f)) ?? createSolidDataset();
  let prefsMe = getThing(prefs, webId) ?? createThing({ url: webId });
  let index = getUrl(prefsMe, `${SOLID}privateTypeIndex`);
  if (!index) {
    index = `${storage}settings/privateTypeIndex.ttl`;
    prefsMe = buildThing(prefsMe).addUrl(`${SOLID}privateTypeIndex`, index).build();
    prefs = setThing(prefs, prefsMe);
    await saveSolidDatasetAt(prefsUrl, prefs, { fetch: f });
  }
  if (!(await tryGet(index, f))) {
    const marker = buildThing(createThing({ url: index }))
      .addUrl(RDF_TYPE, `${SOLID}TypeIndex`)
      .addUrl(RDF_TYPE, `${SOLID}UnlistedDocument`)
      .build();
    await saveSolidDatasetAt(index, setThing(createSolidDataset(), marker), { fetch: f });
  }
  return index;
}

/**
 * Read-only Type Index lookup, for any Jetsam game: where the pod keeps instances of a class.
 * Creates nothing (unlike setupPod). Returns [] when the pod has no Type Index yet.
 */
export async function findRegistrations(
  webId: string,
  forClass: string,
  f: Fetch,
): Promise<{ instance?: string; instanceContainer?: string }[]> {
  const profile = await getSolidDataset(docUrl(webId), { fetch: f });
  const me = getThing(profile, webId);
  const prefsUrl = me && getUrl(me, `${PIM}preferencesFile`);
  const prefs = prefsUrl ? await tryGet(prefsUrl, f) : null;
  const prefsMe = prefs && getThing(prefs, webId);
  const indexes = [
    prefsMe && getUrl(prefsMe, `${SOLID}privateTypeIndex`),
    me && getUrl(me, `${SOLID}publicTypeIndex`),
  ].filter((u): u is string => !!u);
  const out: { instance?: string; instanceContainer?: string }[] = [];
  for (const url of indexes) {
    const index = await tryGet(url, f);
    if (index) out.push(...readRegistrations(index).filter((r) => r.forClass === forClass));
  }
  return out;
}

interface Registration {
  forClass: string;
  instance?: string;
  instanceContainer?: string;
}

function readRegistrations(index: SolidDataset): Registration[] {
  return getThingAll(index)
    .filter((t) => getUrlAll(t, RDF_TYPE).includes(`${SOLID}TypeRegistration`))
    .map((t) => ({
      forClass: getUrl(t, `${SOLID}forClass`) ?? "",
      instance: getUrl(t, `${SOLID}instance`) ?? undefined,
      instanceContainer: getUrl(t, `${SOLID}instanceContainer`) ?? undefined,
    }));
}

async function ensureContainer(url: string, f: Fetch): Promise<void> {
  const res = await f(url, { method: "HEAD" });
  if (res.ok) return;
  try {
    await createContainerAt(url, { fetch: f });
  } catch (e) {
    const status = (e as { statusCode?: number }).statusCode;
    if (status !== 409 && status !== 412) throw e;
  }
}

/**
 * Find Alley Runner's locations through the Type Index, never by hardcoded paths. On first run
 * create the missing containers and registrations (jetsam-platform.md › Login and load flow, step 5).
 */
export async function setupPod(webId: string, f: Fetch): Promise<PodLocations> {
  const storage = await discoverStorage(webId, f);
  const typeIndex = await ensureTypeIndex(webId, storage, f);
  let index = (await tryGet(typeIndex, f)) ?? createSolidDataset();
  const regs = readRegistrations(index);
  const games = `${storage}games/`;
  const wanted: {
    cls: string;
    key: string;
    instance?: string;
    instanceContainer?: string;
    match?: (r: Registration) => boolean;
  }[] = [
    { cls: `${JETSAM}Player`, key: "player", instance: `${games}shared/player.ttl` },
    { cls: `${JETSAM}Avatar`, key: "avatars", instanceContainer: `${games}shared/avatars/` },
    {
      cls: `${JETSAM}Achievement`,
      key: "achievements",
      instanceContainer: `${games}shared/achievements/`,
    },
    {
      cls: `${JETSAM}Entitlement`,
      key: "entitlements",
      instanceContainer: `${games}shared/entitlements/`,
    },
    // Several games register a GameState; ours is the one under a `alleyrunner/` folder (see open-questions.md).
    {
      cls: `${JETSAM}GameState`,
      key: "state",
      instance: `${games}alleyrunner/state.jsonld`,
      match: (r) => !!r.instance?.endsWith("/alleyrunner/state.jsonld"),
    },
  ];
  const found: Record<string, string> = {};
  let changed = false;
  for (const w of wanted) {
    const hit = regs.find((r) => r.forClass === w.cls && (w.match ? w.match(r) : true));
    const loc = hit ? (hit.instance ?? hit.instanceContainer) : undefined;
    if (loc) {
      found[w.key] = loc;
      continue;
    }
    const reg = buildThing(createThing({ name: `jetsam-${w.key}` }))
      .addUrl(RDF_TYPE, `${SOLID}TypeRegistration`)
      .addUrl(`${SOLID}forClass`, w.cls);
    if (w.instance) reg.addUrl(`${SOLID}instance`, w.instance);
    if (w.instanceContainer) reg.addUrl(`${SOLID}instanceContainer`, w.instanceContainer);
    index = setThing(index, reg.build());
    found[w.key] = (w.instance ?? w.instanceContainer)!;
    changed = true;
  }
  if (changed) await saveSolidDatasetAt(typeIndex, index, { fetch: f });

  const playerDoc = docUrl(found.player!);
  const gameFolder = parent(found.state!);
  for (const c of [
    parent(parent(playerDoc)),
    parent(playerDoc),
    found.avatars!,
    found.achievements!,
    found.entitlements!,
    parent(gameFolder),
    gameFolder,
  ]) {
    await ensureContainer(c, f);
  }
  return {
    storage,
    typeIndex,
    playerDoc,
    player: `${playerDoc}#me`,
    avatars: found.avatars!,
    achievements: found.achievements!,
    entitlements: found.entitlements!,
    gameFolder,
    state: found.state!,
    settings: `${gameFolder}settings.ttl`,
  };
}

export interface PlayerProfile {
  name: string | null;
  ageAffirmed: AgeBracket | null;
}

/** Read `shared/player.ttl`, creating a minimal jetsam:Player on first run. */
export async function readPlayer(
  loc: PodLocations,
  webId: string,
  f: Fetch,
): Promise<PlayerProfile> {
  let doc = await tryGet(loc.playerDoc, f);
  if (!doc) {
    const profile = await getSolidDataset(docUrl(webId), { fetch: f });
    const me = getThing(profile, webId);
    const name = me ? getStringNoLocale(me, FOAF_NAME) : null;
    let t = buildThing(createThing({ url: loc.player }))
      .addUrl(RDF_TYPE, `${JETSAM}Player`)
      .addUrl(`${JETSAM}webId`, webId);
    if (name) t = t.addStringNoLocale(SCHEMA_NAME, name);
    doc = setThing(createSolidDataset(), t.build());
    await saveSolidDatasetAt(loc.playerDoc, doc, { fetch: f });
  }
  const p = getThing(doc, loc.player);
  const age = p ? getStringNoLocale(p, `${JETSAM}ageAffirmed`) : null;
  return {
    name: p ? getStringNoLocale(p, SCHEMA_NAME) : null,
    ageAffirmed: AGE_BRACKETS.includes(age as AgeBracket) ? (age as AgeBracket) : null,
  };
}

/** Write the player's affirmed age bracket to `player.ttl` (age gate, step 6). */
export async function writeAgeAffirmed(
  loc: PodLocations,
  bracket: AgeBracket,
  f: Fetch,
): Promise<void> {
  const doc = await getSolidDataset(loc.playerDoc, { fetch: f });
  const p = getThing(doc, loc.player) ?? createThing({ url: loc.player });
  const updated = buildThing(p).setStringNoLocale(`${JETSAM}ageAffirmed`, bracket).build();
  await saveSolidDatasetAt(loc.playerDoc, setThing(doc, updated), { fetch: f });
}

export interface StateFile {
  body: string;
  etag: string | null;
}

/** GET `alleyrunner/state.jsonld`; null when the player has no save yet. */
export async function readStateFile(loc: PodLocations, f: Fetch): Promise<StateFile | null> {
  const res = await f(loc.state, { headers: { accept: "application/ld+json" } });
  if (res.status === 404) return null;
  if (!res.ok) throw new PodError(res.status, `Reading the save failed (${res.status})`);
  return { body: await res.text(), etag: res.headers.get("etag") };
}

export class PodError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/**
 * Conditional PUT of the save: If-Match on the ETag we loaded, or If-None-Match: * when the
 * player had no save. Returns the new ETag, or `conflict` when someone else wrote first.
 */
export async function writeStateFile(
  loc: PodLocations,
  body: string,
  etag: string | null,
  f: Fetch,
): Promise<{ ok: true; etag: string | null } | { ok: false; conflict: true }> {
  const headers: Record<string, string> = { "content-type": "application/ld+json" };
  if (etag) headers["if-match"] = etag;
  else headers["if-none-match"] = "*";
  const res = await f(loc.state, { method: "PUT", headers, body });
  if (res.status === 412) return { ok: false, conflict: true };
  if (!res.ok) throw new PodError(res.status, `Writing the save failed (${res.status})`);
  let newEtag = res.headers.get("etag");
  if (!newEtag) {
    const head = await f(loc.state, { method: "HEAD" });
    newEtag = head.headers.get("etag");
  }
  return { ok: true, etag: newEtag };
}

/**
 * Keep a save that failed its check, next to the save (state-rejected-<time>.jsonld), before a
 * fresh start replaces it: the player's data is theirs, and the copy helps work out what went wrong.
 */
export async function keepRejectedSave(loc: PodLocations, body: string, f: Fetch): Promise<string> {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const url = loc.state.replace(/state\.jsonld$/, `state-rejected-${stamp}.jsonld`);
  const res = await f(url, {
    method: "PUT",
    headers: { "content-type": "application/ld+json", "if-none-match": "*" },
    body,
  });
  if (!res.ok) throw new PodError(res.status, `Keeping the old save failed (${res.status})`);
  return url;
}

export interface Friend {
  webId: string;
  name: string | null;
}

/**
 * The player's friend graph, imported only after they approve it (jetsam-platform.md › Friends).
 * Assumed Podsta format: foaf:knows links on the player's WebID profile (see open-questions.md).
 * Names come from each friend's public profile when it can be read; nothing is stored.
 */
export async function readFriends(webId: string, f: Fetch, limit = 100): Promise<Friend[]> {
  const profile = await getSolidDataset(docUrl(webId), { fetch: f });
  const me = getThing(profile, webId);
  const ids = [...new Set(me ? getUrlAll(me, FOAF_KNOWS) : [])].slice(0, limit);
  return Promise.all(
    ids.map(async (id) => {
      try {
        const doc = await getSolidDataset(docUrl(id), { fetch: f });
        const t = getThing(doc, id);
        const name = t ? (getStringNoLocale(t, FOAF_NAME) ?? getStringNoLocale(t, VCARD_FN)) : null;
        return { webId: id, name };
      } catch {
        return { webId: id, name: null };
      }
    }),
  );
}

/**
 * Alley Runner's settings in `alleyrunner/settings.ttl` (unsigned, player-editable), game-specific
 * alleyrunner: terms. Reduced motion falls back to the player's own `jetsam:reducedMotion` in
 * `shared/player.ttl`, so a player who set it once for all Jetsam games gets it here too.
 */
export interface GameSettings {
  sound: boolean;
  haptics: boolean;
  reducedMotion: boolean;
  /** The player approved importing their Podsta friends (for the friends-only leaderboard). */
  importFriends: boolean;
}

export const DEFAULT_SETTINGS: GameSettings = {
  sound: true,
  haptics: true,
  reducedMotion: false,
  importFriends: false,
};

export async function readSettings(loc: PodLocations, f: Fetch): Promise<GameSettings> {
  const doc = await tryGet(loc.settings, f);
  const t = doc && getThing(doc, `${loc.settings}#it`);
  const player = await tryGet(loc.playerDoc, f);
  const p = player && getThing(player, loc.player);
  const podRm = p ? getBoolean(p, `${JETSAM}reducedMotion`) : null;
  const bool = (k: string, d: boolean) => {
    const v = t ? getBoolean(t, `${ALLEYRUNNER_NS}${k}`) : null;
    return v === null ? d : v;
  };
  return {
    sound: bool("sound", true),
    haptics: bool("haptics", true),
    reducedMotion: bool("reducedMotion", podRm ?? false),
    importFriends: bool("importFriends", false),
  };
}

export async function writeSettings(
  loc: PodLocations,
  patch: Partial<GameSettings>,
  f: Fetch,
): Promise<void> {
  const doc = (await tryGet(loc.settings, f)) ?? createSolidDataset();
  let t = buildThing(
    getThing(doc, `${loc.settings}#it`) ?? createThing({ url: `${loc.settings}#it` }),
  );
  for (const k of ["sound", "haptics", "reducedMotion", "importFriends"] as const)
    if (typeof patch[k] === "boolean") t = t.setBoolean(`${ALLEYRUNNER_NS}${k}`, patch[k]);
  await saveSolidDatasetAt(loc.settings, setThing(doc, t.build()), { fetch: f });
}
