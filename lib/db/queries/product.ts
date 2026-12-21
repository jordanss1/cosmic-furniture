import db from "..";

import { ProductCardRow, ProductListingRow } from "@/types/db";

const defaultImageSelection = {
  where: { isDefault: { eq: true } },
} as const;

const productFeatureSelection = {
  columns: {
    name: true,
    label: true,
    image: true,
  },
} as const;

const productCardSelection = {
  columns: {
    name: true,
    slug: true,
    badges: true,
  },
  with: {
    productModel: {
      columns: {
        eyebrow: true,
      },
    },
    productImages: {
      ...defaultImageSelection,
      columns: {
        wide: true,
      },
    },
    productFeatures: productFeatureSelection,
  },
} as const;

const productListingSelection = {
  columns: {
    name: true,
    slug: true,
    shortDescription: true,
    price: true,
    badges: true,
  },
  with: {
    productImages: {
      ...defaultImageSelection,
      columns: {
        tall: true,
      },
    },
  },
} as const;

const mapProductCard = (row: ProductCardRow) => ({
  name: row.name,
  slug: row.slug,
  badges: row.badges,
  image: row.productImages[0]?.wide ?? null,
  eyebrow: row.productModel?.eyebrow ?? null,
  features: row.productFeatures,
});

const mapProductListing = (row: ProductListingRow) => ({
  name: row.name,
  slug: row.slug,
  badges: row.badges,
  price: row.price,
  shortDescription: row.shortDescription,
  image: row.productImages[0]?.tall ?? null,
});

export const getProductByName = async (name: string) => {
  const productData = await db.query.product.findFirst({
    where: {
      name: { eq: name },
    },
    ...productCardSelection,
  });

  return productData ? mapProductCard(productData) : null;
};

export const getCategoryProducts = async () => {};

export const getProductsByModel = async (modelId: number) => {
  const rows = await db.query.product.findMany({
    where: {
      productModel: {
        id: modelId,
      },
    },
    ...productCardSelection,
  });

  return rows.map(mapProductCard);
};

export const getBestSellingProducts = async () => {
  const rows = await db.query.product.findMany({
    where: {
      unitsSold: { gt: 10000 },
    },
    ...productListingSelection,
  });

  return rows.map(mapProductListing);
};

export const getSimilarProducts = async (
  modelId: number,
  categoryId: number,
) => {
  const rows = await db.query.product.findMany({
    where: {
      OR: [
        {
          productModel: {
            id: { eq: modelId },
          },
        },
        {
          productModel: {
            category: {
              id: categoryId,
            },
          },
        },
      ],
    },
    ...productListingSelection,
  });

  return rows.map(mapProductListing);
};

export const getProductBySlug = async (slug: string) => {
  const row = await db.query.product.findFirst({
    where: {
      slug: { eq: slug },
    },
    columns: {
      name: true,
      slug: true,
      badges: true,
      ogImage: true,
      metaDescription: true,
      metaTitle: true,
      benefits: true,
    },
    with: {
      productModel: {
        columns: {
          id: true,
          eyebrow: true,
          name: true,
        },
        with: {
          category: {
            columns: {
              id: true,
              name: true,
              slug: true,
            },
          },
          productModelPromo: {
            columns: {
              heading: true,
              eyebrow: true,
              image: true,
            },
          },
        },
      },
      productImages: {
        columns: {
          wide: true,
          tall: true,
        },
        orderBy: {
          position: "asc",
        },
      },
      productVideos: {
        columns: {
          src: true,
        },
        orderBy: {
          position: "asc",
        },
      },
    },
  });

  if (!row) return null;

  return {
    name: row.name,
    slug: row.slug,
    eyebrow: row.productModel?.eyebrow,
    category: {
      id: row.productModel?.category?.id,
      name: row.productModel?.category?.name,
      slug: row.productModel?.category?.slug,
    },
    model: {
      id: row.productModel?.id,
      name: row.productModel?.name,
    },
    benefits: row.benefits,
    badges: row.badges,
    images: row.productImages,
    videos: row.productVideos,
    promo: {
      eyebrow: row.productModel?.productModelPromo?.eyebrow,
      heading: row.productModel?.productModelPromo?.heading,
      image: row.productModel?.productModelPromo?.image,
    },
    metaTitle: row.metaTitle,
    metaDescription: row.metaDescription,
    ogImage: row.ogImage,
  };
};
