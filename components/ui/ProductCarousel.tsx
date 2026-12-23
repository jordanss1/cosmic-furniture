import ProductCarouselClient from "./ProductCarouselClient";
import type { PLPProduct } from "@/types/product";
import { connection } from "next/server";

type ProductCarouselProps = {
  title: string;
  getProducts: () => Promise<PLPProduct[]>;
};

const ProductCarousel = async ({
  title,
  getProducts,
}: ProductCarouselProps) => {
  await connection();
  const products = await getProducts();

  return <ProductCarouselClient title={title} products={products} />;
};

export default ProductCarousel;
