import {
  Facet,
  ModelFacet,
  SelectedFacets,
  SelectedSort,
  Sort,
} from "@/types/plp";
import type { ProductModel } from "@/types/product";
import { BreadcrumbItem } from "@/types/breadcrumb";

import { CategoryContent } from "@/app/[slug]/page";
import ProductListingPage from "./ProductListingPage";
import HeaderSpacer from "../layout/header/HeaderSpacer";
import { products } from "@/lib/products";

type CategoryPageProps = {
  category: CategoryContent;
};

const CategoryPage = ({ category }: CategoryPageProps) => {
  const breadCrumbs: BreadcrumbItem[] = [
    {
      link: "/",
      label: "Home",
    },
    {
      link: `/${category.slug}`,
      label: category.heading,
    },
  ];

  const modelLabels: Record<ProductModel, string> = {
    starthrone: "StarThrone",
    novafloat: "NovaFloat",
    "novafloat-ii": "NovaFloat II",
    celestia: "Celestia",
  };

  const modelFacet: ModelFacet = {
    id: "model",
    label: "Model",
    type: "checkbox",
    options: (Object.keys(modelLabels) as ProductModel[]).map((value) => ({
      label: modelLabels[value],
      value,
      count: products.filter((product) => product.model === value).length,
    })),
  };

  const facets: Facet[] = [
    modelFacet,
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

      <main className="container-site flex w-full flex-1 flex-col items-center justify-between py-20 sm:items-start sm:py-36">
        <ProductListingPage
          heading={category.heading}
          description={category.description}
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

export default CategoryPage;
