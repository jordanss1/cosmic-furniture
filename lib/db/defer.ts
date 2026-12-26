import "server-only";
import { connection } from "next/server";

const requiredDatabaseEnv = [
  "DB_HOST",
  "DB_USERNAME",
  "DB_PASS",
  "DB_NAME",
] as const;

export const hasDatabaseConfig = () =>
  requiredDatabaseEnv.every((key) => Boolean(process.env[key]));

/**
 * Keep CI builds without database credentials from running cached queries
 * during prerendering. When credentials are available, allow the cached query
 * to participate in static prerendering / ISR instead.
 */
export const deferDatabaseToRequest = async () => {
  if (!hasDatabaseConfig()) {
    await connection();
  }
};
