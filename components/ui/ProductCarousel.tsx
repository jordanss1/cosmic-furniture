import ProductCarouselClient from "./ProductCarouselClient";
import type { PLPProduct } from "@/types/product";

type ProductCarouselProps = {
  title: string;
  getProducts: () => Promise<PLPProduct[]>;
};

const ProductCarousel = async ({
  title,
  getProducts,
}: ProductCarouselProps) => {
  const products = await getProducts();

  return <ProductCarouselClient title={title} products={products} />;
};

export default ProductCarousel;
