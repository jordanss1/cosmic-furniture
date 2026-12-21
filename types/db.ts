export type MenuCategory = {
  category: string;
  products: {
    name: string;
    slug: string;
    image: string;
  }[];
};

export type ProductCardRow = {
  name: string;
  slug: string;
  badges: unknown;
  productModel?: { eyebrow: string } | null;
  productImages: { wide: string }[];
  productFeatures: { name: string; label: string; image: string }[];
};

export type ProductListingRow = {
  name: string;
  slug: string;
  shortDescription: string;
  price: number;
  badges: unknown;
  productImages: { tall: string }[];
};
