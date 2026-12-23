import { cache } from "react";
import { getCategoryPageBySlug } from "./category";
import { getProductBySlug } from "./product";

export const getPageBySlug = cache(async (slug: string) => {
  const [category] = await getCategoryPageBySlug(slug);

  if (category) {
    return { type: "category" as const, data: category };
  }

  const product = await getProductBySlug(slug);

  if (product) {
    return { type: "product" as const, data: product };
  }

  return null;
});
