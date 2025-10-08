import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const whitelistEntries = pgTable("whitelist_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  wallet: text("wallet").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertWhitelistEntrySchema = createInsertSchema(whitelistEntries).pick({
  wallet: true,
});

export type InsertWhitelistEntry = z.infer<typeof insertWhitelistEntrySchema>;
export type WhitelistEntry = typeof whitelistEntries.$inferSelect;
