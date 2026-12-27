import type { Sort } from "@/types/plp";
import { BreadcrumbItem } from "@/types/breadcrumb";
import ProductListingPage from "./ProductListingPage";
import HeaderSpacer from "../layout/header/HeaderSpacer";
import ErrorPage from "@/components/layout/ErrorPage";
import { CategoryPageBySlugReturn, FacetAndSortObj } from "@/types/db";
import { capitalize } from "@/lib/utils";
import {
  MAX_CATEGORY_FILTER_VALUES,
  MAX_CATEGORY_PAGE,
  MAX_CATEGORY_PRICE,
  sanitizeCategoryIds,
} from "@/lib/plp-limits";
import {
  getCategoryFacets,
  getCategoryProducts,
} from "@/lib/db/queries/product";
import JsonLd from "../seo/JsonLd";

type SearchParams = PageProps<"/[slug]">["searchParams"];

type CategoryPageProps = {
  category: CategoryPageBySlugReturn;
  searchParams: SearchParams;
  slug: string;
};

const parseIdParam = (param: string | string[] | undefined) => {
  if (!param) return [];

  const values = Array.isArray(param)
    ? param.flatMap((value) => value.split(","))
    : param.split(",");

  return sanitizeCategoryIds([
    ...new Set(values.slice(0, MAX_CATEGORY_FILTER_VALUES * 2).map(Number)),
  ]);
};

const parseNumberParam = (param: string | string[] | undefined) => {
  if (typeof param !== "string" || param.trim() === "") return null;

  const value = Number(param);

  if (!Number.isFinite(value)) return null;

  return Math.min(Math.max(value, 0), MAX_CATEGORY_PRICE);
};

const parsePageParam = (param: string | string[] | undefined) => {
  if (typeof param !== "string" || param.trim() === "") return 1;

  const page = Number(param);

  return Number.isInteger(page) && page > 0
    ? Math.min(page, MAX_CATEGORY_PAGE)
    : 1;
};

const getSelectedFilters = (
  searchParams: Record<string, string | string[] | undefined>,
): FacetAndSortObj => {
  const selectedFilters: FacetAndSortObj = {};

  const models = parseIdParam(searchParams.models);
  if (models.length > 0) selectedFilters.models = models;

  const features = parseIdParam(searchParams.features);
  if (features.length > 0) selectedFilters.features = features;

  const min = parseNumberParam(searchParams.minPrice);
  const max = parseNumberParam(searchParams.maxPrice);

  if (min !== null || max !== null) {
    selectedFilters.priceRange = { min, max };
  }

  const validSortOptions = ["price-asc", "price-desc"] as const;
  const sortParam = searchParams.sort;

  if (
    typeof sortParam === "string" &&
    (validSortOptions as readonly string[]).includes(sortParam)
  ) {
    selectedFilters.sort = {
      value: sortParam as (typeof validSortOptions)[number],
    };
  }

  selectedFilters.page = parsePageParam(searchParams.p);

  return selectedFilters;
};

const CategoryPage = async ({
  category,
  slug,
  searchParams,
}: CategoryPageProps) => {
  const { name, description, id } = category;
  let productsResult: Awaited<ReturnType<typeof getCategoryProducts>>;

  const params = await searchParams;
  const parsedFilters = getSelectedFilters(params);
  const facets = await getCategoryFacets(id, parsedFilters);
  const priceFacet = facets.find((facet) => facet.type === "range");
  const selectedFilters = { ...parsedFilters };

  if (priceFacet && selectedFilters.priceRange) {
    const clampPrice = (value: number | null, min: number, max: number) =>
      value === null ? null : Math.min(Math.max(value, min), max);

    selectedFilters.priceRange = {
      min: clampPrice(
        selectedFilters.priceRange.min,
        priceFacet.min,
        priceFacet.max,
      ),
      max: clampPrice(
        selectedFilters.priceRange.max,
        priceFacet.min,
        priceFacet.max,
      ),
    };
  }

  try {
    productsResult = await getCategoryProducts(id, selectedFilters);
  } catch (error) {
    console.error("Failed to load category products", error);

    return (
      <ErrorPage
        eyebrow="Server error"
        title="We couldn’t load this collection"
        description="Something went wrong while loading these products. Please try again or explore the full furniture collection."
      />
    );
  }

  const { products, hasMore } = productsResult;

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

  const siteUrl = process.env.SITE_URL;

  const JsonLdData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}/${slug}#webpage`,
        name: category.name,
        description: category.description,
        url: `${siteUrl}/${slug}`,
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
        breadcrumb: {
          "@id": `${siteUrl}/${slug}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/${slug}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: category.name,
            item: `${siteUrl}/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black font-sans">
      <HeaderSpacer />
      <JsonLd data={JsonLdData} />
      <main className="container-site flex w-full flex-1 flex-col items-center justify-between py-20 sm:items-start sm:py-36">
        <ProductListingPage
          heading={capitalize(name)}
          description={description}
          products={products}
          hasMoreProducts={hasMore}
          page={selectedFilters.page ?? 1}
          breadCrumbs={breadCrumbs}
          facets={facets}
          sort={sortOptions}
        />
      </main>
    </div>
  );
};

export default CategoryPage;
