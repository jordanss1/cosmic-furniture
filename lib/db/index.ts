import "server-only";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

import * as schema from "./schema";
import { relations } from "./relations";

const requiredEnv = ["DB_HOST", "DB_USERNAME", "DB_PASS", "DB_NAME"] as const;

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

const poolConnection = mysql.createPool({
  host: process.env.DB_HOST!,
  user: process.env.DB_USERNAME!,
  password: process.env.DB_PASS!,
  database: process.env.DB_NAME!,
  connectionLimit: 7,
  waitForConnections: true,
  queueLimit: 0,
  allowPublicKeyRetrieval: true,
});

const db = drizzle({
  client: poolConnection,
  relations,
  ...schema,
});

export default db;
