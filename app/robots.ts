import type { MetadataRoute } from "next";
import { connection } from "next/server";

const getSiteUrl = () =>
  (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export default async function robots(): Promise<MetadataRoute.Robots> {
  await connection();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/order-complete", "/order-complete/"],
    },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
