import Image from "next/image";
import type { PDPPromo } from "@/types/product";

type ProductPromoProps = {
  promo: PDPPromo;
};

const ProductPromo = ({ promo }: ProductPromoProps) => {
  const { image, heading, eyebrow } = promo;

  return (
    <section
      aria-labelledby="product-promo-heading"
      className="relative flex flex-col px-(--promo-padding) pt-(--promo-padding) pb-[calc(var(--promo-padding)*1.5)] [--promo-height:36rem] [--promo-padding:6rem] sm:[--promo-height:calc(100vw*3520/4672)] sm:[--promo-padding:8rem]"
    >
      <div>
        <div
          className="full-bleed-bg"
          style={{
            background:
              "linear-gradient(to bottom, #040404 0%, #090909 var(--promo-padding), #090909 calc(var(--promo-padding) + var(--promo-height)), #000 100%)",
          }}
        />
        <div className="full-bleed-bg relative min-h-(--promo-height)">
          <article className="container-site relative z-30 mx-auto flex w-fit flex-col gap-5 text-center">
            <span className="pre-heading-lg normal-case">{eyebrow}</span>
            <h2 id="product-promo-heading" className="h2 max-w-4xl">
              {heading}
            </h2>
          </article>
          <div className="absolute inset-0 z-20 bg-linear-to-b from-[#080808] via-black/30 via-50% to-[#090909]"></div>
          <Image
            src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${image}`}
            alt=""
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default ProductPromo;
