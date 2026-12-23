// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// M6 acceptance (milestones.md › M6): after a match, Ragnar's pod contains an updated signed save
// with the commendations he earned, and a new achievement; a second Jetsam game can read that
// achievement.
// Ragnar logs in, plays a short online free-for-all to the end, and the test checks the debrief,
// his save (through the game API and straight from the pod), then runs the second-game reader.
// Needs `pnpm pod`, `pnpm pod:seed`, `pnpm dev`, Playwright, and a dev key in .env.
// Usage: node scripts/m6-acceptance.cjs [screenshot-dir]
// Removes Ragnar's Steelmerc achievements file on the local test pod first, so one is new again.
const { chromium } = require("playwright");
const { execFileSync } = require("node:child_process");
const { readdirSync, readFileSync, rmSync } = require("node:fs");
const { join } = require("node:path");

const APP = "http://localhost:5173/";
const ROOT = join(__dirname, "..");
const RAGNAR = "http://localhost:3001/ragnar/profile/card#me";
const dir = process.argv[2] || ".";
const results = [];
const check = (name, ok, detail = "") => {
  results.push(ok);
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}  ${detail}`);
};

function env() {
  const out = { ...process.env };
  for (const line of readFileSync(join(ROOT, ".env"), "utf8").split("\n")) {
    const m = /^([A-Z_]+)=(.*)$/.exec(line.trim());
    if (m) out[m[1]] = m[2];
  }
  return out;
}

(async () => {
  const achDir = join(ROOT, ".pod-data", "ragnar", "games", "shared", "achievements");
  try {
    for (const f of readdirSync(achDir))
      if (f.startsWith("steelmerc")) rmSync(join(achDir, f), { force: true });
  } catch {
    // no achievements yet
  }

  const b = await chromium.launch({
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  const me = () => p.evaluate(async () => (await fetch("/api/me")).json());

  await p.goto(APP);
  await p.click("button[data-issuer]");
  await p.waitForURL(/localhost:3001/);
  const back = /localhost:5173\/(\?.*)?$/;
  for (let i = 0; i < 2 && !back.test(p.url()); i++) {
    await Promise.race([p.waitForSelector("#email, #authorize"), p.waitForURL(back)]);
    if (await p.locator("#email").count()) {
      await p.fill("#email", "ragnar@pod.test");
      await p.fill("#password", "steelmerc-dev-ragnar");
      await p.click("button[name=submit]");
      await p.waitForURL(/consent|localhost:5173/);
    } else if (await p.locator("#authorize").count()) {
      await p.click("#authorize");
      await p.waitForURL(back, { timeout: 30000 });
    }
  }
  await p.waitForURL(back, { timeout: 30000 });
  await p.waitForSelector('button[data-b="18+"], .hangar-panel');
  if (await p.locator('button[data-b="18+"]').count()) await p.click('button[data-b="18+"]');
  await p.waitForSelector(".hangar-panel");
  const before = await me();
  check("Ragnar logged in with a loaded save", !!before.save, `seq ${before.seq}`);

  // A short online free-for-all (dev-only ?duration), played to the end.
  await p.goto(`${APP}?duration=20&norender=1`);
  await p.waitForSelector(".hangar-panel");
  await p.click('[data-mode="online-ffa"]');
  await p.click("[data-act=launch]");
  await p.waitForFunction(() => window.__steelmerc?.source?.playerId, null, { timeout: 60000 });
  await p.waitForFunction(
    () => {
      const d = window.__steelmerc?.debrief;
      return d && d.saved !== "saving";
    },
    null,
    { timeout: 120000 },
  );
  const d = await p.evaluate(() => window.__steelmerc.debrief);
  check(
    "debrief: the server awarded commendations",
    d.result.commendations >= 10,
    `+${d.result.commendations} (${JSON.stringify(d.result.breakdown)})`,
  );
  check("debrief: result signed and saved to the pod", d.saved === "saved", d.saved);
  check(
    "debrief: a new achievement",
    d.achievements.some((a) => a.code === "first-match"),
    d.achievements.map((a) => a.code).join(", "),
  );
  await p.waitForTimeout(500);
  await p.screenshot({ path: join(dir, "m6_debrief.png") });

  // The save the server holds now, and the one in the pod, carry the result.
  await p.goto(APP);
  await p.waitForSelector(".hangar-panel");
  const after = await me();
  check(
    "save: commendations went up by the award",
    after.save.commendations === before.save.commendations + d.result.commendations,
    `${before.save.commendations} → ${after.save.commendations}`,
  );
  check(
    "save: record counts the match",
    after.save.record.matches === before.save.record.matches + 1,
    JSON.stringify(after.save.record),
  );
  check(
    "save: seq went up (a new signed checkpoint)",
    after.seq > before.seq,
    `${before.seq} → ${after.seq}`,
  );
  check(
    "save: loaded and verified after relogin",
    after.status.kind === "loaded",
    after.status.kind,
  );
  const pod = readFileSync(
    join(ROOT, ".pod-data", "ragnar", "games", "steelmerc", "state.jsonld"),
    "utf8",
  );
  const doc = JSON.parse(pod);
  check(
    "pod: state.jsonld is the new signed save",
    doc.seq === after.seq &&
      doc.payload.commendations === after.save.commendations &&
      !!doc.proof?.proofValue,
    `seq ${doc.seq}, ${doc.proof?.cryptosuite}`,
  );

  // A second Jetsam game reads the achievement with only Steelmerc's public key.
  const out = execFileSync(
    join(ROOT, "packages", "server", "node_modules", ".bin", "tsx"),
    [
      join(ROOT, "packages", "jetsam", "scripts", "second-game.ts"),
      "ragnar@pod.test",
      "steelmerc-dev-ragnar",
      RAGNAR,
    ],
    { env: env(), encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
  );
  const read = JSON.parse(out.trim().split("\n").pop());
  const hit = read.achievements.find((a) => a.code === "first-match");
  check(
    "second game: finds the achievement through the Type Index and verifies it",
    !!hit && hit.verified && hit.issuer === "https://steelmerc.jetsam.world/#game",
    hit ? `${hit.code} "${hit.name}" verified=${hit.verified}` : JSON.stringify(read),
  );

  // Friends: imported only after Ragnar approves; the approval lives in his pod, not on our server.
  await p.evaluate(() =>
    fetch("/api/friends", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ approve: false }),
    }),
  );
  await p.goto(APP);
  await p.waitForSelector(".hangar-panel");
  await p.click('[data-tab="pilot"]');
  await p.waitForSelector("[data-act=friends-approve]");
  check("friends: nothing imported before approval", (await me()).friends === null);
  await p.screenshot({ path: join(dir, "m6_friends_ask.png") });
  await p.click("[data-act=friends-approve]");
  await p.waitForSelector(".friend");
  let f = (await me()).friends;
  check(
    "friends: Sigrid imported from Ragnar's Podsta graph after approval",
    !!f && f.some((x) => x.name === "Sigrid"),
    JSON.stringify(f),
  );
  await p.screenshot({ path: join(dir, "m6_friends.png") });
  await p.goto(APP);
  await p.waitForSelector(".hangar-panel");
  f = (await me()).friends;
  check("friends: approval remembered in the pod across reloads", !!f && f.length > 0);
  await p.click('[data-tab="pilot"]');
  await p.click("[data-act=friends-stop]");
  await p.waitForSelector("[data-act=friends-approve]");
  check("friends: stopping clears the list", (await me()).friends === null);

  check("no page errors", errs.length === 0, errs.join(" | "));
  await b.close();
  const ok = results.every(Boolean);
  console.log(`M6 ACCEPTANCE: ${ok ? "PASS" : "FAIL"}`);
  process.exit(ok ? 0 : 1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
