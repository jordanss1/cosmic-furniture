import type {
  ProductBadge,
  ProductCategoryObject,
  ProductFeature,
  ProductImage,
  ProductModel,
  ProductVideo,
} from "./common";
import { PDPProductBenefit } from "./pdp";

export type Product = {
  name: string;
  slug: string;
  model: ProductModel;
  eyebrow: string;
  shortDescription: string;
  longDescription: string;
  features: ProductFeature[];
  price: string | number;
  benefits: PDPProductBenefit[];
  images: ProductImage[];
  videos: ProductVideo[];
  category: ProductCategoryObject;
  badges?: ProductBadge[];
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  unitsSold: number;
};

export type { ProductFeature } from "./common";
