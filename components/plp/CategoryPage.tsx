import {
  Facet,
  ModelFacet,
  SelectedFacets,
  SelectedSort,
  Sort,
} from "@/types/plp";
import type { PLPProduct, ProductModel } from "@/types/product";
import { BreadcrumbItem } from "@/types/breadcrumb";
import ProductListingPage from "./ProductListingPage";
import HeaderSpacer from "../layout/header/HeaderSpacer";
import { products } from "@/lib/products";
import { CategoryPageBySlugReturn } from "@/types/db";
import { capitalize } from "@/lib/utils";
import { getCategoryProducts } from "@/lib/db/queries/product";
import { BenefitLabelName, BenefitValueName } from "@/types/benefit";

type CategoryPageProps = {
  category: CategoryPageBySlugReturn;
  searchParams: PageProps<"/[slug]">["searchParams"];
  slug: string;
};

const getFacets = (products: PLPProduct[]): Facet[] => {
  const result = products.reduce(
    (acc, cur) => {
      const model = acc.models.find((mod) => mod.value === cur.model);

      if (model) {
        model.count++;
      } else {
        acc.models.push({
          label: cur.modelLabel,
          value: cur.model,
          count: 1,
        });
      }

      cur.features.forEach((feature) => {
        const existing = acc.features.find((fea) => fea.value === feature.name);

        if (existing) {
          existing.count++;
        } else {
          acc.features.push({
            label: feature.label,
            value: feature.name,
            count: 1,
          });
        }
      });

      acc.priceRange.min = Math.min(acc.priceRange.min, cur.price);
      acc.priceRange.max = Math.max(acc.priceRange.max, cur.price);

      return acc;
    },
    {
      models: [] as { label: string; value: ProductModel; count: number }[],
      features: [] as {
        label: BenefitLabelName;
        value: BenefitValueName;
        count: number;
      }[],
      priceRange: {
        min: Infinity,
        max: -Infinity,
      },
    },
  );

  return [
    {
      id: "models",
      label: "Models",
      type: "checkbox",
      options: result.models,
    },
    {
      id: "features",
      label: "Features",
      type: "checkbox",
      options: result.features,
    },
    {
      id: "price-range",
      label: "Price",
      type: "range",
      min: result.priceRange.min === Infinity ? 0 : result.priceRange.min,
      max: result.priceRange.max === -Infinity ? 0 : result.priceRange.max,
    },
  ];
};

const CategoryPage = async ({
  category,
  slug,
  searchParams,
}: CategoryPageProps) => {
  const { name, description, id } = category;

  const products = await getCategoryProducts(id);

  const facets = getFacets(products);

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

  const breadCrumbs: BreadcrumbItem[] = [
    {
      link: "/",
      label: "Home",
    },
    {
      link: `/${slug}`,
      label: capitalize(name),
    },
  ];

  const selectedFacets: SelectedFacets = { features: ["gravitynest"] };
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black font-sans">
      <HeaderSpacer />

      <main className="container-site flex w-full flex-1 flex-col items-center justify-between py-20 sm:items-start sm:py-36">
        <ProductListingPage
          heading={capitalize(name)}
          description={description}
          products={products}
          selectedFacets={selectedFacets}
          selectedSort={null}
          breadCrumbs={breadCrumbs}
          facets={facets}
          sort={sortOptions}
        />
      </main>
    </div>
  );
};

export default CategoryPage;
