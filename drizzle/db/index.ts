import "dotenv/config"

import { drizzle } from "drizzle-orm/node-postgres"

import * as schema from "./schema"

// Keep the app buildable when the database has not been configured yet.
// Database-backed features will need a real DATABASE_URL at runtime.
const configuredDatabaseUrl = process.env.DATABASE_URL
const databaseUrl =
  configuredDatabaseUrl && /^postgres(ql)?:\/\//i.test(configuredDatabaseUrl)
    ? configuredDatabaseUrl
    : "postgresql://placeholder:placeholder@127.0.0.1:5432/placeholder"

export const db = drizzle(databaseUrl, {
  schema,
})
