// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { Move, RunResult } from "@popblock/shared";

/**
 * The connection to the game server for ranked runs (Daily Dash, Weekly Gauntlet). The server
 * deals the seed, timestamps each move as it arrives and replays the run; the device only ever
 * sends moves, never a score or a time.
 */

export type RankedMode = "daily" | "weekly";
/** Classic runs go through the server too when the player is logged in (so they can be saved). */
export type ServerMode = RankedMode | "classic";

/** What the server did with a logged-in player's checked run (step 5). */
export interface RunReceipt {
  saved: "saved" | "pending" | "failed";
  newBest: boolean;
  fasterSplits: number[];
  unlocks: string[];
  signedResult: boolean;
}

export interface Started {
  runId: string;
  mode: ServerMode;
  period: string;
  seed: number;
}
export interface Finished extends RunResult {
  runId: string;
  mode: ServerMode;
  period: string;
}

export class RankedSession {
  private ws: WebSocket | null = null;
  private waiting: ((msg: Record<string, unknown>) => void)[] = [];
  /** Called once the server has checked the run. */
  onResult: (r: Finished) => void = () => undefined;
  /** Called when a logged-in player's run has been signed into their pod. */
  onSaved: (receipt: RunReceipt, me: unknown) => void = () => undefined;
  /** Called if the connection drops mid-run. */
  onLost: () => void = () => undefined;
  run: Started | null = null;

  private url(): string {
    return new URL("./ws", location.href).href.replace(/^http/, "ws");
  }

  private connect(): Promise<WebSocket> {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) return Promise.resolve(this.ws);
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(this.url());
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
        if (this.run) {
          this.run = null;
          this.onLost();
        }
      };
      ws.onmessage = (e) => this.receive(JSON.parse(String(e.data)) as Record<string, unknown>);
    });
  }

  private receive(msg: Record<string, unknown>): void {
    if (msg.type === "saved") {
      this.onSaved(msg.receipt as RunReceipt, msg.me);
      return;
    }
    if (msg.type === "result" || (msg.type === "rejected" && msg.result)) {
      this.run = null;
      this.onResult(msg.result as Finished);
      return;
    }
    if (msg.type === "started" || msg.type === "error") this.waiting.shift()?.(msg);
  }

  /** Ask the server for today's (or this week's) seed and start a ranked run. */
  async start(mode: ServerMode): Promise<Started> {
    const ws = await this.connect();
    const reply = await new Promise<Record<string, unknown>>((resolve) => {
      this.waiting.push(resolve);
      ws.send(JSON.stringify({ type: "start", mode }));
    });
    if (reply.type !== "started") throw new Error(String(reply.error ?? "refused"));
    this.run = reply as unknown as Started;
    return this.run;
  }

  /** Send one move, right away: the server's clock times it when it arrives. */
  move(m: Move): void {
    if (!this.run || !this.ws) return;
    this.ws.send(JSON.stringify({ type: "move", runId: this.run.runId, move: m }));
  }

  /** Stop early: the server checks what was played so far. */
  end(): void {
    if (!this.run || !this.ws) return;
    this.ws.send(JSON.stringify({ type: "end", runId: this.run.runId }));
  }

  /** Leave a run without checking it (switching modes). */
  abandon(): void {
    this.run = null;
    this.ws?.close();
    this.ws = null;
  }
}
