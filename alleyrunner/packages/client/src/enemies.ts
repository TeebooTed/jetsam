// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { TICK_HZ, type Enemy, type EnemyKind } from "@alleyrunner/shared";
import { buildRunner, type RunnerModel } from "./runner";
import { Kit, at, ball, rbox, ring, shade, tube, TOON, OUTLINE, type V3 } from "./toon";
import type { Fx } from "./fx";

/**
 * Enemy models (docs/art/references.md), kept in step with the simulation's enemies:
 * - the giant sewer rat: round, shaggy dark grey-brown fur bristling along the back, pink ears,
 *   yellow eyes, black nose and whiskers, a sly grin, pink clawed feet, a long ringed tail;
 * - the thug: the owner's thug drawing on the runner rig, each thug's skin tone picked from a wide
 *   range (people of every skin colour can be criminals; the outfit marks the gang);
 * - the mugger: all black, balaclava, hoodie, gloves.
 * Basic reactions now (flinch, defeat); the full slapstick comes in the juice pass (step 4).
 */

/** Skin tones for thugs, light to dark, picked per thug. */
export const SKIN_TONES = [0xf1c8a6, 0xe0ac86, 0xc8915f, 0xa8703f, 0x8a5634, 0x6e4429, 0x4f2f1c];

export interface RatModel {
  root: THREE.Group;
  pose(time: number): void;
}

