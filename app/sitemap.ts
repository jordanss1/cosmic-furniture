import type { MetadataRoute } from "next";
import { deferDatabaseToRequest } from "@/lib/db/defer";
import { getCategories } from "@/lib/db/queries/category";
import { getSitemapProducts } from "@/lib/db/queries/product";

const getSiteUrl = () =>
  (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await deferDatabaseToRequest();

  const siteUrl = getSiteUrl();

  const getPageUrl = (slug: string) =>
    `${siteUrl}/${slug.replace(/^\/+|\/+$/g, "")}`;

  const [categories, products] = await Promise.all([
    getCategories(),
    getSitemapProducts(),
  ]);

  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  entries.set(siteUrl, {
    url: siteUrl,
    changeFrequency: "weekly",
    priority: 1,
  });

  for (const category of categories) {
    const url = getPageUrl(category.slug);

    entries.set(url, {
      url,
      changeFrequency: "weekly",
      priority: category.slug === "all-furniture" ? 0.9 : 0.8,
    });
  }

  for (const product of products) {
    const url = getPageUrl(product.slug);

    entries.set(url, {
      url,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return Array.from(entries.values());
}
