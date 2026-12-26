import "server-only";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

import * as schema from "./schema";
import { relations } from "./relations";

const getDatabaseConfig = () => {
  const requiredEnv = ["DB_HOST", "DB_USERNAME", "DB_PASS", "DB_NAME"] as const;

  for (const key of requiredEnv) {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }

  const port = Number(process.env.DB_PORT ?? "3306");

  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error("Invalid DB_PORT environment variable");
  }

  return {
    host: process.env.DB_HOST!,
    port,
    user: process.env.DB_USERNAME!,
    password: process.env.DB_PASS!,
    database: process.env.DB_NAME!,
  };
};

const createDatabase = () => {
  const poolConnection = mysql.createPool({
    ...getDatabaseConfig(),
    connectionLimit: 7,
    waitForConnections: true,
    queueLimit: 0,
    allowPublicKeyRetrieval: true,
  });

  return drizzle({
    client: poolConnection,
    relations,
    ...schema,
  });
};

let db: ReturnType<typeof createDatabase> | undefined;

const getDb = () => {
  db ??= createDatabase();
  return db;
};

export default getDb;
