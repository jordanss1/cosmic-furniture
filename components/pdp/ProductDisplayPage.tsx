import type { BreadcrumbItem } from "@/types/breadcrumb";
import type { PDPProduct, PLPProduct } from "@/types/product";
import BreadCrumbs from "../ui/BreadCrumbs";
import Separator from "../ui/Separator";
import ProductDetails from "./ProductDetails";
import ProductGallery from "./ProductGallery";
import ProductPromo from "./ProductPromo";
import BenefitSlide from "../ui/BenefitSlide";
import ProductCarouselClient from "../ui/ProductCarouselClient";

type ProductDisplayPageProps = {
  product: PDPProduct;
  breadCrumbs: BreadcrumbItem[];
  similarProducts: PLPProduct[];
};

const ProductDisplayPage = ({
  product,
  breadCrumbs,

  similarProducts,
}: ProductDisplayPageProps) => {
  const {
    name,
    eyebrow,
    longDescription,
    price,
    videos,
    images,
    badges,
    promo,
    benefits,
    id,
    slug,
  } = product;

  return (
    <div className="relative flex w-full min-w-0 flex-col">
      <section className="relative flex h-full flex-col gap-6 pb-32">
        <div className="full-bleed-bg z-10 bg-linear-to-b from-black to-[#040404]"></div>
        <div className="z-10">
          <BreadCrumbs size="sm" items={breadCrumbs} />
        </div>
        <div className="z-20 flex flex-col gap-10 lg:flex-row lg:gap-6">
          <ProductGallery images={images} videos={videos} name={name} />
          <ProductDetails
            id={id}
            image={images[0].wide}
            name={name}
            eyebrow={eyebrow}
            longDescription={longDescription}
            price={price}
            benefits={benefits}
            slug={slug}
            badges={badges}
          />
        </div>
      </section>
      <Separator className="relative bottom-0 left-1/2 z-20 w-screen -translate-x-1/2" />
      <section
        aria-labelledby="engineered-differently-heading"
        className="flex flex-col gap-6 pb-(--promo-padding) [--promo-padding:6rem] sm:[--promo-padding:8rem]"
      >
        <ProductPromo promo={promo} />
        <div className="flex flex-col gap-10">
          <h2 id="engineered-differently-heading" className="h3 mb-2 sm:mb-6">
            Engineered Differently
          </h2>
          <div className="flex gap-6">
            <BenefitSlide
              benefits={benefits.slice(0, 4)}
              images={images.slice(0, 4)}
            />
          </div>
          <div className="mt-32">
            <ProductCarouselClient
              title="Similar"
              products={similarProducts}
              showFilters={false}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDisplayPage;
