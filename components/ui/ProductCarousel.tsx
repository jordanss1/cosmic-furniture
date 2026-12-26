import ProductCarouselClient from "./ProductCarouselClient";
import type { PLPProduct } from "@/types/product";
import { deferDatabaseToRequest } from "@/lib/db/defer";

type ProductCarouselProps = {
  title: string;
  getProducts: () => Promise<PLPProduct[]>;
};

const ProductCarousel = async ({
  title,
  getProducts,
}: ProductCarouselProps) => {
  await deferDatabaseToRequest();
  const products = await getProducts();

  return <ProductCarouselClient title={title} products={products} />;
};

export default ProductCarousel;
