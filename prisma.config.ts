import "dotenv/config";
import { defineConfig } from "prisma/config";

// The CLI (migrate, studio) uses Supabase's direct / session connection.
// The app at runtime uses DATABASE_URL (the pooled connection) via src/lib/db.ts.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DIRECT_URL"] ?? process.env["DATABASE_URL"],
  },
});
