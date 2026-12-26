import type { MetadataRoute } from "next";

const getSiteUrl = () =>
  (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/order-complete", "/order-complete/"],
    },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
