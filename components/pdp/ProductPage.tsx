import { PDPProduct } from "@/types/product";
import ProductDisplayPage from "./ProductDisplayPage";
import HeaderSpacer from "../layout/header/HeaderSpacer";
import { BreadcrumbItem } from "@/types/breadcrumb";
import { capitalize } from "@/lib/utils";
import { getSimilarProducts } from "@/lib/db/queries/product";
import type { PLPProduct } from "@/types/product";

type ProductPageProps = { product: PDPProduct };

const ProductPage = async ({ product }: ProductPageProps) => {
  const category = product.categories.find(
    ({ name, slug }) =>
      slug !== "all-furniture" && name.toLowerCase() !== "all furniture",
  );

  let similarProducts: PLPProduct[] = [];

  try {
    similarProducts = await getSimilarProducts(
      product.model.id,
      category?.id ?? null,
      product.id,
    );
  } catch (error) {
    console.error("Failed to load similar products", error);
  }

  const breadCrumbs: BreadcrumbItem[] = [
    {
      link: "/",
      label: "Home",
    },
    ...(category
      ? [
          {
            link: `/${category.slug}`,
            label: capitalize(category.name),
          },
        ]
      : []),
    {
      link: `/${product.slug}`,
      label: product.name,
    },
  ];

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black font-sans">
      <HeaderSpacer />

      <main
        aria-labelledby="product-heading"
        className="container-site-pdp flex w-full flex-1 flex-col items-center justify-between py-6 sm:items-start"
      >
        <ProductDisplayPage
          similarProducts={similarProducts}
          breadCrumbs={breadCrumbs}
          product={product}
        />
      </main>
    </div>
  );
};

export default ProductPage;
