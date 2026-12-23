"use client";
import type { PLPProduct } from "@/types/product";
import ProductCard from "./ProductCard";
import { cn } from "@/lib/utils";

type ProductGridProps = {
  products: PLPProduct[];
  className?: string;
};

const ProductGrid = ({ products, className }: ProductGridProps) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-2 lg:gap-4 xl:grid-cols-3",
        className,
      )}
    >
      {products.length &&
        products.map((product, i) => (
          <ProductCard
            className="max-w-140"
            key={product.slug + i}
            product={product}
          />
        ))}
    </div>
  );
};

export default ProductGrid;
