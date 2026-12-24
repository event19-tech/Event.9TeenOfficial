import fs from "fs/promises";
import path from "path";
import { ENV, INQUIRIES_FILE } from "../config/env.js";

/**
 * Repository abstraction for inquiry persistence.
 * Uses serialized promise queue + atomic temp-file rename to prevent concurrent write corruption.
 * Designed so MongoDB or PostgreSQL can replace this module without changing service/controller logic.
 */
class JsonInquiryRepository {
  constructor(filePath) {
    this.filePath = filePath;
    this.writeQueue = Promise.resolve();
  }

  async _readAllUnsafe() {
    try {
      const raw = await fs.readFile(this.filePath, "utf-8");
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      if (err.code === "ENOENT") return [];
      throw err;
    }
  }

  async _atomicWriteUnsafe(records) {
    const dir = path.dirname(this.filePath);
    const tmpPath = path.join(dir, `.inquiries.${Date.now()}.${Math.random().toString(36).slice(2)}.tmp`);
    await fs.writeFile(tmpPath, JSON.stringify(records, null, 2), "utf-8");
    await fs.rename(tmpPath, this.filePath);
  }

  async save(record) {
    const run = async () => {
      const existing = await this._readAllUnsafe();
      const cutoffMs = Date.now() - ENV.INQUIRY_RETENTION_DAYS * 24 * 60 * 60 * 1000;

      // Apply retention policy & cap local JSON size
      const retained = existing.filter((item) => {
        const ts = Date.parse(item.createdAt);
        return Number.isNaN(ts) || ts >= cutoffMs;
      });

      const updated = [record, ...retained].slice(0, 1000);
      await this._atomicWriteUnsafe(updated);
      return record;
    };

    this.writeQueue = this.writeQueue.then(run, run);
    return this.writeQueue;
  }
}

export const inquiryRepository = new JsonInquiryRepository(INQUIRIES_FILE);
