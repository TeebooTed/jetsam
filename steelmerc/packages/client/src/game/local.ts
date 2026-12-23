// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  CLIENT_DT,
  step,
  type InputFrame,
  type SimEvent,
  type WorldState,
} from "@steelmerc/shared";
import type { Ping } from "../hud/pings";
import type { Input } from "../input/input";
import type { GameFrame, GameSource } from "./source";

const MAX_STEPS_PER_FRAME = 8;

/** Offline play: the shared simulation runs in the browser at 60 Hz (M1–M3 behavior). */
export class LocalSource implements GameSource {
  rosterVersion = 0;
  private prev: WorldState;
  private acc = 0;

  constructor(
    private world: WorldState,
    readonly playerId: string,
    readonly mode: "range" | "ffa" | "team" | "survival",
  ) {
    this.prev = world;
  }

  status(): string | null {
    return null;
  }

  frame(frameDt: number, input: Input, inputEnabled: boolean): GameFrame {
    this.acc += frameDt;
    const events: SimEvent[] = [];
    let steps = 0;
    while (this.acc >= CLIENT_DT && steps < MAX_STEPS_PER_FRAME) {
      const me = this.world.mechs.find((m) => m.id === this.playerId)!;
      const inputs: Record<string, InputFrame> = {};
      if (inputEnabled && !me.destroyed) inputs[this.playerId] = input.frame(me);
      this.prev = this.world;
      this.world = step(this.world, inputs, CLIENT_DT);
      events.push(...this.world.events);
      this.acc -= CLIENT_DT;
      steps++;
    }
    if (steps === MAX_STEPS_PER_FRAME) this.acc = 0;
    return { world: this.world, prev: this.prev, alpha: this.acc / CLIENT_DT, events };
  }

  paintOf(): null {
    return null;
  }

  leave(): void {}

  private pings: Ping[] = [];
  sendPing(p: Ping): void {
    this.pings.push(p);
  }
  takePings(): Ping[] {
    return this.pings.splice(0);
  }

  /** Dev hook access. */
  get current(): WorldState {
    return this.world;
  }
}
