import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";

export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  location: text("location").notNull(),
  date: timestamp("date").notNull(),
  createdAt: timestamp("createdAt").notNull(),
});

export const attendees = pgTable("attendees", {
    id: serial("id").primaryKey(),
    name: text("name"),
    email: text("email").notNull(), 
    eventId: integer("eventId").references(() => events.id).notNull(),
});

export type Events = typeof events.$inferSelect;
export type NewEvent = typeof events.$inferInsert;
export type Attendees = typeof events.$inferSelect;
export type NewAttendee = typeof events.$inferInsert;