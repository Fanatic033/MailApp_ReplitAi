import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const emails = pgTable("emails", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sender: text("sender").notNull(),
  subject: text("subject").notNull(),
  preview: text("preview").notNull(),
  category: text("category").notNull(),
  readTime: integer("read_time").notNull(),
  priority: text("priority").default("unassigned"), // "high", "medium", "low", "archive", "unassigned"
  isRead: integer("is_read").notNull().default(0), // 0 for false, 1 for true
  receivedAt: timestamp("received_at").notNull().defaultNow(),
});

export const insertEmailSchema = createInsertSchema(emails).omit({
  id: true,
  receivedAt: true,
});

export const updateEmailPrioritySchema = z.object({
  id: z.string(),
  priority: z.enum(["high", "medium", "low", "archive", "unassigned"]),
});

export const bulkUpdateEmailsSchema = z.object({
  ids: z.array(z.string()),
  priority: z.enum(["high", "medium", "low", "archive", "unassigned"]).optional(),
  isRead: z.boolean().optional(),
});

export type InsertEmail = z.infer<typeof insertEmailSchema>;
export type Email = typeof emails.$inferSelect;
export type UpdateEmailPriority = z.infer<typeof updateEmailPrioritySchema>;
export type BulkUpdateEmails = z.infer<typeof bulkUpdateEmailsSchema>;
