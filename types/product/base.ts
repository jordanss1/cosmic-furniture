import type { PDPProductBenefit } from "./benefit";
import type {
  ProductBadge,
  ProductCategoryObject,
  ProductFeature,
  ProductImages,
  ProductModel,
} from "./common";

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
  images: ProductImages;
  videos: string[];
  category: ProductCategoryObject;
  badges?: ProductBadge[];
};

export type { ProductFeature } from "./common";
