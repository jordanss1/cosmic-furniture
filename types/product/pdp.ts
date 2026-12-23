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
  | "name"
  | "slug"
  | "model"
  | "modelLabel"
  | "eyebrow"
  | "longDescription"
  | "price"
  | "benefits"
  | "videos"
  | "category"
  | "badges"
  | "metaTitle"
  | "metaDescription"
  | "ogImage"
> & {
  images: ProductImage[];
};
