// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { SavePayload, Upgrades } from "@alleyrunner/shared";

/**
 * The connection to the game server (steps 6–7, the PopBlock way). The server deals the seed (the
 * day's for the Daily Alley), stamps each input with its own clock as it arrives, and replays the
 * run when it ends. The device only ever sends inputs and the tick it ended on, never a score.
 */

export type RunMode = "daily" | "endless";

export interface Started {
  runId: string;
  mode: RunMode;
  period: string;
  seed: number;
  upgrades: Upgrades;
}

/** The server's replay of a run (its numbers are the ones that count). */
export interface Checked {
  runId: string;
  mode: RunMode;
  period: string;
  seed: number;
  distance: number;
  score: number;
  caps: number;
  ranked: boolean;
  reason?: "bad_inputs" | "clock_ahead" | "clock_behind" | "too_fast";
}

/** What the server did with a logged-in player's checked run. */
export interface RunReceipt {
  saved: "saved" | "pending" | "failed";
  caps: number;
  newBest: { distance: boolean; score: boolean };
  achievements: { code: string; name: string }[];
  signedResult: boolean;
}

export class RunSession {
  private ws: WebSocket | null = null;
  private waiting: ((msg: Record<string, unknown>) => void)[] = [];
  onResult: (r: Checked) => void = () => undefined;
  onSaved: (
    receipt: RunReceipt,
    me: { save?: SavePayload | null } & Record<string, unknown>,
  ) => void = () => undefined;
  /** The connection dropped mid-run: the run can't be checked any more. */
  onLost: () => void = () => undefined;
  run: Started | null = null;

  private connect(): Promise<WebSocket> {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) return Promise.resolve(this.ws);
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(new URL("./ws", location.href).href.replace(/^http/, "ws"));
      const timer = setTimeout(() => {
        ws.close();
        reject(new Error("timeout"));
      }, 6000);
      ws.onopen = () => {
        clearTimeout(timer);
        this.ws = ws;
        resolve(ws);
      };
      ws.onerror = () => {
        clearTimeout(timer);
        reject(new Error("unreachable"));
      };
      ws.onclose = () => {
        if (this.ws === ws) this.ws = null;
        for (const w of this.waiting.splice(0)) w({ type: "error", error: "closed" });
        if (this.run) {
          this.run = null;
          this.onLost();
        }
      };
      ws.onmessage = (e) => this.receive(JSON.parse(String(e.data)) as Record<string, unknown>);
    });
  }

  private receive(msg: Record<string, unknown>): void {
    if (msg.type === "saved") return this.onSaved(msg.receipt as RunReceipt, msg.me as never);
    if (msg.type === "result") {
      this.run = null;
      return this.onResult(msg.result as Checked);
    }
    if (msg.type === "started" || msg.type === "error") this.waiting.shift()?.(msg);
  }

  /** Ask the server for a run: today's seed for the Daily Alley, a fresh one for Endless. */
  async start(mode: RunMode): Promise<Started> {
    const ws = await this.connect();
    const reply = await new Promise<Record<string, unknown>>((resolve) => {
      this.waiting.push(resolve);
      ws.send(JSON.stringify({ type: "start", mode }));
    });
    if (reply.type !== "started") throw new Error(String(reply.error ?? "refused"));
    this.run = reply as unknown as Started;
    return this.run;
  }

  /** Send one input right away: the server's clock stamps it when it arrives. */
  input(tick: number, input: number): void {
    if (!this.run || !this.ws) return;
    this.ws.send(JSON.stringify({ type: "input", runId: this.run.runId, tick, input }));
  }

  /** The run ended on this tick: the server replays it. */
  end(tick: number): void {
    if (!this.run || !this.ws) return;
    this.ws.send(JSON.stringify({ type: "end", runId: this.run.runId, tick }));
  }
}
