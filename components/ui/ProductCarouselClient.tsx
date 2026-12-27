"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/icon";
import ProductCard from "@/components/ui/ProductCard";
import Spinner from "@/components/ui/Spinner";
import { capitalize, cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import type { PLPProduct, ProductCategoryFilter } from "@/types/product";
import {
  productSlideTransition,
  productSlideVariants,
} from "@/lib/animations/products";

type ProductCarouselClientProps = {
  title?: string;
  products: PLPProduct[];
  className?: string;
  showFilters?: boolean;
};

const FILTER_DELAY = 500;

const ProductCarouselClient = ({
  title,
  products,
  className,
  showFilters = true,
}: ProductCarouselClientProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    slidesToScroll: 1,
  });
  const [activeCategory, setActiveCategory] =
    useState<ProductCategoryFilter>("all");
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [isFiltering, setIsFiltering] = useState(false);
  const filterTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const carouselId = useId();
  const headingId = `${carouselId}-heading`;
  const trackId = `${carouselId}-track`;

  const categories = Array.from(
    new Set(
      products
        .flatMap((product) => product.categories)
        .filter(
          (category) =>
            category.toLowerCase() !== "all furniture" &&
            category.toLowerCase() !== "all-furniture",
        ),
    ),
  );

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((product) =>
          product.categories.includes(activeCategory),
        );

  const statusMessage = isFiltering
    ? "Updating products…"
    : activeCategory === "all"
      ? `Showing all ${filteredProducts.length} products.`
      : `Showing ${filteredProducts.length} ${activeCategory}.`;

  const updateScrollButtons = useCallback(() => {
    if (!emblaApi) return;

    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    emblaApi
      .on("select", updateScrollButtons)
      .on("reInit", updateScrollButtons);

    return () => {
      emblaApi
        .off("select", updateScrollButtons)
        .off("reInit", updateScrollButtons);
    };
  }, [emblaApi, updateScrollButtons]);

  useEffect(() => {
    if (!emblaApi) return;

    emblaApi.reInit();
    emblaApi.scrollTo(0);
  }, [emblaApi, activeCategory]);

  const handleExitComplete = useCallback(() => {
    if (!emblaApi) return;

    requestAnimationFrame(() => {
      emblaApi.reInit();
      emblaApi.scrollTo(0);
    });
  }, [emblaApi]);

  const handleCategoryChange = (category: ProductCategoryFilter) => {
    if (category === activeCategory) return;

    if (filterTimeout.current) {
      clearTimeout(filterTimeout.current);
    }

    setIsFiltering(true);

    filterTimeout.current = setTimeout(() => {
      setActiveCategory(category);
      setIsFiltering(false);
      filterTimeout.current = null;
    }, FILTER_DELAY);
  };

  useEffect(() => {
    return () => {
      if (filterTimeout.current) {
        clearTimeout(filterTimeout.current);
      }
    };
  }, []);

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby={headingId}
      aria-busy={isFiltering}
      className={cn("flex w-full flex-col gap-6", className)}
    >
      <h2
        id={headingId}
        className={cn(
          "text-cosmic-white-1",
          title ? "mb-6" : "sr-only",
          showFilters ? "h2" : "h3",
        )}
      >
        {title ?? "Products"}
      </h2>

      {showFilters && categories.length > 0 && (
        <div
          role="group"
          aria-label="Filter products by category"
          className="mb-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-4"
        >
          <Button
            type="button"
            variant="outline"
            aria-pressed={activeCategory === "all"}
            onClick={() => handleCategoryChange("all")}
            className={cn(
              "w-full border-cosmic-white-3/60 px-6 py-2 capitalize transition-colors duration-500 ease-in-out sm:w-28",
              activeCategory === "all" && "border-cosmic-blue-1",
            )}
          >
            All
          </Button>
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <Button
                key={category}
                type="button"
                variant="outline"
                aria-pressed={isActive}
                onClick={() =>
                  handleCategoryChange(isActive ? "all" : category)
                }
                className={cn(
                  "w-full border-cosmic-white-3/60 px-6 py-2 capitalize transition-colors duration-500 ease-in-out sm:w-28",
                  isActive && "border-cosmic-blue-1",
                )}
              >
                {capitalize(category)}
              </Button>
            );
          })}
        </div>
      )}

      <p role="status" className="sr-only">
        {statusMessage}
      </p>

      <div className="relative">
        <div id={trackId} className="overflow-visible" ref={emblaRef}>
          <div className="flex touch-pan-y gap-4">
            <AnimatePresence
              mode="popLayout"
              initial={false}
              onExitComplete={handleExitComplete}
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.name + index}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${product.name}, ${index + 1} of ${filteredProducts.length}`}
                  variants={productSlideVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={productSlideTransition}
                  className="w-full max-w-100 flex-[0_0_100%] origin-bottom sm:max-w-none sm:min-w-100 sm:flex-[0_0_400px]"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {isFiltering && (
            <motion.div
              key="filter-spinner"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="full-bleed-bg pointer-events-none z-20 flex items-center justify-center bg-cosmic-black-2/40 text-cosmic-blue-1 backdrop-blur-[2px]"
            >
              <Spinner size={60} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-12 flex justify-end gap-4">
        <Button
          type="button"
          variant="transparent"
          aria-label="Previous products"
          aria-controls={trackId}
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canScrollPrev}
          className="size-12 rounded-full p-0 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon
            alt="Previous products"
            name="chevron-left"
            size={60}
            className="text-cosmic-white-1"
          />
        </Button>
        <Button
          type="button"
          variant="transparent"
          aria-label="Next products"
          aria-controls={trackId}
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canScrollNext}
          className="size-12 rotate-180 rounded-full p-0 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon alt="Next products" name="chevron-left" size={60} />
        </Button>
      </div>
    </section>
  );
};

export default ProductCarouselClient;
