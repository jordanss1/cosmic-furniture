"use client";

import { useId, useState, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/icon";
import Image from "next/image";
import * as motion from "motion/react-client";
import { cn } from "@/lib/utils";
import FeatureIconList from "@/components/ui/FeatureIconList";
import type { ProductsByNamesReturn } from "@/types/db";
import type { ProductImage } from "@/types/product";
import {
  collectionArticleVariants,
  collectionArrowVariants,
  collectionButtonVariants,
  collectionImageVariants,
} from "@/lib/animations/collections";
import {
  carouselSlideTransition,
  carouselSlideVariants,
} from "@/lib/animations/carousel";
import BenefitIconFrame from "@/components/ui/BenefitIconFrame";
import ContentCarousel from "@/components/ui/ContentCarousel";
import CarouselPillControls from "@/components/ui/CarouselPillControls";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";

type TopCollectionsClientProps = {
  products: ProductsByNamesReturn;
};

export const formatHref = (slug: string) =>
  slug.startsWith("/") ? slug : `/${slug}`;

const productCollectionOrder = ["starthrone-nova", "celestia-float"];

const productCollectionMeta: Record<
  string,
  Pick<
    CollectionCardProps,
    "description" | "cta" | "objectPosition" | "sizes" | "className" | "align"
  > & { image: ProductImage }
> = {
  "starthrone-nova": {
    description:
      "Command seating engineered for deep-space comfort and effortless support.",
    cta: "EXPLORE STARTHRONE",
    objectPosition: "center 45%",
    sizes:
      "(min-width: 1536px) 712px, (min-width: 1024px) calc((100vw - 128px) / 2), (min-width: 768px) calc(100vw - 112px), calc(100vw - 40px)",
    className: "lg:w-1/2",
    image: {
      wide: "/chairs/starthrone/6.webp",
      tall: "/chairs/starthrone/6-tall.webp",
    },
  },
  "celestia-float": {
    description:
      "Drift into stillness with a bed designed to feel like zero gravity.",
    cta: "EXPLORE CELESTIA",
    objectPosition: "90% 55%",
    sizes:
      "(min-width: 1536px) 712px, (min-width: 1024px) calc((100vw - 128px) / 2), (min-width: 768px) calc(100vw - 112px), calc(100vw - 40px)",
    className: "lg:w-1/2",
    align: "right",
    image: {
      wide: "/beds/celestia-float/4.webp",
      tall: "/beds/celestia-float/4-tall.webp",
    },
  },
};

const TopCollectionsClient = ({ products }: TopCollectionsClientProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const productCollections: CollectionCardProps[] =
    productCollectionOrder.flatMap((slug) => {
      const product = products.find(
        (item) => item.slug.replace(/^\//, "") === slug,
      );
      const meta = productCollectionMeta[slug];

      if (!product || !meta) return [];

      const { image, ...cardMeta } = meta;

      return [
        {
          ...cardMeta,
          title: product.name.toUpperCase(),
          image,
          href: formatHref(product.slug),
          featureList: <FeatureIconList features={product.features} />,
        },
      ];
    });

  const collections: CollectionCardProps[] = [
    {
      title: "NOVAFLOAT II COLLECTION",
      description:
        "Float beyond ordinary with CloudCore Suspension™ that makes every moment feel weightless.",
      image: {
        wide: "/sofas/novafloat-ii-soft/5.webp",
        tall: "/sofas/novafloat-ii-soft/5-tall.webp",
      },
      href: "/novafloat-ii",
      cta: "EXPLORE NOVAFLOAT II",
      objectPosition: "center 65%",
      sizes:
        "(min-width: 1536px) 1440px, (min-width: 768px) calc(100vw - 112px), calc(100vw - 40px)",
      featureList: (
        <BenefitIconFrame className="body flex items-center justify-center gap-2 p-2.5 font-expletus font-medium">
          <Icon name="star" size={12} />
          Most Loved Collection
        </BenefitIconFrame>
      ),
    },
    ...productCollections,
  ];

  return (
    <section aria-labelledby="top-collections" className="flex flex-col gap-12">
      <h2
        id="top-collections"
        className="h2 z-10 w-full text-left text-cosmic-white-1"
      >
        Top collections
      </h2>

      <div className="sm:hidden">
        <ContentCarousel
          items={collections}
          activeIndex={activeIndex}
          onIndexChange={setActiveIndex}
          getKey={(item) => item.title}
          getSlideLabel={(item, index) =>
            `${item.title}, ${index + 1} of ${collections.length}`
          }
          variants={carouselSlideVariants}
          transition={carouselSlideTransition}
          label="Top collections"
          className="gap-4"
          align="center"
          renderItem={(item) => <CollectionCard {...item} />}
          renderControls={({ items, activeIndex, goTo }) => (
            <CarouselPillControls
              items={items.map((item) => ({
                id: item.title,
                label: item.title,
              }))}
              activeIndex={activeIndex}
              onSelect={goTo}
              label="Select top collection"
            />
          )}
        />
      </div>

      <div className="hidden w-full flex-col gap-4 sm:flex">
        <CollectionCard {...collections[0]} />
        <div className="flex flex-col gap-4 lg:flex-row">
          {productCollections.map((collection) => (
            <CollectionCard key={collection.title} {...collection} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopCollectionsClient;

type CollectionCardProps = {
  title: string;
  description: string;
  image: ProductImage | string;
  href: string;
  cta: string;
  objectPosition?: string;
  sizes?: string;
  featureList?: ReactNode;
  className?: string;
  align?: "left" | "right";
};

const CollectionCard = ({
  title,
  description,
  image,
  href,
  cta,
  objectPosition,
  sizes,
  featureList,
  className,
  align = "left",
}: CollectionCardProps) => {
  const width = useViewportWidth();
  const isMobile = width <= BREAKPOINTS.sm;
  const imagePath =
    typeof image === "string" ? image : isMobile ? image.tall : image.wide;
  const src = `${process.env.NEXT_PUBLIC_MEDIA_URL}${imagePath}`;
  const isRightAligned = align === "right";
  const titleId = useId();

  return (
    <motion.article
      variants={collectionArticleVariants}
      initial="rest"
      animate="rest"
      whileHover="hover"
      aria-labelledby={titleId}
      className={cn("relative w-full cursor-pointer rounded-xl", className)}
    >
      <div className="relative z-20 flex h-fit min-h-80 flex-col justify-between gap-16 p-6 sm:h-100 sm:min-h-0 sm:gap-0">
        <div
          className={cn(
            "line flex flex-wrap items-start justify-between gap-4",
            isRightAligned && "lg:flex-row-reverse",
          )}
        >
          <h3
            id={titleId}
            className={cn(
              "h2-semibold -mt-2 max-w-sm text-cosmic-white-1",
              isRightAligned && "lg:text-right",
            )}
          >
            {title}
          </h3>
          {featureList}
        </div>
        <div
          className={cn(
            "flex flex-col gap-4 sm:gap-7",
            isRightAligned && "lg:items-end lg:text-right",
          )}
        >
          <p className="h5 max-w-lg font-expletus text-[16px] sm:text-lg">
            {description}
          </p>
          <Button
            href={href}
            prefetch={true}
            variant="transparent"
            className="sub-heading flex w-fit gap-4 font-semibold whitespace-normal sm:whitespace-nowrap"
            variants={collectionButtonVariants}
            initial="rest"
            animate="rest"
            whileHover="hover"
            whileTap="tap"
          >
            {cta}
            <motion.span
              variants={collectionArrowVariants}
              className="inline-flex"
            >
              <Icon name="arrow-right" size={60} />
            </motion.span>
          </Button>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 rounded-xl bg-black/50"
      />
      <div className="absolute inset-0 z-0 overflow-hidden rounded-xl">
        <motion.div
          variants={collectionImageVariants}
          className="relative h-full w-full"
        >
          <Image
            fill
            sizes={sizes}
            style={{ objectPosition: objectPosition ?? "center" }}
            className="h-full w-full object-cover"
            src={src}
            alt=""
          />
        </motion.div>
      </div>
    </motion.article>
  );
};
