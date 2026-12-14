import { PDPProduct } from "@/types/product";
import ProductDisplayPage from "./ProductDisplayPage";
import HeaderSpacer from "../layout/header/HeaderSpacer";

type ProductPageProps = { product: PDPProduct };

const ProductPage = ({ product }: ProductPageProps) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black font-sans">
      <HeaderSpacer />

      <main className="container-site flex w-full flex-1 flex-col items-center justify-between py-20 sm:items-start sm:py-36">
        <ProductDisplayPage {...product} />
      </main>
    </div>
  );
};

export default ProductPage;
