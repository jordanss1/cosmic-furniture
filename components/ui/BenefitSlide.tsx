"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useMeasure from "react-use-measure";
import { motion, useMotionValue, useInView } from "motion/react";
import { animate } from "motion";
import ProductBenefits from "../pdp/ProductBenefits";
import ProductGalleryTrack from "../pdp/ProductGalleryTrack";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import {
  PDPProduct,
  PDPProductBenefit,
  ProductMediaItem,
} from "@/types/product";
import { cn } from "@/lib/utils";
import {
  GALLERY_INDEX_TRANSITION,
  GALLERY_SNAP_BACK_TRANSITION,
} from "@/lib/animations/gallery";

type BenefitSlideProps = {
  benefits: PDPProductBenefit[];
  className?: string;
  images: PDPProduct["images"];
};

export const INTERVAL_LENGTH = 5000;

const BenefitSlide = ({ benefits, images, className }: BenefitSlideProps) => {
  const timer = useRef<NodeJS.Timeout | null>(null);
  const benefitsRef = useRef(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [carouselRef, bounds] = useMeasure();
  const trackX = useMotionValue(0);
  const trackAnimation = useRef<ReturnType<typeof animate> | null>(null);
  const [maxScroll, setMaxScroll] = useState(0);
  const [benefitIndex, setBenefitIndex] = useState(0);
  const isInView = useInView(benefitsRef);
  const shouldReduceMotion = usePrefersReducedMotion();
  const viewportWidth = useViewportWidth();
  const isDesktop = viewportWidth >= BREAKPOINTS.lg;

  const galleryImages =
    images.images.length > 0 ? images.images : [images.defaultImage];
  const media: ProductMediaItem[] = galleryImages.map((src) => ({
    type: "image",
    src,
  }));

  const getTrackBounds = useCallback(() => {
    const list = listRef.current;
    if (!list) return null;

    const slides = Array.from(list.children) as HTMLElement[];
    const first = slides[0];
    const last = slides[slides.length - 1];
    if (!first || !last) return null;

    const baseLeft = first.offsetLeft;
    const contentEnd = last.offsetLeft - baseLeft + last.offsetWidth;

    return {
      baseLeft,
      maxOffset: Math.max(0, contentEnd - bounds.width),
      slides,
    };
  }, [bounds.width]);

  const getSlideTargetX = (index: number) => {
    const track = getTrackBounds();
    const slide = track?.slides[index];
    if (!track || !slide) return 0;

    const slideLeft = slide.offsetLeft - track.baseLeft;
    return -Math.max(0, Math.min(slideLeft, track.maxOffset));
  };

  const getRevealTargetX = useCallback(
    (index: number, currentOffset: number) => {
      const track = getTrackBounds();
      const slide = track?.slides[index];
      if (!track || !slide) return 0;

      const slideLeft = slide.offsetLeft - track.baseLeft;
      const slideRight = slideLeft + slide.offsetWidth;
      let nextOffset = currentOffset;

      if (slideLeft < currentOffset) {
        nextOffset = slideLeft;
      } else if (slideRight > currentOffset + bounds.width) {
        nextOffset = slideRight - bounds.width;
      }

      nextOffset = Math.max(0, Math.min(nextOffset, track.maxOffset));
      return -nextOffset;
    },
    [bounds.width, getTrackBounds],
  );

  const startTimer = () => {
    if (timer.current) {
      clearInterval(timer.current);
    }

    timer.current = setInterval(() => {
      setBenefitIndex((prev) => (prev + 1) % benefits.length);
    }, INTERVAL_LENGTH);
  };

  const handleClick = (i: number) => {
    setBenefitIndex(i);
    startTimer();
  };

  useEffect(() => {
    if (isInView) startTimer();

    return () => {
      if (timer.current) {
        return clearInterval(timer.current);
      }
    };
  }, [benefits.length, isInView]);

  useEffect(() => {
    if (isDesktop) return;

    const list = listRef.current;
    if (!list) return;

    const updateMaxScroll = () => {
      const slides = Array.from(list.children) as HTMLElement[];
      const first = slides[0];
      const last = slides[slides.length - 1];
      if (!first || !last) return;

      const baseLeft = first.offsetLeft;
      const contentEnd = last.offsetLeft - baseLeft + last.offsetWidth;

      setMaxScroll(Math.max(0, contentEnd - bounds.width));
    };

    const frame = requestAnimationFrame(updateMaxScroll);
    const observer = new ResizeObserver(updateMaxScroll);
    observer.observe(list);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [benefits.length, bounds.width, isDesktop]);

  useEffect(() => {
    trackAnimation.current?.stop();

    if (isDesktop) {
      trackAnimation.current = animate(trackX, 0, { duration: 0 });
      return () => trackAnimation.current?.stop();
    }

    const targetX = getRevealTargetX(benefitIndex, -trackX.get());
    trackAnimation.current = animate(
      trackX,
      targetX,
      shouldReduceMotion ? { duration: 0 } : GALLERY_INDEX_TRANSITION,
    );

    return () => trackAnimation.current?.stop();
  }, [
    benefitIndex,
    bounds.width,
    getRevealTargetX,
    isDesktop,
    shouldReduceMotion,
    trackX,
  ]);

  const snapBack = () => {
    trackAnimation.current?.stop();
    trackAnimation.current = animate(
      trackX,
      getSlideTargetX(benefitIndex),
      shouldReduceMotion ? { duration: 0 } : GALLERY_SNAP_BACK_TRANSITION,
    );
  };

  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-8 sm:items-start lg:flex-row lg:items-stretch lg:gap-4",
        className,
      )}
    >
      <div ref={benefitsRef} className="w-full min-w-0 lg:w-69 lg:shrink-0">
        <div ref={carouselRef} className="overflow-visible">
          <motion.div
            style={{ x: trackX }}
            drag={isDesktop ? false : "x"}
            dragConstraints={{ left: -maxScroll, right: 0 }}
            dragElastic={0.12}
            dragMomentum={false}
            onDragStart={() => trackAnimation.current?.stop()}
            onDragEnd={(_, info) => {
              if (isDesktop || !bounds.width) return;

              const shouldChange =
                Math.abs(info.offset.x) > bounds.width * 0.15 ||
                Math.abs(info.velocity.x) > 500;

              if (!shouldChange) {
                snapBack();
                return;
              }

              const direction = info.offset.x < 0 ? 1 : -1;
              const nextIndex = Math.max(
                0,
                Math.min(benefitIndex + direction, benefits.length - 1),
              );

              if (nextIndex === benefitIndex) {
                snapBack();
                return;
              }

              handleClick(nextIndex);
            }}
            className={cn(
              "w-full cursor-pointer touch-pan-y select-none",
              !isDesktop && "cursor-grab active:cursor-grabbing",
            )}
          >
            <ProductBenefits
              selectedIndex={benefitIndex}
              handleClick={handleClick}
              benefits={benefits}
              vertical
              carousel
              listRef={listRef}
              isInView={isInView}
            />
          </motion.div>
        </div>
      </div>
      <ProductGalleryTrack
        media={media}
        selectedIndex={benefitIndex}
        variant="benefit"
      />
    </div>
  );
};

export default BenefitSlide;
