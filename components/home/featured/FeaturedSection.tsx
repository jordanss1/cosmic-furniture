import ProductCarousel from "@/components/ui/ProductCarousel";
import TopCollections from "./TopCollections";
import { products } from "@/lib/products";

const FeaturedSection = () => {
  return (
    <section
      aria-label="Featured furniture"
      className="relative mt-40 flex min-h-svh w-full flex-col py-20"
    >
      <div
        aria-hidden="true"
        className="full-bleed-bg bg-linear-to-br from-black from-0% via-black via-20% to-cosmic-black-2"
      />
      <div className="z-10">
        <TopCollections />
        <div className="mt-32 mb-24">
          <ProductCarousel title="Bestsellers" products={products} />
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
