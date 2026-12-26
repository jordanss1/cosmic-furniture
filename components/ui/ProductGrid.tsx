"use client";
import type { PLPProduct } from "@/types/product";
import ProductCard from "./ProductCard";
import { cn } from "@/lib/utils";

type ProductGridProps = {
  products: PLPProduct[];
  className?: string;
};

const ProductGrid = ({ products, className }: ProductGridProps) => {
  if (products.length === 0) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl text-center",
          className,
        )}
      >
        <h3 className="h3 text-cosmic-white-1">No products found</h3>
        <p className="body max-w-md text-cosmic-white-2">
          Try adjusting or clearing your filters to see more furniture.
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-2 lg:gap-4 xl:grid-cols-3",
        className,
      )}
    >
      {products.map((product, i) => (
        <ProductCard
          className="max-w-140"
          key={product.slug + i}
          product={product}
          priority={i < 3}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
