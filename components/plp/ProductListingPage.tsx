"use client";

import { useState } from "react";
import { NuqsAdapter } from "nuqs/adapters/next";
import { PLPProduct } from "@/types/product";
import { Facet, Sort } from "@/types/plp";
import { BreadcrumbItem } from "@/types/breadcrumb";
import BreadCrumbs from "../ui/BreadCrumbs";
import Spinner from "../ui/Spinner";
import PLPFilters from "./PLPFilters";
import PLPSort from "./PLPSort";
import ProductGrid from "../ui/ProductGrid";
import LoadMore from "../ui/LoadMore";

type PLPProps = {
  breadCrumbs: BreadcrumbItem[];
  heading: string;
  description: string;
  facets: Facet[];
  sort: Sort;
  products: PLPProduct[];
  hasMoreProducts: boolean;
  page: number;
};

type ProductListState = {
  items: PLPProduct[];
  page: number;
  sourceProducts: PLPProduct[];
};

const ProductListingPage = ({
  heading,
  breadCrumbs,
  description,
  facets,
  sort,
  products,
  hasMoreProducts,
  page,
}: PLPProps) => {
  const [isPending, setIsPending] = useState(false);
  const [productList, setProductList] = useState<ProductListState>({
    items: products,
    page,
    sourceProducts: products,
  });

  if (productList.page !== page || productList.sourceProducts !== products) {
    const isNextPage = page > productList.page;
    let nextItems = products;

    if (isNextPage) {
      const existingSlugs = new Set(
        productList.items.map((product) => product.slug),
      );
      nextItems = [
        ...productList.items,
        ...products.filter((product) => !existingSlugs.has(product.slug)),
      ];
    }

    setProductList({
      items: nextItems,
      page,
      sourceProducts: products,
    });
  }

  return (
    <NuqsAdapter>
      <section
        aria-labelledby="plp-header"
        aria-describedby="plp-description"
        aria-busy={isPending || undefined}
        className="relative flex w-full flex-1 flex-col"
      >
        <div
          aria-hidden="true"
          className="full-bleed-bg pointer-events-none bg-black"
        />
        <div className="relative z-10 flex w-full flex-col items-center gap-16">
          <div className="mb-0 flex flex-col items-center gap-8 sm:mb-10 sm:gap-12">
            <BreadCrumbs items={breadCrumbs} />

            <div className="w-fit">
              <div className="flex w-fit flex-col items-center gap-3.5">
                <h1 id="plp-header" className="h2-semibold">
                  {heading}
                </h1>
                <div
                  aria-hidden="true"
                  className="h-1 w-8/10 bg-cosmic-blue-1"
                />
              </div>
            </div>
            <div className="max-w-4xl">
              <p
                id="plp-description"
                className="sub-heading-expletus text-center"
              >
                {description}
              </p>
            </div>
          </div>
          <div
            role="group"
            aria-label="Product filters and sorting"
            className="relative flex min-h-20 w-full items-center justify-center gap-8 py-6"
          >
            <div
              aria-hidden="true"
              className="full-bleed-bg pointer-events-none bg-cosmic-white-1"
            />
            <PLPFilters facets={facets} onPendingChange={setIsPending} />
            <PLPSort sort={sort} onPendingChange={setIsPending} />
          </div>
          <h2 className="sr-only">Products</h2>
          <ProductGrid className="mt-4 sm:mt-12" products={productList.items} />
          <LoadMore hasMoreProducts={hasMoreProducts} />
        </div>
        {isPending && (
          <div
            role="status"
            aria-live="polite"
            aria-busy="true"
            className="fixed inset-0 z-210 flex cursor-wait items-center justify-center bg-cosmic-black-2/40 text-cosmic-blue-1 backdrop-blur-[2px]"
          >
            <Spinner size={60} />
            <span className="sr-only">Updating products</span>
          </div>
        )}
      </section>
    </NuqsAdapter>
  );
};

export default ProductListingPage;
