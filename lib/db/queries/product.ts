import { cacheLife } from "next/cache";

import { FacetAndSortObj, ProductCardRow, ProductListingRow } from "@/types/db";
import type { BenefitLabelName, BenefitValueName } from "@/types/benefit";
import type { Facet } from "@/types/plp";
import {
  CATEGORY_PAGE_SIZE,
  MAX_CATEGORY_PAGE,
  MAX_CATEGORY_PRICE,
  sanitizeCategoryIds,
} from "@/lib/plp-limits";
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
    id: true,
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
        id: true,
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
        id: true,
        name: true,
        label: true,
      },
      with: {
        categories: {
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
  features: { id: number; name: string; label: string; image: string }[],
): ProductFeature[] =>
  features.map((feature) => ({
    id: feature.id,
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
  model: {
    id: row.productModel?.id as number,
    label: row.productModel?.label as string,
    name: row.productModel?.name as ProductModel,
  },
  features: mapProductFeatures(row.productFeatures),
});

const mapProductListing = (row: ProductListingRow): PLPProduct => ({
  name: row.name,
  slug: row.slug,
  badges: (row.badges as ProductBadge[] | null) ?? undefined,
  price: row.price,
  shortDescription: row.shortDescription,
  image: row.productImages[0]?.tall ?? "",
  categories: (row.productModel?.categories ?? []).map(
    ({ name }) => name as ProductCategory,
  ),
  model: {
    id: row.productModel?.id as number,
    label: row.productModel?.label as string,
    name: row.productModel?.name as ProductModel,
  },
  features: row.productFeatures ? mapProductFeatures(row.productFeatures) : [],
});

export const getSitemapProducts = async () => {
  "use cache";

  cacheLife("days");

  const db = getDb();

  return db.query.product.findMany({
    columns: {
      slug: true,
    },
  });
};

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

const productFacetFeatureSelection = {
  columns: {
    id: true,
    name: true,
    label: true,
  },
} as const;

const categoryFacetSelection = {
  columns: {
    price: true,
  },
  with: {
    productModel: {
      columns: {
        id: true,
        name: true,
        label: true,
      },
    },
    productFeatures: productFacetFeatureSelection,
  },
} as const satisfies ProductQuerySelection;

const getCategoryFacetProducts = async (categoryId: number) => {
  "use cache";

  cacheLife("hours");

  const db = getDb();

  const rows = await db.query.product.findMany({
    where: {
      productModel: {
        productModelCategories: {
          categoryId: { eq: categoryId },
        },
      },
    },
    ...categoryFacetSelection,
  });

  return rows.flatMap((row) => {
    if (!row.productModel) return [];

    return [
      {
        price: row.price,
        model: {
          id: row.productModel.id,
          name: row.productModel.name as ProductModel,
          label: row.productModel.label,
        },
        features: row.productFeatures.map((feature) => ({
          id: feature.id,
          name: feature.name as BenefitValueName,
          label: feature.label as BenefitLabelName,
        })),
      },
    ];
  });
};

export const getCategoryFacets = async (
  categoryId: number,
  facets?: FacetAndSortObj | null,
): Promise<Facet[]> => {
  const {
    models: selectedModels = [],
    features: selectedFeatures = [],
    priceRange,
  } = facets ?? {};

  const products = await getCategoryFacetProducts(categoryId);

  const selectedModelIds = new Set(sanitizeCategoryIds(selectedModels));
  const selectedFeatureIds = new Set(sanitizeCategoryIds(selectedFeatures));
  const modelMap = new Map<
    number,
    { id: number; name: ProductModel; label: string; count: number }
  >();
  const featureMap = new Map<
    number,
    {
      id: number;
      name: BenefitValueName;
      label: BenefitLabelName;
      count: number;
    }
  >();

  for (const product of products) {
    if (!modelMap.has(product.model.id)) {
      modelMap.set(product.model.id, {
        id: product.model.id,
        name: product.model.name,
        label: product.model.label,
        count: 0,
      });
    }

    for (const feature of product.features) {
      if (!featureMap.has(feature.id)) {
        featureMap.set(feature.id, {
          id: feature.id,
          name: feature.name,
          label: feature.label,
          count: 0,
        });
      }
    }
  }

  let min = Infinity;
  let max = -Infinity;

  for (const product of products) {
    const matchesModels =
      selectedModelIds.size === 0 || selectedModelIds.has(product.model.id);
    const matchesFeatures =
      selectedFeatureIds.size === 0 ||
      product.features.some((feature) => selectedFeatureIds.has(feature.id));
    const matchesPrice =
      (priceRange?.min == null || product.price >= priceRange.min) &&
      (priceRange?.max == null || product.price <= priceRange.max);

    if (matchesFeatures && matchesPrice) {
      const model = modelMap.get(product.model.id);
      if (model) model.count += 1;
    }

    if (matchesModels && matchesPrice) {
      for (const feature of product.features) {
        const option = featureMap.get(feature.id);
        if (option) option.count += 1;
      }
    }

    if (matchesModels && matchesFeatures) {
      min = Math.min(min, product.price);
      max = Math.max(max, product.price);
    }
  }

  const models = Array.from(modelMap.values()).sort((a, b) =>
    a.label.localeCompare(b.label),
  );
  const features = Array.from(featureMap.values()).sort((a, b) =>
    a.label.localeCompare(b.label),
  );

  return [
    {
      id: "models",
      label: "Models",
      type: "checkbox",
      options: models.map((model) => ({
        id: String(model.id),
        label: model.label,
        value: model.name,
        count: model.count,
      })),
    },
    {
      id: "features",
      label: "Features",
      type: "checkbox",
      options: features.map((feature) => ({
        id: String(feature.id),
        label: feature.label,
        value: feature.name,
        count: feature.count,
      })),
    },
    {
      id: "price-range",
      label: "Price",
      type: "range",
      min: min === Infinity ? 0 : min,
      max: max === -Infinity ? 0 : max,
    },
  ];
};

export const getCategoryProducts = async (
  categoryId: number,
  facets?: FacetAndSortObj | null,
) => {
  "use cache";

  cacheLife("hours");

  const { features, priceRange, models, sort, page = 1 } = facets ?? {};

  const db = getDb();

  const currentPage =
    Number.isInteger(page) && page > 0 ? Math.min(page, MAX_CATEGORY_PAGE) : 1;
  const productsThroughPage = currentPage * CATEGORY_PAGE_SIZE;
  const safeModels = sanitizeCategoryIds(models);
  const safeFeatures = sanitizeCategoryIds(features);
  const clampPrice = (value: number | null | undefined) =>
    value != null && Number.isFinite(value)
      ? Math.min(Math.max(value, 0), MAX_CATEGORY_PRICE)
      : null;
  const minPrice = clampPrice(priceRange?.min);
  const maxPrice = clampPrice(priceRange?.max);

  const conditions = [
    {
      productModel: {
        productModelCategories: {
          categoryId: { eq: categoryId },
        },
      },
    },

    ...(minPrice != null ? [{ price: { gte: minPrice } }] : []),

    ...(maxPrice != null ? [{ price: { lte: maxPrice } }] : []),

    ...(safeModels.length
      ? [{ productModel: { id: { in: safeModels } } }]
      : []),

    ...(safeFeatures.length
      ? [
          {
            productFeatureAssignments: {
              productFeature: {
                id: { in: safeFeatures },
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
    limit: productsThroughPage + 1,
    offset: 0,
  });

  const hasMore = rows.length > productsThroughPage;
  const results = rows.slice(0, productsThroughPage);

  return { products: results.map(mapProductListing), hasMore };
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
  categoryId: number | null,
  productId: number,
) => {
  "use cache";

  cacheLife("hours");

  const db = getDb();

  const orConditions = [
    ...(modelId != null ? [{ productModel: { id: { eq: modelId } } }] : []),

    ...(categoryId != null
      ? [
          {
            productModel: {
              productModelCategories: {
                categoryId: { eq: categoryId },
              },
            },
          },
        ]
      : []),
  ];

  const rows = await db.query.product.findMany({
    where: {
      AND: [{ id: { ne: productId } }, { OR: orConditions }],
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
      id: true,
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
          categories: {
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

  if (!productModel) return null;

  const productImages = row.productImages.map(({ wide, tall }) => ({
    wide,
    tall,
  }));

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    model: {
      id: productModel.id,
      name: productModel.name as ProductModel,
      label: productModel.label,
    },
    eyebrow: productModel.eyebrow,
    longDescription: row.longDescription,
    price: row.price,
    categories: productModel.categories.map((category) => ({
      id: category.id,
      name: category.name as ProductCategory,
      slug: category.slug,
    })),
    benefits: row.benefits as PDPProductBenefit[],
    badges: (row.badges as ProductBadge[] | null) ?? undefined,
    images: productImages,
    videos: row.productVideos,
    promo: {
      eyebrow: productModel.productModelPromo?.eyebrow as string,
      heading: productModel.productModelPromo?.heading as string,
      image: productModel.productModelPromo?.image as string,
    },
    metaTitle: row.metaTitle,
    metaDescription: row.metaDescription,
    ogImage: row.ogImage,
  };
};
