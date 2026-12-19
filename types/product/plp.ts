import type { Product } from "./base";

export type PLPProduct = Pick<
  Product,
  | "images"
  | "name"
  | "shortDescription"
  | "price"
  | "category"
  | "slug"
  | "model"
  | "badges"
>;
