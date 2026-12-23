import { cacheLife } from "next/cache";

import { FacetAndSortObj, ProductCardRow, ProductListingRow } from "@/types/db";
import {
  PDPProductBenefit,
  PLPProduct,
  ProductBadge,
  ProductCategory,
  ProductFeature,
  ProductModel,
} from "@/types/product";
import getDb from "..";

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

type Database = ReturnType<typeof getDb>;
type ProductQuerySelection = NonNullable<
  Parameters<Database["query"]["product"]["findMany"]>[0]
>;

const productCardSelection = {
  columns: {
    name: true,
    slug: true,
    badges: true,
  },
  with: {
    productModel: {
      columns: {
        name: true,
        label: true,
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
} as const satisfies ProductQuerySelection;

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
    productModel: {
      columns: {
        name: true,
        label: true,
      },
      with: {
        category: {
          columns: {
            name: true,
          },
        },
      },
    },
  },
} as const satisfies ProductQuerySelection;

const categoryProductListingSelection = {
  ...productListingSelection,
  with: {
    ...productListingSelection.with,
    productFeatures: productFeatureSelection,
  },
} as const satisfies ProductQuerySelection;

const mapProductFeatures = (
  features: { name: string; label: string; image: string }[],
): ProductFeature[] =>
  features.map((feature) => ({
    name: feature.name as ProductFeature["name"],
    label: feature.label as ProductFeature["label"],
    image: feature.image,
  }));

const mapProductCard = (row: ProductCardRow) => ({
  name: row.name,
  slug: row.slug,
  badges: row.badges,
  image: row.productImages[0]?.wide ?? null,
  eyebrow: row.productModel?.eyebrow ?? null,
  model: row.productModel?.name ?? null,
  modelLabel: row.productModel?.label ?? null,
  features: mapProductFeatures(row.productFeatures),
});

const mapProductListing = (row: ProductListingRow): PLPProduct => ({
  name: row.name,
  slug: row.slug,
  badges: (row.badges as ProductBadge[] | null) ?? undefined,
  price: row.price,
  shortDescription: row.shortDescription,
  image: row.productImages[0]?.tall ?? "",
  category:
    (row.productModel?.category?.name as ProductCategory | null) ?? null,
  model: row.productModel?.name as ProductModel,
  modelLabel: row.productModel?.label ?? "",
  features: row.productFeatures ? mapProductFeatures(row.productFeatures) : [],
});

export const getProductsByNames = async (names: string[]) => {
  "use cache";

  cacheLife("hours");

  if (names.length === 0) return [];

  const db = getDb();

  const products = await db.query.product.findMany({
    where: {
      name: { in: names },
    },
    ...productCardSelection,
  });

  return products.map(mapProductCard);
};

export const getCategoryProducts = async (
  categoryId: number,
  facets?: FacetAndSortObj,
) => {
  "use cache";

  cacheLife("hours");

  const { featureIds, priceRange, modelIds, sort } = facets ?? {};

  const db = getDb();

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
    ...categoryProductListingSelection,
  });

  return rows.map(mapProductListing);
};

const getProductsByModelQuery = async (where: {
  id?: number;
  name?: string;
}) => {
  const db = getDb();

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

  const db = getDb();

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
  const db = getDb();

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

  const db = getDb();

  const row = await db.query.product.findFirst({
    where: {
      slug: { eq: slug },
    },
    columns: {
      name: true,
      slug: true,
      badges: true,
      ogImage: true,
      price: true,
      longDescription: true,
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
          label: true,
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

  const productModel = row.productModel;

  if (!productModel?.category) return null;

  const productImages = row.productImages.map(({ wide, tall }) => ({
    wide,
    tall,
  }));

  return {
    name: row.name,
    slug: row.slug,
    model: productModel.name as ProductModel,
    modelLabel: productModel.label,
    eyebrow: productModel.eyebrow,
    longDescription: row.longDescription,
    price: row.price,
    category: {
      id: productModel.category.id,
      name: productModel.category.name as ProductCategory,
      slug: productModel.category.slug,
    },
    benefits: row.benefits as PDPProductBenefit[],
    badges: (row.badges as ProductBadge[] | null) ?? undefined,
    images: productImages,
    videos: row.productVideos,
    promo: {
      eyebrow: productModel.productModelPromo?.eyebrow,
      heading: productModel.productModelPromo?.heading,
      image: productModel.productModelPromo?.image,
    },
    metaTitle: row.metaTitle,
    metaDescription: row.metaDescription,
    ogImage: row.ogImage,
  };
};
