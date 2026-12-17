"use client";
import { BreadcrumbItem } from "@/types/breadcrumb";
import type { PDPProduct, ProductMediaItem } from "@/types/product";
import BreadCrumbs from "../ui/BreadCrumbs";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "motion/react";
import { animate } from "motion";
import useMeasure from "react-use-measure";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import Separator from "../ui/Separator";
import Badges from "../ui/Badges";
import ProductBenefits from "./ProductBenefits";
import ProductThumbnails from "./ProductThumbnails";
import Price from "../ui/Price";
import QuantityStepper from "../ui/QuantityStepper";
import Button from "../ui/Button";

type ProductDisplayPageProps = PDPProduct & {
  breadCrumbs: BreadcrumbItem[];
};

const MotionImage = motion.create(Image);

const ProductDisplayPage = ({
  name,
  eyebrow,
  description,
  price,
  benefits,
  images,
  videos,
  breadCrumbs,
  badges,
}: ProductDisplayPageProps) => {
  const [selectedMediaIndex, setSelectedMediaIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState(1);
  const shouldReduceMotion = usePrefersReducedMotion();
  const [galleryRef, bounds] = useMeasure();
  const trackX = useMotionValue(0);
  const trackAnimation = useRef<ReturnType<typeof animate> | null>(null);

  const media: ProductMediaItem[] = [
    ...images.map((src) => ({ type: "image" as const, src })),
    ...videos.map((src) => ({ type: "video" as const, src })),
  ];

  const handleSelectMedia = (i: number) => setSelectedMediaIndex(i);

  const handleQuantityChange = (quantity: number) => setQuantity(quantity);

  useEffect(() => {
    trackAnimation.current?.stop();
    trackAnimation.current = animate(
      trackX,
      -selectedMediaIndex * bounds.width,
      {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: "circOut",
      },
    );

    return () => trackAnimation.current?.stop();
  }, [bounds.width, selectedMediaIndex, shouldReduceMotion, trackX]);

  return (
    <div className="flex w-full min-w-0 flex-col">
      <section className="flex flex-col gap-6">
        <div>
          <BreadCrumbs size="sm" items={breadCrumbs} />
        </div>
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-6">
          <div className="flex min-w-0 flex-col-reverse gap-2 lg:flex-1 lg:flex-row">
            <ProductThumbnails
              media={media}
              selectedIndex={selectedMediaIndex}
              onSelect={handleSelectMedia}
            />
            <div ref={galleryRef} className="min-w-0 flex-1 overflow-hidden">
              <motion.div
                style={{ x: trackX }}
                drag="x"
                dragConstraints={{
                  left: -(media.length - 1) * bounds.width,
                  right: 0,
                }}
                dragElastic={0.12}
                dragMomentum={false}
                onDragStart={() => trackAnimation.current?.stop()}
                onDragEnd={(_, info) => {
                  const width = bounds.width;
                  if (!width) return;

                  const swipeThreshold = width * 0.15;
                  const velocityThreshold = 500;
                  let nextIndex = selectedMediaIndex;

                  if (
                    info.offset.x < -swipeThreshold ||
                    info.velocity.x < -velocityThreshold
                  ) {
                    nextIndex = Math.min(
                      selectedMediaIndex + 1,
                      media.length - 1,
                    );
                  } else if (
                    info.offset.x > swipeThreshold ||
                    info.velocity.x > velocityThreshold
                  ) {
                    nextIndex = Math.max(selectedMediaIndex - 1, 0);
                  }

                  if (nextIndex !== selectedMediaIndex) {
                    setSelectedMediaIndex(nextIndex);
                  } else {
                    trackAnimation.current?.stop();
                    trackAnimation.current = animate(
                      trackX,
                      -selectedMediaIndex * width,
                      {
                        duration: shouldReduceMotion ? 0 : 0.3,
                        ease: "circOut",
                      },
                    );
                  }
                }}
                className="flex w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
              >
                {media.map((item) =>
                  item.type === "image" ? (
                    <MotionImage
                      key={item.src}
                      initial={false}
                      className="aspect-777/549 w-full shrink-0 rounded-md object-cover"
                      alt=""
                      src={item.src}
                      width={777}
                      height={585}
                      priority
                      draggable={false}
                    />
                  ) : (
                    <video
                      key={item.src}
                      src={item.src}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={`${name} product video`}
                      draggable={false}
                      className="aspect-777/549 w-full shrink-0 rounded-md bg-black object-cover"
                    />
                  ),
                )}
              </motion.div>
            </div>
          </div>
          <div className="w-full lg:w-[clamp(23rem,35%,29rem)] lg:max-w-116 lg:min-w-92 lg:flex-none">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col">
                <Badges badges={badges} className="mb-5" />
                <div className="mb-6">
                  <span className="pre-heading-product">{eyebrow}</span>
                  <h1 className="h4-medium font-sans">{name}</h1>
                </div>
                <p className="body mb-4">{description}</p>
                <div className="mb-5">
                  <Price price={price} />
                </div>
                <div className="flex gap-4">
                  <QuantityStepper
                    value={quantity}
                    onChange={handleQuantityChange}
                  />
                  <Button
                    className="w-full"
                    borderWidth={3}
                    animatedBorder
                    variant="primary"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
              <Separator />
              <div className="flex flex-col gap-4">
                <h2 className="eyebrow mb-4 normal-case">The Finer Details</h2>
                <ProductBenefits benefits={benefits} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className=""></section>
    </div>
  );
};

export default ProductDisplayPage;
