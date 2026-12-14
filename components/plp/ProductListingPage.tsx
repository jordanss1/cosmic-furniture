import { PLPProduct } from "@/types/product";
import { Facet, SelectedFacets, SelectedSort, Sort } from "@/types/plp";
import { BreadcrumbItem } from "@/types/breadcrumb";
import BreadCrumbs from "../ui/BreadCrumbs";
import PLPFilters from "./PLPFilters";
import PLPSort from "./PLPSort";
import ProductCard from "../ui/ProductCard";
import ProductGrid from "../ui/ProductGrid";

type PLPProps = {
  breadCrumbs: BreadcrumbItem[];
  heading: string;
  description: string;
  facets: Facet[];
  sort: Sort;
  selectedFacets: SelectedFacets;
  selectedSort: SelectedSort;
  products: PLPProduct[];
};

const ProductListingPage = ({
  heading,
  breadCrumbs,
  description,
  facets,
  sort,
  selectedSort,
  products,
}: PLPProps) => {
  return (
    <section
      aria-labelledby="plp-header"
      aria-describedby="plp-description"
      className="relative flex w-full flex-1 flex-col"
    >
      <div
        aria-hidden="true"
        className="full-bleed-bg pointer-events-none bg-black"
      />
      <div className="relative z-10 flex w-full flex-col items-center gap-10">
        <BreadCrumbs items={breadCrumbs} />
        <div className="mb-10 flex flex-col items-center gap-8 sm:gap-12">
          <div className="w-fit">
            <div className="flex w-fit flex-col items-center gap-3.5">
              <h1 id="plp-header" className="h2-semibold">
                {heading}
              </h1>
              <div aria-hidden="true" className="h-1 w-8/10 bg-cosmic-blue-1" />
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
          <PLPFilters facets={facets} />
          <PLPSort sort={sort} selectedSort={selectedSort} />
        </div>
        <ProductGrid products={products} />
      </div>
    </section>
  );
};

export default ProductListingPage;
