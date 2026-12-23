import type {
  ProductBadge,
  ProductCategoryObject,
  ProductFeature,
  ProductImages,
  ProductModel,
  ProductVideo,
} from "./common";
import type { PDPProductBenefit } from "./pdp";

export type Product = {
  name: string;
  slug: string;
  model: ProductModel;
  modelLabel: string;
  eyebrow: string;
  shortDescription: string;
  longDescription: string;
  features: ProductFeature[];
  price: string | number;
  benefits: PDPProductBenefit[];
  images: ProductImages;
  videos: ProductVideo[];
  category: ProductCategoryObject;
  badges?: ProductBadge[];
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  unitsSold: number;
};

export type { ProductFeature } from "./common";
