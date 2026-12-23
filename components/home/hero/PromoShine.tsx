"use client";

import Image from "next/image";
import * as motion from "motion/react-client";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { promoRimVariants } from "@/lib/animations/promo";
import { cn } from "@/lib/utils";

type PromoShineProps = {
  image: string;
  className?: string;
  delay?: number;
  duration?: number;
  /** When provided, controls the shine instead of inheriting its parent variant. */
  active?: boolean;
};

const rimFilter =
  "brightness(5) invert(1) drop-shadow(0 0 2px #18e3ff) drop-shadow(0 0 14px rgba(24, 227, 255, 1)) drop-shadow(0 0 1px rgba(154, 58, 224, 1))";

const PromoShine = ({
  image,
  className,
  delay = 0,
  duration = 2.6,
  active,
}: PromoShineProps) => {
  const shouldReduceMotion = usePrefersReducedMotion();
  const isControlled = active !== undefined;

  if (shouldReduceMotion) return null;

  return (
    <motion.span
      aria-hidden="true"
      variants={promoRimVariants}
      custom={{ delay, duration }}
      initial={isControlled ? (active ? "rest" : "hidden") : undefined}
      animate={isControlled ? (active ? "rest" : "hidden") : undefined}
      className={cn(
        "pointer-events-none absolute inset-0 z-0 flex items-center justify-center",
        className,
      )}
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        loading="eager"
        fetchPriority="low"
        style={{ filter: rimFilter }}
        className="object-contain"
      />
    </motion.span>
  );
};

export default PromoShine;
