import type { Product } from "./base";
import type { ProductImage } from "./common";

export type ProductMediaItem =
  | {
      type: "image";
      src: ProductImage;
    }
  | {
      type: "video";
      src: string;
    };

export type PDPProduct = Pick<
  Product,
  | "name"
  | "slug"
  | "model"
  | "eyebrow"
  | "longDescription"
  | "price"
  | "benefits"
  | "images"
  | "videos"
  | "category"
  | "badges"
>;
