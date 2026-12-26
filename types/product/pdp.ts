import type { IconName } from "../icon";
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

export type PDPProductBenefit = {
  title: string;
  description: string;
  visual:
    | {
        type: "svg";
        name: IconName;
      }
    | {
        type: "image";
        src: string;
      };
};

export type PDPProduct = Pick<
  Product,
  | "id"
  | "name"
  | "slug"
  | "model"
  | "eyebrow"
  | "longDescription"
  | "price"
  | "benefits"
  | "videos"
  | "categories"
  | "badges"
  | "metaTitle"
  | "metaDescription"
  | "ogImage"
  | "promo"
> & {
  images: ProductImage[];
};
