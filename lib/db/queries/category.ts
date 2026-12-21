import { and, eq } from "drizzle-orm";
import db from "..";
import { category, product, productImage, productModel } from "../schema";

export const getNavCategories = async () => {
  return await db
    .select({
      name: category.name,
      slug: category.slug,
    })
    .from(category);
};

export const getMenuCategoriesAndProducts = async () => {
  const rows = await db.query.category.findMany({
    columns: {
      name: true,
    },
    with: {
      productModels: {
        columns: {
          name: true,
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
    products: category.productModels.flatMap((model) =>
      model.products.map((product) => ({
        name: product.name,
        slug: product.slug,
        image: product.productImages[0]?.tall ?? null,
      })),
    ),
  }));
};

export const getCategoryBySlug = async (slug: string) => {
  return db
    .select({
      name: category.name,
      description: category.description,
      ogImage: category.ogImage,
      metaDescription: category.metaDescription,
      metaTitle: category.metaTitle,
    })
    .from(category)
    .where(eq(category.slug, slug));
};
