// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Create the local test pods (jetsam-platform.md › Local development). Idempotent.
// Needs the local Community Solid Server running: `pnpm pod`.
// Test accounts only; never point dev builds at real pod providers.
const BASE = process.env.POD_BASE ?? "http://localhost:3021";
export const TEST_PLAYERS = [
  { name: "ragnar", email: "ragnar@pod.test", password: "alleyrunner-dev-ragnar" },
  { name: "sigrid", email: "sigrid@pod.test", password: "alleyrunner-dev-sigrid" },
];

async function json(res) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

async function controls(token) {
  const res = await fetch(`${BASE}/.account/`, {
    headers: token ? { authorization: `CSS-Account-Token ${token}` } : {},
  });
  return (await json(res)).controls;
}

async function login(email, password) {
  const c = await controls();
  const res = await fetch(c.password.login, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) return null;
  return (await json(res)).authorization;
}

async function ensure({ name, email, password }) {
  let token = await login(email, password);
  if (token) {
    console.log(`${name}: exists → ${BASE}/${name}/profile/card#me`);
    return;
  }
  const c0 = await controls();
  const acc = await json(await fetch(c0.account.create, { method: "POST" }));
  token = acc.authorization;
  const auth = { authorization: `CSS-Account-Token ${token}`, "content-type": "application/json" };
  const c = await controls(token);
  const pw = await fetch(c.password.create, {
    method: "POST",
    headers: auth,
    body: JSON.stringify({ email, password }),
  });
  if (!pw.ok) throw new Error(`${name}: password login failed: ${JSON.stringify(await json(pw))}`);
  const pod = await fetch(c.account.pod, {
    method: "POST",
    headers: auth,
    body: JSON.stringify({ name }),
  });
  const body = await json(pod);
  if (!pod.ok) throw new Error(`${name}: pod failed: ${JSON.stringify(body)}`);
  console.log(`${name}: created → ${body.webId ?? `${BASE}/${name}/profile/card#me`}`);
}

for (const p of TEST_PLAYERS) await ensure(p);
