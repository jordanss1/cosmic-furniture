import type { MetadataRoute } from "next";
import { deferDatabaseToRequest } from "@/lib/db/defer";

const getSiteUrl = () =>
  (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export default async function robots(): Promise<MetadataRoute.Robots> {
  await deferDatabaseToRequest();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/order-complete", "/order-complete/"],
    },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
