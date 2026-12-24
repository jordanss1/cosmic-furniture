import { BenefitLabelName, BenefitValueName } from "../benefit";

export type ProductCategory = "beds" | "sofas" | "chairs";

export type ProductCategoryObject = {
  id: number;
  name: ProductCategory;
  slug: string;
};

export type ProductCategoryFilter = ProductCategory | "all";

export type ProductBadge = {
  label: string;
  variant: "new" | "bestseller" | "sale";
};

export type ProductImage = {
  wide: string;
  tall: string;
};

export type ProductImages = {
  defaultImage: ProductImage;
  images: ProductImage[];
};

export type ProductVideo = {
  src: string;
};

export type ProductFeature = {
  id: number;
  name: BenefitValueName;
  label: BenefitLabelName;
  image: string;
};

export type ProductModel =
  "starthrone" | "novafloat" | "novafloat-ii" | "celestia";

export type ProductModelObject = {
  id: number;
  name: ProductModel;
  label: string;
};
