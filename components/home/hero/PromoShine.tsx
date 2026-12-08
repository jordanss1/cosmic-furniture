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
};

const rimFilter =
  "brightness(5) invert(1) drop-shadow(0 0 2px #18e3ff) drop-shadow(0 0 14px rgba(24, 227, 255, 1)) drop-shadow(0 0 1px rgba(154, 58, 224, 1))";

const PromoShine = ({
  image,
  className,
  delay = 0,
  duration = 2.6,
}: PromoShineProps) => {
  const shouldReduceMotion = usePrefersReducedMotion();

  if (shouldReduceMotion) return null;

  return (
    <motion.span
      aria-hidden="true"
      variants={promoRimVariants}
      custom={{ delay, duration }}
      className={cn(
        "pointer-events-none absolute inset-0 z-0 flex items-center justify-center",
        className,
      )}
    >
      <Image
        src={image}
        width={444}
        height={401}
        alt=""
        loading="eager"
        style={{ filter: rimFilter }}
        className="h-full w-full object-contain"
      />
    </motion.span>
  );
};

export default PromoShine;
