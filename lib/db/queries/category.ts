import { cache } from "react";
import { eq } from "drizzle-orm";
import { category } from "../schema";
import { cacheLife } from "next/cache";
import getDb from "..";

export const getCategories = async () => {
  "use cache";

  cacheLife("days");

  const db = getDb();

  return await db
    .select({
      name: category.name,
      slug: category.slug,
    })
    .from(category);
};

export const getCategoryLinks = async () => {
  "use cache";

  cacheLife("days");

  const db = getDb();

  const rows = await db.query.category.findMany({
    columns: {
      name: true,
      slug: true,
    },
    with: {
      productModels: {
        columns: {
          name: true,
          label: true,
        },
        with: {
          products: {
            columns: {
              name: true,
              slug: true,
            },
            with: {
              productImages: {
                columns: {
                  tall: true,
                },
                where: {
                  isDefault: { eq: true },
                },
              },
            },
          },
        },
      },
    },
  });

  return rows.map((category) => ({
    category: category.name,
    categorySlug: category.slug,
    products: category.productModels.flatMap((model) =>
      model.products.map((product) => ({
        name: product.name,
        slug: product.slug,
        image: product.productImages[0]?.tall ?? null,
        model: model.name,
        modelLabel: model.label,
      })),
    ),
  }));
};

export const getMenuLinks = cache(getCategoryLinks);

export const getCategoryPageBySlug = async (slug: string) => {
  "use cache";

  cacheLife("days");

  const db = getDb();

  return db
    .select({
      id: category.id,
      name: category.name,
      description: category.description,
      ogImage: category.ogImage,
      metaDescription: category.metaDescription,
      metaTitle: category.metaTitle,
    })
    .from(category)
    .where(eq(category.slug, slug));
};
