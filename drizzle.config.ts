import { config as loadEnv } from "dotenv";
import { type Config } from "drizzle-kit";

loadEnv({ path: ".env.local" });

export default {
  schema: "./src/server/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
} satisfies Config;
