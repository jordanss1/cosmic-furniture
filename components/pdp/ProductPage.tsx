import { PDPProduct } from "@/types/product";
import ProductDisplayPage from "./ProductDisplayPage";
import HeaderSpacer from "../layout/header/HeaderSpacer";
import { BreadcrumbItem } from "@/types/breadcrumb";

type ProductPageProps = { product: PDPProduct };

const ProductPage = ({ product }: ProductPageProps) => {
  const breadCrumbs: BreadcrumbItem[] = [
    {
      link: "/",
      label: "Home",
    },
    {
      link: `/${product.category.slug}`,
      label: product.category.name,
    },
    {
      link: `/${product.category.slug}/${product.slug}`,
      label: product.name,
    },
  ];
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black font-sans">
      <HeaderSpacer />

      <main className="container-site-pdp flex w-full flex-1 flex-col items-center justify-between py-6 sm:items-start">
        <ProductDisplayPage breadCrumbs={breadCrumbs} {...product} />
      </main>
    </div>
  );
};

export default ProductPage;