/** The giant sewer rat, cel-shaded and outlined like the people (toon.ts). */
export function buildRat(): RatModel {
  const kit = new Kit();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const FUR = 0x4d433b;
  const FUR_DARK = 0x332c27;
  const FUR_LIGHT = 0x77695d;
  const PINK = 0xd7908a;
  // A round, hunched body, a paler belly and shaggy haunches.
  kit.add(body, at(ball(0.3, 18, 14), [0, 0.32, -0.05], [0, 0, 0], [0.95, 0.82, 1.35]), FUR);
  kit.add(body, at(ball(0.24), [0, 0.24, 0.06], [0, 0, 0], [0.8, 0.62, 1.15]), FUR_LIGHT, false);
  for (const s of [-1, 1])
    kit.add(body, at(ball(0.16), [s * 0.2, 0.24, -0.24], [0, 0, 0], [0.8, 1, 1.1]), FUR);
  // Fur bristling along the back and in tufts on the sides.
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const g = new THREE.ConeGeometry(0.055, 0.17, 6).translate(0, 0.085, 0);
    g.rotateX(-0.9 + t * 0.5).rotateZ((i % 2 ? 1 : -1) * 0.35);
    g.translate(i % 2 ? 0.05 : -0.05, 0.5 - Math.abs(t - 0.4) * 0.25, 0.25 - t * 0.68);
    kit.add(body, g, FUR_DARK);
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++) {
      const g = new THREE.ConeGeometry(0.04, 0.11, 6).translate(0, 0.055, 0);
      g.rotateZ(s * -1.9).rotateX(-0.4);
      g.translate(s * 0.27, 0.3 + i * 0.05, 0.05 - i * 0.14);
      kit.add(body, g, FUR);
    }
  // Head: a pointed snout, big pink ears, yellow eyes, a black nose, whiskers and a sly,
  // buck-toothed grin.
  const head = new THREE.Group();
  head.position.set(0, 0.38, 0.4);
  body.add(head);
  kit.add(head, at(ball(0.17, 16, 12), [0, 0, 0], [0, 0, 0], [1, 0.9, 1.05]), FUR);
  kit.add(head, at(ball(0.1, 14, 10), [0, -0.04, 0.17], [0.15, 0, 0], [0.95, 0.8, 1.9]), FUR);
  kit.add(head, at(ball(0.04, 10, 8), [0, -0.02, 0.35]), 0x0c0b0b);
  kit.add(head, at(ball(0.009, 6, 4), [0.012, -0.005, 0.385]), 0xffffff, false);
  for (const s of [-1, 1]) {
    kit.add(
      head,
      at(ball(0.1, 14, 10), [s * 0.13, 0.15, -0.03], [0, s * 0.4, s * 0.35], [1, 1, 0.3]),
      FUR,
    );
    kit.add(
      head,
      at(ball(0.075, 12, 8), [s * 0.135, 0.15, -0.0], [0, s * 0.4, s * 0.35], [1, 1, 0.25]),
      PINK,
      false,
    );
    kit.add(
      head,
      at(ball(0.036, 10, 8), [s * 0.075, 0.045, 0.125], [0, 0, 0], [1, 1.1, 0.7]),
      0xf2d34a,
      false,
    );
    kit.add(
      head,
      at(ball(0.02, 8, 6), [s * 0.077, 0.045, 0.148], [0, 0, 0], [0.45, 1.25, 0.6]),
      0x0c0b0b,
      false,
    );
    kit.add(
      head,
      at(rbox(0.07, 0.02, 0.025, 0.008), [s * 0.072, 0.088, 0.13], [0, 0, s * 0.38]),
      FUR_DARK,
    );
    for (let w = 0; w < 3; w++)
      kit.add(
        head,
        at(
          new THREE.CylinderGeometry(0.0035, 0.002, 0.26, 4),
          [s * 0.15, -0.035 + w * 0.014, 0.28],
          [0, s * 0.25, Math.PI / 2 + s * 0.12 * (w - 1)],
        ),
        0xe6e2da,
        false,
      );
  }
  kit.add(
    head,
    at(
      new THREE.TorusGeometry(0.06, 0.008, 6, 12, Math.PI * 0.8),
      [0.01, -0.085, 0.24],
      [0.3, 0, Math.PI + 0.25],
    ),
    0x1a1210,
    false,
  );
  for (const s of [-1, 1])
    kit.add(head, at(rbox(0.018, 0.03, 0.01, 0.004), [s * 0.011, -0.075, 0.3]), 0xf4ead0, false);
  // Four pink clawed feet, moving in diagonal pairs for the scurry.
  const FEET: [number, number][] = [
    [-0.17, 0.24],
    [0.17, 0.24],
    [-0.21, -0.27],
    [0.21, -0.27],
  ];
  const pairs = [new THREE.Group(), new THREE.Group()];
  for (const pr of pairs) body.add(pr);
  FEET.forEach(([x, z], i) => {
    const f = pairs[i % 3 === 0 ? 0 : 1]!;
    kit.add(f, at(ball(0.055, 10, 8), [x, 0.03, z], [0, 0, 0], [1, 0.5, 1.45]), PINK);
    for (let c = -1; c <= 1; c++)
      kit.add(
        f,
        at(
          new THREE.ConeGeometry(0.01, 0.035, 5),
          [x + c * 0.025, 0.025, z + 0.085],
          [Math.PI / 2, 0, 0],
        ),
        0xf4ead0,
        false,
      );
  });
  // A long, ringed pink tail curling behind.
  const tailJ = new THREE.Group();
  tailJ.position.set(0, 0.2, -0.42);
  body.add(tailJ);
  const tailPts: V3[] = [
    [0, 0, 0],
    [0.1, -0.1, -0.28],
    [0.35, -0.15, -0.53],
    [0.55, -0.16, -0.63],
    [0.62, -0.1, -0.48],
  ];
  kit.add(tailJ, tube(tailPts, 0.038, 24, 7), PINK);
  const curve = new THREE.CatmullRomCurve3(tailPts.map((p) => new THREE.Vector3(...p)));
  for (let i = 1; i < 10; i++) {
    const p = curve.getPoint(i / 10);
    const t = curve.getTangent(i / 10);
    const g = ring(0.039, 0.005, 10);
    g.lookAt(t);
    g.translate(p.x, p.y, p.z);
    kit.add(tailJ, g, shade(PINK, -0.25), false);
  }
  // Head and tail are drawn with the body (two draw calls instead of six).
  kit.fold(head, body).fold(tailJ, body);
  kit.build();
  // Bigger than any real rat: a giant.
  root.scale.setScalar(1.25);
  return {
    root,
    pose(time) {
      const s = Math.sin(time * 22);
      body.position.y = Math.abs(s) * 0.05;
      pairs[0]!.position.z = s * 0.06;
      pairs[1]!.position.z = -s * 0.06;
      body.rotation.y = Math.sin(time * 3) * 0.05;
    },
  };
}

