import type {
  ProductBadge,
  ProductCategory,
  ProductFeature,
  ProductModelObject,
} from "./common";

export type PLPProduct = {
  name: string;
  slug: string;
  shortDescription: string;
  price: number;
  badges?: ProductBadge[];
  image: string;
  features: ProductFeature[];
  categories: ProductCategory[];
  model: ProductModelObject;
};
