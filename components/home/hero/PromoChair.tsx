"use client";

import Image from "next/image";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
} from "react";
import {
  promoChairVariants,
  promoPreviewTransition,
  promoPreviewVariants,
} from "@/lib/animations/promo";
import { cn } from "@/lib/utils";
import { useOverlay } from "@/components/context/OverlayProvider";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import PromoShine from "./PromoShine";
import Button from "@/components/ui/Button";
import CircleIcon from "@/components/ui/icon/CircleIcon";
import Icon from "@/components/ui/icon";
import BenefitIconList, { benefitNames } from "@/components/ui/BenefitIconList";

export type PromoChairName = "starsoft" | "starthrone-elite" | "starthrone";

type PromoChairProduct = {
  eyebrow: string;
  name: string;
  description: string;
  price: string | number;
  href: string;
};

type PromoChairConfig = {
  image: string;
  mobileImage?: string;
  wrapperClassName: string;
  shadowClassName: string;
  transform: string;
  imageClassName: string;
  shineClassName?: string;
  shineDelay: number;
  shineDuration: number;
  product: PromoChairProduct;
};

const media = process.env.NEXT_PUBLIC_MEDIA_URL;

let suppressPreviewOpenUntil = 0;

const chairConfigs: Record<PromoChairName, PromoChairConfig> = {
  starsoft: {
    image: `${media}/chairs/starsoft/svg/promo1.webp`,
    wrapperClassName:
      "bottom-92 -left-4 xs:bottom-80 sm:bottom-64 md:bottom-48 md:-left-10 lg:-bottom-8 lg:-left-20 xl:bottom-0 2xl:-left-50",
    shadowClassName: "-bottom-10 left-10 h-1/2 w-full bg-black/80 blur-xl",
    transform: "perspective(1200px) rotateY(8deg)",
    imageClassName:
      "w-76 -scale-x-100 xs:w-86 sm:w-100 md:w-105 lg:w-136 xl:w-140 2xl:w-160",
    shineClassName: "-scale-x-100",
    shineDelay: 0,
    shineDuration: 4,
    product: {
      eyebrow: "Command Seating",
      name: "StarSoft",
      description:
        "STARSOFT™ is pure comfort and clean futuristic styling. The breathable upholstery keeps the chair cool, soft, and inviting while the silhouette stays bold and sculptural.",
      price: "6400",
      href: "/starsoft",
    },
  },
  "starthrone-elite": {
    image: `${media}/chairs/starthrone-elite/svg/promo1.webp`,
    mobileImage: `${media}/chairs/starthrone-elite/svg/promo2.webp`,
    wrapperClassName:
      "bottom-148 left-32 z-10 translate-y-4 xs:bottom-132 xs:left-[45%] sm:bottom-124 md:bottom-104 lg:bottom-84 lg:left-[48%] lg:-translate-x-1/2 xl:bottom-80 xl:left-1/2 2xl:bottom-82",
    shadowClassName: "-bottom-10 left-22 z-20 h-1/2 w-3/4 bg-black/80 blur-xl",
    transform: "perspective(1200px) translateZ(-80px)",
    imageClassName: "w-60 translate-x-6 xs:w-90 lg:w-112 2xl:w-115",
    shineClassName: "translate-x-6",
    shineDelay: 0.8,
    shineDuration: 5,
    product: {
      eyebrow: "Command Seating",
      name: "StarThrone Elite",
      description:
        "The STARTHRONE ELITE™ is true command seating from a luxury spacecraft lounge. The adaptive upholstery keeps the chair perfectly breathable, while the balancing core subtly shifts with your posture to create a “floating recline” effect.",
      price: "9800",
      href: "/starthrone-elite",
    },
  },
  starthrone: {
    image: `${media}/chairs/starthrone/svg/promo1.webp`,
    wrapperClassName:
      "-right-8 bottom-12 z-10 xs:bottom-4 sm:-bottom-8 lg:right-0 lg:bottom-20 xl:-right-14 xl:bottom-14 2xl:-right-18 2xl:bottom-20",
    shadowClassName: "-bottom-5 left-20 z-0 h-1/2 w-3/4 bg-black/80 blur-2xl",
    transform: "perspective(1200px) rotateY(-8deg)",
    imageClassName:
      "w-90 -scale-x-100 cursor-pointer xs:w-100 sm:w-108 lg:w-98 xl:w-110 2xl:w-115",
    shineClassName: "-scale-x-100",
    shineDelay: 1.4,
    shineDuration: 4,
    product: {
      eyebrow: "Command Seating",
      name: "StarThrone",
      description:
        "The STARTHRONE™ is ergonomic comfort and fluid movement. The OrbitTilt™ system creates a naturally balanced seating experience that responds smoothly to every shift in posture, making the chair feel impossibly supportive without stiffness.",
      price: "7800",
      href: "/starthrone",
    },
  },
};

