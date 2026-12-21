import ProductCarousel from "@/components/ui/ProductCarousel";
import ScrollReveal, { ScrollRevealItem } from "@/components/ui/ScrollReveal";
import TopCollections from "./TopCollections";
import { products } from "@/lib/products";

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
            <TopCollections />
          </ScrollRevealItem>
          <ScrollRevealItem delay={0.2} className="mt-32">
            <ProductCarousel title="Bestsellers" products={products} />
          </ScrollRevealItem>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default FeaturedSection;
