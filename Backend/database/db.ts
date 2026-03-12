import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

const pool = new Pool({
  user: "events_manager",
  host: "localhost",
  database: "events_practice",
  password: "l23",
  port: 5432,
});

export const db = drizzle(pool);