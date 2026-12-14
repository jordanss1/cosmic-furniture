import { notFound } from "next/navigation";
import ProductListingPage from "@/components/plp/CategoryPage";
import HeaderSpacer from "@/components/layout/header/HeaderSpacer";
import { Facet, SelectedFacets, SelectedSort, Sort } from "@/types/plp";
import type { BreadcrumbItem } from "@/types/breadcrumb";
import { products } from "@/lib/products";
import CategoryPage from "@/components/plp/CategoryPage";
import ProductPage from "@/components/pdp/ProductPage";
import { mockProduct, PDPProduct } from "@/types/product";

export const instant = false;

export const slugContent = {
  chairs: {
    heading: "Chairs",
    description:
      "Sit better and feel weightless with adaptive comfort and futuristic design made for effortless all-day seating.",
    slug: "chairs",
  },
  beds: {
    heading: "Beds",
    description:
      "Rest deeper with adaptive support, cooling comfort, and calming ambient light designed around restorative sleep.",
    slug: "beds",
  },
  sofas: {
    heading: "Sofas",
    description:
      "Sink into weightless comfort with oversized cushioning, breathable fabrics, and future-facing design for effortless lounging.",
    slug: "sofas",
  },
  "all-furniture": {
    heading: "All Furniture",
    description:
      "Explore the complete Cosmic collection, where adaptive comfort, futuristic materials, and bold design come together.",
    slug: "all-furniture",
  },
} as const;

export type CategoryContent = (typeof slugContent)[keyof typeof slugContent];

export async function getCategoryBySlug(
  slug: string,
): Promise<CategoryContent | undefined> {
  return slugContent[slug as keyof typeof slugContent];
}

export async function getProductBySlug(
  slug: string,
): Promise<PDPProduct | undefined> {
  return mockProduct;
}

type Props = {
  params: Promise<{ slug: string }>;
};

const Page = async ({ params }: Props) => {
  const { slug } = await params;

  const category = await getCategoryBySlug(slug);

  if (category) {
    return <CategoryPage category={category} />;
  }

  const product = await getProductBySlug(slug);

  if (product) {
    return <ProductPage product={product} />;
  }

  notFound();
};

export default Page;
