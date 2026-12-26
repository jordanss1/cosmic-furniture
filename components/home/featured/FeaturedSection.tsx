import ScrollReveal, { ScrollRevealItem } from "@/components/ui/ScrollReveal";
import TopCollections from "./TopCollections";
import { Suspense } from "react";
import ProductCarousel from "@/components/ui/ProductCarousel";
import { getBestSellingProducts } from "@/lib/db/queries/product";
import {
  ProductCarouselSkeleton,
  TopCollectionsSkeleton,
} from "./FeaturedSkeletons";

const FeaturedSection = () => {
  return (
    <section
      aria-labelledby="top-picks-heading"
      className="relative mt-16 flex min-h-svh w-full flex-col py-20 sm:mt-40 sm:py-36"
    >
      <ScrollReveal className="flex w-full flex-1 flex-col">
        <ScrollRevealItem className="z-10 mb-40 w-full sm:mb-56">
          <h2
            id="top-picks-heading"
            className="h1 w-full text-center text-6xl text-cosmic-white-1 lg:text-7xl"
          >
            Top Picks of the Cosmos
          </h2>
        </ScrollRevealItem>
        <div
          aria-hidden="true"
          className="full-bleed-bg bg-linear-to-br from-black from-0% via-black via-20% to-cosmic-black-2"
        />
        <div className="z-10 w-full">
          <ScrollRevealItem delay={0.1}>
            <Suspense fallback={<TopCollectionsSkeleton />}>
              <TopCollections />
            </Suspense>
          </ScrollRevealItem>
          <ScrollRevealItem delay={0.2} className="mt-32">
            <Suspense
              fallback={<ProductCarouselSkeleton title="Bestsellers" />}
            >
              <ProductCarousel
                title="Bestsellers"
                getProducts={getBestSellingProducts}
              />
            </Suspense>
          </ScrollRevealItem>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default FeaturedSection;
