import {
  getCategoryLinks,
  getCategories,
  getCategoryPageBySlug,
} from "@/lib/db/queries/category";
import { SortOption } from "./plp";
import type { ProductModel } from "./product";
import {
  getProductBySlug,
  getProductsByModelName,
  getProductsByNames,
} from "@/lib/db/queries/product";

export type MenuCategory = {
  category: string;
  products: {
    name: string;
    slug: string;
    image: string;
    model: ProductModel;
    modelLabel: string;
  }[];
};

export type ProductCardRow = {
  name: string;
  slug: string;
  badges: unknown;
  productModel?: { name: string; label: string; eyebrow: string } | null;
  productImages: { wide: string }[];
  productFeatures: { name: string; label: string; image: string }[];
};

export type ProductListingRow = {
  name: string;
  slug: string;
  shortDescription: string;
  price: number;
  badges: unknown;
  productImages: { tall: string }[];
  productModel: {
    name: string;
    label: string;
    category: { name: string } | null;
  } | null;
  productFeatures?: { name: string; label: string; image: string }[];
};

export type NavLinksReturn = Awaited<ReturnType<typeof getCategories>>;
export type CategoryLinksReturnType = Awaited<
  ReturnType<typeof getCategoryLinks>
>;
export type ProductsByModelReturn = Awaited<
  ReturnType<typeof getProductsByModelName>
>;
export type ProductsByNamesReturn = Awaited<
  ReturnType<typeof getProductsByNames>
>;
export type CategoryPageBySlugReturn = Awaited<
  ReturnType<typeof getCategoryPageBySlug>
>[number];
export type ProductPageBySlugReturn = NonNullable<
  Awaited<ReturnType<typeof getProductBySlug>>
>;

export type ModelFacet = {
  modelIds: number[];
};
export type FeatureFacet = {
  featureIds: number[];
};
export type PriceFacet = {
  priceRange: { min: number; max: number };
};

export type FacetAndSortObj = ModelFacet &
  FeatureFacet &
  PriceFacet & { sort: Pick<SortOption, "value"> };
