"use client";
import type { PLPProduct } from "@/types/product";
import ProductCard from "./ProductCard";

type ProductGridProps = {
  products: PLPProduct[];
};

const ProductGrid = ({ products }: ProductGridProps) => {
  return (
    <div className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-2 lg:gap-4 xl:grid-cols-3">
      {products.length &&
        products.map((product) => (
          <ProductCard className="max-w-140" key={product.href} {...product} />
        ))}
    </div>
  );
};

export default ProductGrid;