type View =
  | { kind: "rat"; group: THREE.Group; rat: RatModel }
  | { kind: "thug" | "mugger"; group: THREE.Group; person: RunnerModel; sack?: THREE.Mesh };

function build(kind: EnemyKind, id: number): View {
  const group = new THREE.Group();
  if (kind === "rat") {
    const rat = buildRat();
    group.add(rat.root);
    return { kind, group, rat };
  }
  const person = buildRunner(
    kind,
    kind === "thug" ? { skin: SKIN_TONES[(id * 7) % SKIN_TONES.length] } : {},
  );
  group.add(person.root);
  if (kind === "mugger") {
    // A loot sack slung over the shoulder (dropped when he's beaten).
    const sackGeo = ball(0.22);
    // A sack tied at the top (a toon shape with its outline as one mesh pair).
    sackGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(
        new Float32Array(sackGeo.attributes.position!.count * 3).map(
          (_, i) => new THREE.Color(0x9a7f55).toArray()[i % 3]!,
        ),
        3,
      ),
    );
    sackGeo.setAttribute("lineNormal", sackGeo.attributes.normal!.clone());
    const sack = new THREE.Mesh(sackGeo, TOON);
    sack.add(new THREE.Mesh(sackGeo, OUTLINE));
    sack.scale.set(1, 1.2, 0.9);
    sack.position.set(-0.32, 1.35, -0.2);
    group.add(sack);
    return { kind, group, person, sack };
  }
  return { kind, group, person };
}

/** Enemy models kept in step with the simulation's enemies (by id). */
export class EnemyViews {
  private live = new Map<number, View>();

  private scatterStart = new Map<number, number>();
  /** Effects already fired for an enemy's defeat (by id). */
  private fired = new Map<number, Set<string>>();

  constructor(
    private parent: THREE.Object3D,
    private fx?: Fx,
  ) {}

  private once(id: number, key: string): boolean {
    let f = this.fired.get(id);
    if (!f) this.fired.set(id, (f = new Set()));
    if (f.has(key)) return false;
    f.add(key);
    return true;
  }

  /**
   * The defeats from the tone table. Returns true once it's over (hide the model).
   * - Rat: flips, then scurries off into a drain, dizzy.
   * - Thug: tumbles backward into a trash can, legs sticking out.
   * - Mugger: spins in place, drops his loot sack, which bursts into caps.
   */
  private defeatFx(v: View, e: Enemy, since: number, worldX: (simX: number) => number): boolean {
    const g = v.group;
    const x = worldX(e.x);
    if (v.kind === "rat") {
      if (since > 1.4) return true;
      const edge = (e.x > 0 ? -1 : 1) * 4.6; // the alley's edge, where the drains are
      if (this.once(e.id, "drain")) {
        this.fx?.drain(new THREE.Vector3(edge, e.base + 0.02, e.z + 6));
        this.fx?.dizzy(
          () => (g.visible ? g.position.clone().add(new THREE.Vector3(0, 0.75, 0)) : null),
          1.4,
        );
      }
      if (since < 0.35) {
        const k = since / 0.35;
        g.position.set(x, e.base + Math.sin(k * Math.PI) * 0.9, e.z);
        g.rotation.set(0, Math.PI, k * Math.PI * 2);
      } else {
        // Scurry sideways to the drain, wobbling, then dive in.
        const k = Math.min(1, (since - 0.35) / 0.9);
        g.rotation.set(
          0,
          Math.PI + ((edge > x ? -1 : 1) * Math.PI) / 2,
          Math.sin(since * 30) * 0.15,
        );
        g.position.set(x + (edge - x) * k, e.base - (k > 0.85 ? (k - 0.85) * 4 : 0), e.z + 6 * k);
        v.rat.pose(since * 3);
      }
      return false;
    }
    if (v.kind === "thug") {
      if (since > 2.2) return true;
      // Tumbles backward, out of the runner's way to the alley's side, ending upside down in a
      // trash can with his legs sticking out (the runner sees it as they run past).
      const k = Math.min(1, since / 0.55);
      const side = (e.x > 0 ? -1 : 1) * 3.9;
      const cx = side;
      const cz = e.z + 9;
      if (this.once(e.id, "can")) this.fx?.trashCan(new THREE.Vector3(cx, e.base, cz));
      g.rotation.set(-Math.PI * k, Math.PI, 0);
      g.position.set(
        x + (cx - x) * k,
        e.base + Math.sin(k * Math.PI) * 1.6 + k * 2.25,
        e.z + (cz - e.z) * k,
      );
      if (k >= 1) g.position.y = e.base + 2.15 + Math.sin(since * 12) * 0.03;
      v.person.pose({
        time: since,
        speed: 0,
        airborne: true,
        vy: 1,
        sliding: false,
        stumble: 0,
        lean: 0,
      });
      return false;
    }
    if (since > 1.6) return true;
    // Spins away backward toward the alley's side, dropping his loot sack.
    const k = Math.min(1, since / 0.7);
    const side = (e.x > 0 ? -1 : 1) * 3.6;
    g.rotation.set(0, Math.PI + k * Math.PI * 4, 0);
    g.position.set(x + (side - x) * k * 0.7, e.base, e.z + 6 * k);
    if (v.kind === "mugger" && v.sack) {
      const drop = Math.min(1, since / 0.45);
      v.sack.position.set(-0.32, 1.35 - drop * 1.15, -0.2);
      v.sack.visible = since < 0.5;
      if (since >= 0.45 && this.once(e.id, "caps"))
        this.fx?.caps(new THREE.Vector3(x + (side - x) * 0.45, e.base + 0.4, e.z + 4.5));
    }
    v.person.pose({
      time: since,
      speed: 0,
      airborne: false,
      vy: 0,
      sliding: false,
      stumble: 0,
      lean: 0,
      flinch: 1 - k,
    });
    return false;
  }

