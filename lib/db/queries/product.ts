import { cacheLife } from "next/cache";
import db from "..";

import { FacetAndSortObj, ProductCardRow, ProductListingRow } from "@/types/db";
import { ProductFeature, ProductModel } from "@/types/product";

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
  features: row.productFeatures.map((feature): ProductFeature => ({
    name: feature.name as ProductFeature["name"],
    label: feature.label as ProductFeature["label"],
    image: feature.image,
  })),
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
  "use cache";

  cacheLife("hours");

  const productData = await db.query.product.findFirst({
    where: {
      name: { eq: name },
    },
    ...productCardSelection,
  });

  return productData ? mapProductCard(productData) : null;
};

export const getCategoryProducts = async (
  categoryId: number,
  facets?: FacetAndSortObj,
) => {
  "use cache";

  cacheLife("hours");

  const { featureIds, priceRange, modelIds, sort } = facets ?? {};

  const conditions = [
    {
      productModel: {
        category: {
          id: { eq: categoryId },
        },
      },
    },

    ...(priceRange?.min != null ? [{ price: { gte: priceRange.min } }] : []),

    ...(priceRange?.max != null ? [{ price: { lte: priceRange.max } }] : []),

    ...(modelIds?.length ? [{ productModel: { id: { in: modelIds } } }] : []),

    ...(featureIds?.length
      ? [
          {
            productFeatureAssignments: {
              productFeature: {
                id: { in: featureIds },
              },
            },
          },
        ]
      : []),
  ];

  const rows = await db.query.product.findMany({
    where: {
      AND: conditions,
    },
    orderBy: (product, { asc, desc }) => {
      switch (sort?.value) {
        case "price-asc":
          return [asc(product.price)];
        case "price-desc":
          return [desc(product.price)];
        default:
          return [];
      }
    },
    ...productListingSelection,
  });

  return rows.map(mapProductListing);
};

const getProductsByModelQuery = async (where: {
  id?: number;
  name?: string;
}) => {
  const rows = await db.query.product.findMany({
    where: {
      productModel: where,
    },
    ...productCardSelection,
  });

  return rows.map(mapProductCard);
};

export const getProductsByModelId = async (modelId: number) => {
  "use cache";

  cacheLife("hours");

  return getProductsByModelQuery({ id: modelId });
};

export const getProductsByModelName = async (modelName: ProductModel) => {
  "use cache";

  cacheLife("hours");

  return getProductsByModelQuery({ name: modelName });
};

export const getBestSellingProducts = async () => {
  "use cache";

  cacheLife("days");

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
  "use cache";

  cacheLife("hours");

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
