"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "motion/react";
import { animate } from "motion";
import useMeasure from "react-use-measure";
import { useError } from "@/components/context/ErrorProvider";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";
import type { ProductMediaItem } from "@/types/product";
import { cn } from "@/lib/utils";
import {
  GALLERY_INDEX_TRANSITION,
  GALLERY_SNAP_BACK_TRANSITION,
} from "@/lib/animations/gallery";

type ProductGalleryTrackProps = {
  media: ProductMediaItem[];
  selectedIndex: number;
  onSelectedIndexChange?: (index: number) => void;
  name?: string;
  className?: string;
  variant?: "main" | "benefit";
  priority?: boolean;
};

const MotionImage = motion.create(Image);

const ProductGalleryTrack = ({
  media,
  selectedIndex,
  onSelectedIndexChange,
  name = "",
  className,
  variant = "main",
  priority = false,
}: ProductGalleryTrackProps) => {
  const { showError } = useError();
  const shouldReduceMotion = usePrefersReducedMotion();
  const [galleryRef, bounds] = useMeasure();
  const reportedErrors = useRef(new Set<string>());
  const trackX = useMotionValue(0);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
  const viewportWidth = useViewportWidth();
  const isSmallScreen = viewportWidth < BREAKPOINTS.sm;
  const isDesktop = viewportWidth >= BREAKPOINTS.lg;
  const useTallImage = variant === "main" && (isSmallScreen || isDesktop);
  const isBenefit = variant === "benefit";
  const trackAnimation = useRef<ReturnType<typeof animate> | null>(null);
  const activeIndex = Math.max(
    0,
    Math.min(selectedIndex, Math.max(media.length - 1, 0)),
  );
  const isInteractive = Boolean(onSelectedIndexChange);

  const reportMediaError = (key: string, title: string, details: string) => {
    if (reportedErrors.current.has(key)) return;

    reportedErrors.current.add(key);
    showError({ title, details });
  };

  useEffect(() => {
    trackAnimation.current?.stop();
    trackAnimation.current = animate(
      trackX,
      -activeIndex * bounds.width,
      shouldReduceMotion ? { duration: 0 } : GALLERY_INDEX_TRANSITION,
    );

    return () => trackAnimation.current?.stop();
  }, [activeIndex, bounds.width, shouldReduceMotion, trackX]);

  return (
    <div
      ref={galleryRef}
      className={cn(
        "min-w-0 flex-1 overflow-hidden",
        isBenefit && "lg:h-full",
        className,
      )}
    >
      <motion.div
        style={{ x: trackX }}
        drag={isInteractive ? "x" : false}
        dragConstraints={{
          left: -(media.length - 1) * bounds.width,
          right: 0,
        }}
        dragElastic={0.12}
        dragMomentum={false}
        onDragStart={() => trackAnimation.current?.stop()}
        onDragEnd={(_, info) => {
          if (!onSelectedIndexChange) return;

          const width = bounds.width;
          if (!width) return;

          const shouldChange =
            Math.abs(info.offset.x) > width * 0.15 ||
            Math.abs(info.velocity.x) > 500;

          if (!shouldChange) {
            trackAnimation.current = animate(
              trackX,
              -activeIndex * width,
              shouldReduceMotion
                ? { duration: 0 }
                : GALLERY_SNAP_BACK_TRANSITION,
            );
            return;
          }

          const direction = info.offset.x < 0 ? 1 : -1;
          onSelectedIndexChange(
            Math.max(0, Math.min(activeIndex + direction, media.length - 1)),
          );
        }}
        className={cn(
          "flex w-full touch-pan-y select-none",
          isBenefit && "lg:h-full",
          isInteractive && "cursor-grab active:cursor-grabbing",
        )}
      >
        {media.map((item, itemIndex) => {
          if (item.type === "image") {
            const imageSrc = `${process.env.NEXT_PUBLIC_MEDIA_URL}${
              useTallImage ? item.src.tall : item.src.wide
            }`;
            const isPriorityImage = priority && itemIndex === 0;
            const isLoaded = Boolean(loadedImages[imageSrc]);

            return (
              <div
                key={imageSrc}
                className={cn(
                  "relative w-full shrink-0 overflow-hidden rounded-md",
                  isBenefit
                    ? "aspect-777/549 lg:aspect-auto lg:h-full"
                    : "aspect-585/777 sm:aspect-777/549 lg:aspect-585/777",
                )}
              >
                {!isLoaded && !isPriorityImage && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 animate-pulse rounded-md bg-cosmic-white-1/10 motion-reduce:animate-none"
                  />
                )}
                <MotionImage
                  initial={false}
                  className={cn(
                    "h-full w-full rounded-md object-cover transition-opacity duration-300",
                    isPriorityImage || isLoaded ? "opacity-100" : "opacity-0",
                  )}
                  alt={
                    name
                      ? `${name} product image ${itemIndex + 1}`
                      : `Product image ${itemIndex + 1}`
                  }
                  src={imageSrc}
                  width={useTallImage ? 585 : 777}
                  height={useTallImage ? 777 : 585}
                  sizes="(min-width: 1024px) 65vw, 100vw"
                  loading={isPriorityImage ? "eager" : "lazy"}
                  fetchPriority={isPriorityImage ? "high" : "auto"}
                  preload={isPriorityImage}
                  draggable={false}
                  onLoad={() =>
                    setLoadedImages((current) => ({
                      ...current,
                      [imageSrc]: true,
                    }))
                  }
                  onError={() =>
                    reportMediaError(
                      imageSrc,
                      "Couldn’t load product image",
                      "One of the product images failed to load. Please try again.",
                    )
                  }
                />
              </div>
            );
          }

          const isActiveVideo = itemIndex === activeIndex;

          return (
            <video
              key={`${item.src}-${isActiveVideo ? "active" : "inactive"}`}
              src={
                isActiveVideo
                  ? `${process.env.NEXT_PUBLIC_MEDIA_PUBLIC_URL}${item.src}`
                  : undefined
              }
              controls={isActiveVideo}
              playsInline
              autoPlay={isActiveVideo}
              muted
              preload={isActiveVideo ? "metadata" : "none"}
              aria-label={name ? `${name} product video` : "Product video"}
              draggable={false}
              onError={() =>
                reportMediaError(
                  `video:${item.src}`,
                  "Couldn’t load product video",
                  "The product video failed to load. Please try again.",
                )
              }
              className="w-full shrink-0 rounded-md bg-black object-cover sm:aspect-777/549"
            />
          );
        })}
      </motion.div>
    </div>
  );
};

export default ProductGalleryTrack;
