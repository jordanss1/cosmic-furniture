import Image from "next/image";
import { useId } from "react";
import Price from "./Price";
import AppLink from "./AppLink";
import Badges from "./Badges";
import { HTMLMotionProps } from "motion/react";
import * as motion from "motion/react-client";

import { cn } from "@/lib/utils";
import type { PLPProduct } from "@/types/product";

export type ProductCardProps = HTMLMotionProps<"article"> & {
  product: PLPProduct;
  priority?: boolean;
};

const ProductCard = ({
  product,
  className,
  priority = false,
  ...rest
}: ProductCardProps) => {
  const { image, name, shortDescription, price, slug, badges } = product;
  const src = `${process.env.NEXT_PUBLIC_MEDIA_URL}${image}`;
  const headingId = useId();

  return (
    <motion.article
      {...rest}
      aria-labelledby={headingId}
      className={cn(
        "relative mx-auto flex h-full w-full max-w-110 flex-col overflow-hidden rounded-xl",
        className,
      )}
    >
      <AppLink
        className="flex h-full flex-col"
        href={slug}
        aria-label={`View ${name}`}
      >
        <div className="flex h-full flex-1 flex-col">
          <div className="relative aspect-40/39 shrink-0 overflow-hidden rounded-t-xl">
            <Image
              fill
              sizes="450px"
              className="scale-105 object-cover object-center"
              src={src}
              alt=""
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
            />
          </div>
          <div className="flex flex-1 flex-col items-center justify-between gap-4 rounded-b-lg bg-[#0E0E0E] p-3 text-center xs:p-5 sm:gap-6">
            <h3 id={headingId} className="h4-medium font-sans">
              {name}
            </h3>
            <p className="body font-sans">{shortDescription}</p>
            <Price price={price} />
          </div>
        </div>
      </AppLink>
      <Badges
        badges={badges}
        className="pointer-events-none absolute top-3 right-3 z-20 max-w-[calc(100%-1.5rem)] justify-end"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] [box-shadow:inset_0_0px_3px_color-mix(in_srgb,var(--cosmic-white-1)_40%,transparent)]"
      />
    </motion.article>
  );
};

export default ProductCard;
