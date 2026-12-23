// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Local test pods only: make Ragnar and Sigrid friends (foaf:knows on their WebID profiles, the
// assumed Podsta friend-graph format) and give each profile a foaf:name. Idempotent.
// Run by `pnpm pod:seed` after the pods exist.
import {
  buildThing,
  getSolidDataset,
  getThing,
  getUrlAll,
  saveSolidDatasetAt,
  setThing,
} from "@inrupt/solid-client";
import { POD_BASE, devLogin } from "./dev-login";

const FOAF = "http://xmlns.com/foaf/0.1/";
const people = [
  { id: "ragnar", name: "Ragnar", email: "ragnar@pod.test", password: "steelmerc-dev-ragnar" },
  { id: "sigrid", name: "Sigrid", email: "sigrid@pod.test", password: "steelmerc-dev-sigrid" },
];
const webIdOf = (id: string) => `${POD_BASE}/${id}/profile/card#me`;

for (const p of people) {
  const webId = webIdOf(p.id);
  const s = await devLogin(p.email, p.password, webId);
  const docUrl = webId.split("#")[0]!;
  const doc = await getSolidDataset(docUrl, { fetch: s.fetch });
  let me = buildThing(getThing(doc, webId)!).setStringNoLocale(`${FOAF}name`, p.name);
  const known = new Set(getUrlAll(getThing(doc, webId)!, `${FOAF}knows`));
  for (const other of people)
    if (other.id !== p.id && !known.has(webIdOf(other.id)))
      me = me.addUrl(`${FOAF}knows`, webIdOf(other.id));
  await saveSolidDatasetAt(docUrl, setThing(doc, me.build()), { fetch: s.fetch });
  console.log(
    `${p.id}: knows ${people
      .filter((o) => o.id !== p.id)
      .map((o) => o.id)
      .join(", ")}`,
  );
  await s.logout();
}
