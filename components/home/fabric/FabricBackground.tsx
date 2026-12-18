"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import ColorCrazeSvg from "@/components/ui/svg/ColorCrazeSvg";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { fabricBackgroundTransition } from "@/lib/animations/fabric";
import type { FabricItem } from "@/types/fabric";

const BLUR_MASK =
  "linear-gradient(to bottom, #000 0%, #000 80%, transparent 100%)";

const TINT_GRADIENT =
  "linear-gradient(to bottom, rgb(0 0 0 / 0.3) 0%, #00000040 20%, color-mix(in srgb, var(--cosmic-blue-1) 5%, transparent) 50%, transparent 100%)";

const blurMaskStyle = {
  maskImage: BLUR_MASK,
  WebkitMaskImage: BLUR_MASK,
  maskMode: "alpha",
} as CSSProperties;

type FabricBackgroundProps = {
  items: FabricItem[];
  activeIndex: number;
};

const FabricBackground = ({ items, activeIndex }: FabricBackgroundProps) => {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-screen -translate-x-1/2"
    >
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: index === activeIndex ? 1 : 0 }}
          transition={
            shouldReduceMotion ? { duration: 0 } : fabricBackgroundTransition
          }
        >
          <Image
            fill
            src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${item.background}`}
            alt=""
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      ))}

      <ColorCrazeSvg
        className="absolute inset-0 z-20 h-full w-full bg-black opacity-40"
        svgProps={{ preserveAspectRatio: "xMidYMid slice" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-30 backdrop-blur-2xl"
        style={blurMaskStyle}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-40"
        style={{ backgroundImage: TINT_GRADIENT }}
      />
    </div>
  );
};

export default FabricBackground;