  reset(): void {
    for (const v of this.live.values()) this.parent.remove(v.group);
    this.live.clear();
    this.fired.clear();
  }

  sync(
    enemies: readonly Enemy[],
    tick: number,
    time: number,
    worldX: (simX: number) => number,
  ): void {
    const seen = new Set<number>();
    for (const e of enemies) {
      seen.add(e.id);
      let v = this.live.get(e.id);
      if (!v || v.kind !== e.kind) {
        if (v) this.parent.remove(v.group);
        v = build(e.kind, e.id);
        this.parent.add(v.group);
        this.live.set(e.id, v);
      }
      const since = e.struckTick >= 0 ? (tick - e.struckTick) / TICK_HZ : 99;
      const g = v.group;
      g.position.set(worldX(e.x), e.base, e.z);
      g.rotation.set(0, Math.PI, 0); // facing the runner
      g.visible = true;
      if (e.state === "scattered") {
        // Sent running by the whistle: scurry off fast to the alley's side.
        const t0 = this.scatterStart.get(e.id) ?? time;
        this.scatterStart.set(e.id, t0);
        const k = Math.min(1, (time - t0) / 0.8);
        const edge = (e.x > 0 ? -1 : 1) * 4.8;
        g.position.set(worldX(e.x) + (edge - worldX(e.x)) * k, e.base, e.z + 3 * k);
        g.rotation.set(0, Math.PI + ((edge > worldX(e.x) ? -1 : 1) * Math.PI) / 2, 0);
        if (v.kind === "rat") v.rat.pose(time * 2);
        if (k >= 1) g.visible = false;
        continue;
      }
      if (e.state === "defeated") {
        const done = this.defeatFx(v, e, since, worldX);
        if (done) {
          g.visible = false;
          continue;
        }
        continue;
      }
      const flinch = since < 0.25 ? 1 - since / 0.25 : 0;
      if (v.kind === "rat") v.rat.pose(time + e.id);
      else
        v.person.pose({
          time: time + e.id * 0.37,
          speed: 0,
          airborne: false,
          vy: 0,
          sliding: false,
          stumble: 0,
          lean: 0,
          flinch,
          walk: v.kind === "thug" || e.stepped,
        });
    }
    for (const [id, v] of this.live)
      if (!seen.has(id)) {
        this.parent.remove(v.group);
        this.live.delete(id);
        this.fired.delete(id);
      }
  }
}
