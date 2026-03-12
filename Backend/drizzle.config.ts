import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./database/schema.ts",
  out: "./database/migrations",
  dialect: "postgresql",
  dbCredentials: {
    user: "event_manager",
    host: "localhost",
    database: "events_practice",
    password: "l23",
    port: 5432,
    ssl: false,
  },
});