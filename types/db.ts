import { getCategoryLinks, getNavCategories } from "@/lib/db/queries/category";
import { SortOption } from "./plp";
import { getProductsByModelName } from "@/lib/db/queries/product";

export type MenuCategory = {
  category: string;
  products: {
    name: string;
    slug: string;
    image: string;
  }[];
};

export type ProductCardRow = {
  name: string;
  slug: string;
  badges: unknown;
  productModel?: { eyebrow: string } | null;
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
};

export type NavLinksReturnType = Awaited<ReturnType<typeof getNavCategories>>;
export type CategoryLinksReturnType = Awaited<
  ReturnType<typeof getCategoryLinks>
>;
export type ProductsByModelReturnType = Awaited<
  ReturnType<typeof getProductsByModelName>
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
