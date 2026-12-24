import { BenefitLabelName, BenefitValueName } from "./benefit";
import type { ProductModel } from "./product";

export type CheckboxFacet<
  T extends string = string,
  U extends string = string,
> = {
  id: string;
  label: string;
  type: "checkbox";
  options: {
    id: string;
    label: U;
    value: T;
    count: number;
  }[];
};

export type RangeFacet = {
  id: string;
  label: string;
  type: "range";
  min: number;
  max: number;
};

export type SortOption = {
  label: string;
  value: "price-asc" | "price-desc";
};

export type SelectedSort = SortOption | null;

export type Sort = SortOption[];

export type FeatureFacet = CheckboxFacet<BenefitValueName, BenefitLabelName>;
export type ModelFacet = CheckboxFacet<ProductModel>;
export type PriceRangeFacet = RangeFacet;

export type SelectedFacets = {
  features?: FeatureFacet["options"][number]["value"][];
  model?: ModelFacet["options"][number]["value"][];
  priceRange?: {
    min: number | null;
    max: number | null;
  };
} | null;

export type Facet = FeatureFacet | ModelFacet | PriceRangeFacet;
