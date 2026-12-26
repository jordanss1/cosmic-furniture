import type {
  ProductBadge,
  ProductCategoryObject,
  ProductFeature,
  ProductImages,
  ProductModel,
  ProductModelObject,
  ProductVideo,
} from "./common";
import type { PDPProductBenefit } from "./pdp";
import { PDPPromo } from "./promo";

export type Product = {
  id: number;
  name: string;
  slug: string;
  model: ProductModelObject;
  eyebrow: string;
  shortDescription: string;
  longDescription: string;
  features: ProductFeature[];
  price: number;
  benefits: PDPProductBenefit[];
  promo: PDPPromo;
  images: ProductImages;
  videos: ProductVideo[];
  categories: ProductCategoryObject[];
  badges?: ProductBadge[];
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  unitsSold: number;
};

export type { ProductFeature } from "./common";
