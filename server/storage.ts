import { type WhitelistEntry, type InsertWhitelistEntry } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getWhitelistEntry(wallet: string): Promise<WhitelistEntry | undefined>;
  createWhitelistEntry(entry: InsertWhitelistEntry): Promise<WhitelistEntry>;
  getAllWhitelistEntries(): Promise<WhitelistEntry[]>;
}

export class MemStorage implements IStorage {
  private whitelistEntries: Map<string, WhitelistEntry>;

  constructor() {
    this.whitelistEntries = new Map();
  }

  async getWhitelistEntry(wallet: string): Promise<WhitelistEntry | undefined> {
    return Array.from(this.whitelistEntries.values()).find(
      (entry) => entry.wallet === wallet,
    );
  }

  async createWhitelistEntry(insertEntry: InsertWhitelistEntry): Promise<WhitelistEntry> {
    const id = randomUUID();
    const entry: WhitelistEntry = {
      ...insertEntry,
      id,
      createdAt: new Date(),
    };
    this.whitelistEntries.set(id, entry);
    return entry;
  }

  async getAllWhitelistEntries(): Promise<WhitelistEntry[]> {
    return Array.from(this.whitelistEntries.values());
  }
}

export const storage = new MemStorage();
