export type ProductCategory = "bed" | "sofa" | "chair";

export type ProductCategoryFilter = ProductCategory | "all";

export type ProductBadge = {
  label: string;
  variant: "new" | "bestseller" | "sale";
};

export type Product = {
  image: string;
  name: string;
  description: string;
  price: string | number;
  category: ProductCategory;
  href: string;
  badges?: ProductBadge[];
};
