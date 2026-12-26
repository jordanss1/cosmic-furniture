import "server-only";
import { io } from "next/cache";

export const isDatabasePrerenderEnabled = () =>
  process.env.DB_PRERENDER === "true";

/**
 * When DB_PRERENDER is not explicitly enabled, keep database-backed content
 * out of build-time prerendering. During requests, io() resolves immediately
 * and the cached database queries run normally.
 */
export const deferDatabaseToRequest = async () => {
  if (!isDatabasePrerenderEnabled()) {
    await io();
  }
};
