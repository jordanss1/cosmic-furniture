"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/icon";
import ProductCard, {
  type ProductCardProps,
} from "@/components/ui/ProductCard";
import { cn } from "@/lib/utils";

type Category = ProductCardProps["category"] | "all";

type ProductCarouselProps = {
  title?: string;
  products: ProductCardProps[];
  className?: string;
};
const formatCategory = (category: Exclude<Category, "all">) =>
  category.charAt(0).toUpperCase() + category.slice(1) + "s";

const ProductCarousel = ({
  title,
  products,
  className,
}: ProductCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    slidesToScroll: 1,
  });
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const categories = Array.from(
    new Set(products.map((product) => product.category)),
  );

  const filteredProducts =
    activeCategory && activeCategory !== "all"
      ? products.filter((product) => product.category === activeCategory)
      : products;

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

  return (
    <div className={cn("flex w-full flex-col gap-6", className)}>
      {title && <h2 className="h2 mb-6 text-cosmic-white-1">{title}</h2>}

      {categories.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-4">
          <Button
            type="button"
            variant="outline"
            aria-pressed={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={cn(
              "border-cosmic-white-3/60 px-6 py-2 capitalize",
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
                onClick={() => {
                  setActiveCategory((current) =>
                    current === category ? null : category,
                  );
                }}
                className={cn(
                  "border-cosmic-white-3/60 px-6 py-2 capitalize",
                  isActive && "border-cosmic-blue-1",
                )}
              >
                {formatCategory(category)}
              </Button>
            );
          })}
        </div>
      )}

      <div className="overflow-visible" ref={emblaRef}>
        <div className="flex touch-pan-y gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.name}
              className="w-full max-w-100 flex-[0_0_100%] sm:max-w-none sm:min-w-100 sm:flex-[0_0_400px]"
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex justify-end gap-4">
        <Button
          type="button"
          variant="transparent"
          aria-label="Previous products"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canScrollPrev}
          className="size-12 rounded-full p-0 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon name="chevron-left" size={60} className="text-cosmic-white-1" />
        </Button>
        <Button
          type="button"
          variant="transparent"
          aria-label="Next products"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canScrollNext}
          className="size-12 rotate-180 rounded-full p-0 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon name="chevron-left" size={60} />
        </Button>
      </div>
    </div>
  );
};

export default ProductCarousel;
