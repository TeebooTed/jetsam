// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Notices about new versions, and installing them where the system allows it without signing.
import { readFileSync, renameSync, writeFileSync } from "node:fs";
import { isNewer, latestVersion } from "./releases.mjs";

const DAY = 24 * 3600_000;

export class Updates {
  /**
   * `file` keeps the player's choice and the last answer. `install` is null where the player has to
   * run the new installer; otherwise install(onPercent) downloads the update and resolves when it's ready.
   */
  constructor({ file, version, fetchFn, url, install = null, onChange = () => {} }) {
    Object.assign(this, { file, version, fetchFn, url, install, onChange });
    this.saved = { on: true, checkedAt: 0, latest: null, version: null };
    this.phase = "idle"; // idle, downloading, ready, failed
    this.percent = 0;
    try {
      const { on, checkedAt, latest, version: ranBefore } = JSON.parse(readFileSync(file, "utf8"));
      this.saved = {
        on: on !== false,
        checkedAt: Number(checkedAt) || 0,
        latest: /^\d+\.\d+\.\d+$/.test(latest) ? latest : null,
        version: ranBefore,
      };
    } catch {
      /* first run, or an unreadable file: start again */
    }
  }

  state() {
    const { on, latest } = this.saved;
    const available = on && latest && isNewer(latest, this.version) ? latest : null;
    return { on, available, phase: this.phase, percent: this.percent, installs: !!this.install };
  }

  #save(change) {
    Object.assign(this.saved, change);
    writeFileSync(`${this.file}.tmp`, JSON.stringify(this.saved));
    renameSync(`${this.file}.tmp`, this.file);
  }

  turn(on) {
    this.#save({ on });
    if (on) return this.check();
  }

  /** Ask GitHub, at most once a day however often the app is opened. Being offline is normal, so it's silent. */
  async check() {
    const { on, checkedAt, version } = this.saved;
    const age = Date.now() - checkedAt;
    if (!on || (version === this.version && age >= 0 && age < DAY)) return;
    try {
      const latest = await latestVersion(this.fetchFn, this.url);
      this.#save({ latest, checkedAt: Date.now(), version: this.version });
      this.onChange();
    } catch {
      /* try again at the next check */
    }
  }

  /** Download the update. Resolves true when it's ready to install. */
  async download() {
    if (!this.install || this.phase === "downloading" || this.phase === "ready") return false;
    this.#phase("downloading");
    try {
      await this.install((percent) => {
        const whole = Math.floor(percent);
        if (whole === this.percent) return;
        this.percent = whole;
        this.onChange();
      });
      this.#phase("ready");
      return true;
    } catch (e) {
      console.error(`The update didn't download: ${e.message}`);
      this.#phase("failed");
      return false;
    }
  }
  #phase(phase) {
    this.phase = phase;
    this.percent = 0;
    this.onChange();
  }
}
