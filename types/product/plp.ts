import type {
  ProductBadge,
  ProductCategory,
  ProductFeature,
  ProductModel,
} from "./common";

export type PLPProduct = {
  name: string;
  slug: string;
  shortDescription: string;
  price: number;
  badges?: ProductBadge[];
  image: string;
  features: ProductFeature[];
  category: ProductCategory | null;
  model: ProductModel;
  modelLabel: string;
};