const PromoChair = ({ name }: { name: PromoChairName }) => {
  const config = chairConfigs[name];
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewMounted, setPreviewMounted] = useState(false);
  const [previewLeft, setPreviewLeft] = useState<number | null>(null);
  const [previewTop, setPreviewTop] = useState<number | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hoveredRef = useRef(false);
  const pointerDownOpenRef = useRef(false);
  const { openOverlay, closeOverlay } = useOverlay();
  const shouldReduceMotion = usePrefersReducedMotion();
  const width = useViewportWidth();
  const isMobile = width <= BREAKPOINTS.lg;

  const image =
    width > 0 && isMobile && config.mobileImage
      ? config.mobileImage
      : config.image;

  const previewId = `promo-preview-${name}`;
  const previewHeadingId = `${previewId}-heading`;

  const openPreview = useCallback(() => {
    if (previewOpen) return;
    if (performance.now() < suppressPreviewOpenUntil) return;

    const wrapper = wrapperRef.current;

    if (wrapper) {
      const { left, width: wrapperWidth } = wrapper.getBoundingClientRect();
      const cardWidth = Math.min(40 * 16, window.innerWidth * 0.9);
      const margin = 16;
      const centeredLeft = left + wrapperWidth / 2 - cardWidth / 2;
      const clampedLeft = Math.min(
        Math.max(centeredLeft, margin),
        window.innerWidth - cardWidth - margin,
      );

      setPreviewLeft(clampedLeft - left);
    }

    setPreviewMounted(true);
    setPreviewOpen(true);
    openOverlay();
  }, [openOverlay, previewOpen]);

  const closePreview = useCallback(() => {
    setPreviewOpen(false);
    closeOverlay();
  }, [closeOverlay]);

  useEffect(() => {
    return () => {
      closeOverlay();
    };
  }, [closeOverlay]);

  useEffect(() => {
    if (!previewOpen) return;

    const handleOutsidePointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target as Node | null;

      if (!target) return;
      if (previewRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;

      suppressPreviewOpenUntil = performance.now() + 350;
      closePreview();
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
    };
  }, [previewOpen, closePreview]);

  useLayoutEffect(() => {
    if (!previewOpen) return;

    const wrapper = wrapperRef.current;
    const preview = previewRef.current;

    if (!wrapper || !preview) return;

    const wrapperRect = wrapper.getBoundingClientRect();
    const previewRect = preview.getBoundingClientRect();
    const margin = 16;
    const gap = 8;
    const availableAbove = wrapperRect.top - gap - margin;
    const availableBelow =
      window.innerHeight - wrapperRect.bottom - gap - margin;
    const fitsAbove = availableAbove >= previewRect.height;
    const fitsBelow = availableBelow >= previewRect.height;

    let top: number;

    if (fitsAbove) {
      top = wrapperRect.top - previewRect.height - gap;
    } else if (fitsBelow) {
      top = wrapperRect.bottom + gap;
    } else {
      top = (window.innerHeight - previewRect.height) / 2;
      top = Math.max(
        margin,
        Math.min(top, window.innerHeight - previewRect.height - margin),
      );
    }

    setPreviewTop(top - wrapperRect.top);
  }, [previewOpen, width]);

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    hoveredRef.current = true;
    openPreview();
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    hoveredRef.current = false;

    if (wrapperRef.current?.contains(document.activeElement)) return;

    closePreview();
  };

  const handleFocus = () => {
    openPreview();
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget as Node | null;

    if (!nextTarget) return;
    if (wrapperRef.current?.contains(nextTarget)) return;
    if (hoveredRef.current) return;

    closePreview();
  };

  const handleChairClick = () => {
    if (pointerDownOpenRef.current) {
      closePreview();
      return;
    }

    openPreview();
  };

  const handleChairPointerDown = () => {
    pointerDownOpenRef.current = previewOpen;
  };

  return (
    <div
      ref={wrapperRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={cn(
        "absolute",
        config.wrapperClassName,
        previewMounted && "z-160 lg:z-145",
      )}
    >
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute", config.shadowClassName)}
      />

      <div className="relative z-10" style={{ transform: config.transform }}>
        <button
          ref={triggerRef}
          type="button"
          onClick={handleChairClick}
          onPointerDown={handleChairPointerDown}
          aria-label={`Preview ${config.product.name}`}
          aria-expanded={previewOpen}
          aria-controls={previewId}
          className="block w-fit cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cosmic-blue-1"
        >
          <motion.div
            variants={promoChairVariants}
            initial="rest"
            animate={
              shouldReduceMotion ? "rest" : previewOpen ? "hover" : "rest"
            }
            whileHover={shouldReduceMotion ? undefined : "hover"}
            className="relative"
          >
            <Image
              priority
              width={444}
              height={401}
              className={cn(
                "relative z-10 h-auto cursor-pointer",
                config.imageClassName,
              )}
              src={image}
              alt=""
            />
            <PromoShine
              image={image}
              className={config.shineClassName}
              delay={config.shineDelay}
              duration={config.shineDuration}
            />
          </motion.div>
        </button>
      </div>

      <AnimatePresence onExitComplete={() => setPreviewMounted(false)}>
        {previewOpen && (
          <motion.div
            key={name}
            ref={previewRef}
            id={previewId}
            role="region"
            aria-labelledby={previewHeadingId}
            variants={promoPreviewVariants}
            initial={shouldReduceMotion ? false : "initial"}
            animate="animate"
            exit="exit"
            transition={
              shouldReduceMotion ? { duration: 0 } : promoPreviewTransition
            }
            style={{
              left: previewLeft ?? undefined,
              top: previewTop ?? undefined,
              bottom: previewTop != null ? "auto" : undefined,
            }}
            className="absolute bottom-full z-145 flex w-[min(40rem,90vw)] flex-col rounded-lg border border-white/15 bg-linear-to-b from-white/0 to-black/0 p-4 shadow-2xl backdrop-blur-xl sm:p-6"
          >
            <CircleIcon
              onClick={closePreview}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 p-2 lg:hidden"
            >
              <Icon name="x" size={12} className="icon" />
            </CircleIcon>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
              <Image
                height={200}
                className="mx-auto hidden h-auto w-56 shrink-0 object-contain sm:mx-0 sm:block"
                width={200}
                src={image}
                alt=""
              />
              <div className="flex min-w-0 flex-col gap-5 max-sm:shrink-0 sm:flex-1 [&>*]:shrink-0">
                <div className="flex flex-col gap-1">
                  <span className="pre-heading-product">
                    {config.product.eyebrow}
                  </span>
                  <h2
                    id={previewHeadingId}
                    className="h1-heavy text-3xl text-cosmic-white-1"
                  >
                    {config.product.name}
                  </h2>
                  <div className="mt-3">
                    <BenefitIconList benefits={benefitNames} />
                  </div>
                </div>
                <p className="body font-expletus text-cosmic-white-2">
                  {config.product.description}
                </p>
                <Button
                  href={config.product.href}
                  variant="primary-cta"
                  className="w-full p-3 text-center text-lg leading-5 whitespace-normal"
                  animatedBorder
                  borderWidth={4}
                >
                  Discover {config.product.name}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PromoChair;
