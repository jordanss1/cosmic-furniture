import { PDPProduct } from "@/types/product";
import ProductDisplayPage from "./ProductDisplayPage";
import HeaderSpacer from "../layout/header/HeaderSpacer";
import { BreadcrumbItem } from "@/types/breadcrumb";
import { capitalize } from "@/lib/utils";
import { getSimilarProducts } from "@/lib/db/queries/product";
import type { PLPProduct } from "@/types/product";
import JsonLd from "../seo/JsonLd";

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

  const siteUrl = process.env.SITE_URL!;
  const mediaUrl = process.env.MEDIA_URL!;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${siteUrl}/${product.slug}#product`,
    name: product.name,
    description: product.metaDescription,
    image: product.images.map((image) => `${mediaUrl}${image.wide}`),
    brand: {
      "@type": "Brand",
      name: "Cosmic Furniture",
    },
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/${product.slug}`,
      priceCurrency: "GBP",
      price: String(product.price),
    },
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black font-sans">
      <HeaderSpacer />
      <JsonLd data={productJsonLd} />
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
