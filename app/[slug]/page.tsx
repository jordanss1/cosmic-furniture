import { notFound } from "next/navigation";
import ProductListingPage from "@/components/plp";
import HeaderSpacer from "@/components/layout/header/HeaderSpacer";
import { Facet, SelectedFacets, SelectedSort, Sort } from "@/types/plp";
import type { BreadcrumbItem } from "@/types/breadcrumb";
import { products } from "@/lib/products";

export const instant = false;

const slugContent = {
  chairs: {
    heading: "Chairs",
    description:
      "Sit better in weightless with adaptive comfort and futuristic design made for effortless all-day seating.",
  },
  beds: {
    heading: "Beds",
    description:
      "Rest deeper with adaptive support, cooling comfort, and calming ambient light designed around restorative sleep.",
  },
  sofas: {
    heading: "Sofas",
    description:
      "Sink into weightless comfort with oversized cushioning, breathable fabrics, and future-facing design for effortless lounging.",
  },
  "all-furniture": {
    heading: "All Furniture",
    description:
      "Explore the complete Cosmic collection, where adaptive comfort, futuristic materials, and bold design come together.",
  },
} as const;

type Props = {
  params: Promise<{ slug: string }>;
};

const Page = async ({ params }: Props) => {
  const { slug } = await params;
  const content = slugContent[slug as keyof typeof slugContent];

  if (!content) {
    notFound();
  }

  const breadCrumbs: BreadcrumbItem[] = [
    {
      link: "/",
      label: "Home",
    },
    {
      link: `/${slug}`,
      label: content.heading,
    },
  ];

  const facets: Facet[] = [
    {
      id: "features",
      label: "Features",
      type: "checkbox",
      options: [
        { label: "GravityNest", value: "gravitynest", count: 2 },
        { label: "AeroMesh", value: "aeromesh", count: 2 },
        { label: "MoodGlow", value: "mood-glow", count: 1 },
      ],
    },
    {
      id: "price-range",
      label: "Price",
      type: "range",
      min: 6000,
      max: 12000,
    },
  ];

  const sortOptions: Sort = [
    {
      value: "price-asc",
      label: "Price Low to High",
    },
    {
      value: "price-desc",
      label: "Price High to Low",
    },
  ];

  const selectedSort: SelectedSort = {
    value: "price-asc",
    label: "Price Low to High",
  };

  const selectedFacets: SelectedFacets = { features: ["gravitynest"] };

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black font-sans">
      <HeaderSpacer />

      <main className="container-site flex w-full flex-1 flex-col items-center justify-between py-20 sm:items-start">
        <ProductListingPage
          heading={content.heading}
          description={content.description}
          products={products}
          selectedFacets={selectedFacets}
          selectedSort={selectedSort}
          breadCrumbs={breadCrumbs}
          facets={facets}
          sort={sortOptions}
        />
      </main>
    </div>
  );
};

export default Page;
