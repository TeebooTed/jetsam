// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Log in to the LOCAL test pod (Community Solid Server) as a test player with client credentials.
// For dev scripts and tests only; never point this at a real pod provider.
import { Session } from "@inrupt/solid-client-authn-node";

export const POD_BASE = process.env.POD_BASE ?? "http://localhost:3021";

interface Controls {
  password: { login: string };
  account: { clientCredentials: string };
}

export async function devLogin(email: string, password: string, webId: string): Promise<Session> {
  const json = async <T>(r: Response) => (await r.json()) as T;
  const controls = async (token?: string) =>
    (
      await json<{ controls: Controls }>(
        await fetch(`${POD_BASE}/.account/`, {
          headers: token ? { authorization: `CSS-Account-Token ${token}` } : {},
        }),
      )
    ).controls;
  const c0 = await controls();
  const { authorization } = await json<{ authorization: string }>(
    await fetch(c0.password.login, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password }),
    }),
  );
  const c = await controls(authorization);
  const cred = await json<{ id: string; secret: string }>(
    await fetch(c.account.clientCredentials, {
      method: "POST",
      headers: {
        authorization: `CSS-Account-Token ${authorization}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ name: `dev-${Date.now()}`, webId }),
    }),
  );
  const s = new Session();
  await s.login({ clientId: cred.id, clientSecret: cred.secret, oidcIssuer: `${POD_BASE}/` });
  return s;
}
