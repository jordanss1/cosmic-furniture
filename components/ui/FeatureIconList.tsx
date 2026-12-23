"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import * as motion from "motion/react-client";
import BenefitIconFrame from "./BenefitIconFrame";
import type { ProductFeature } from "@/types/product";

type FeatureIconListProps = {
  features: ProductFeature[];
};

const FeatureIconList = ({ features }: FeatureIconListProps) => {
  const [activeFeature, setActiveFeature] = useState<
    ProductFeature["name"] | null
  >(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!activeFeature) return;

    const handlePointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target as Node | null;

      if (target && listRef.current?.contains(target)) return;

      setActiveFeature(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [activeFeature]);

  return (
    <ul
      ref={listRef}
      role="list"
      aria-label="Product features"
      className="flex flex-wrap gap-2"
    >
      {features.map((feature) => (
        <li key={feature.name} className="flex">
          <FeatureIcon
            feature={feature}
            isLabelOpen={activeFeature === feature.name}
            onSelect={() => {
              setActiveFeature((current) =>
                current === feature.name ? null : feature.name,
              );
            }}
          />
        </li>
      ))}
    </ul>
  );
};

export default FeatureIconList;

const largeFeatureIcons = new Set<ProductFeature["name"]>([
  "cloudcore-suspension",
  "orbittilt-balance",
  "starphase-cooling",
]);

const FeatureIcon = ({
  feature,
  isLabelOpen,
  onSelect,
}: {
  feature: ProductFeature;
  isLabelOpen: boolean;
  onSelect: () => void;
}) => {
  const image = `${process.env.NEXT_PUBLIC_MEDIA_URL}${feature.image}`;
  const isLarge = largeFeatureIcons.has(feature.name);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={feature.label}
      className="group relative size-9 cursor-pointer rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-blue-1"
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 rounded-md border border-white/15 bg-black/90 px-2 py-1 font-sans text-xs font-medium whitespace-nowrap text-cosmic-white-1 shadow-lg backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100",
          isLabelOpen ? "opacity-100" : "opacity-0",
        )}
      >
        {feature.label}
      </span>
      <motion.div whileHover={{ scale: 1.3 }} className="relative size-full">
        <BenefitIconFrame
          className={cn("size-full", isLarge ? "p-0" : "p-1.5")}
        >
          <Image
            src={image}
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="relative z-10 size-full object-contain"
          />
        </BenefitIconFrame>
      </motion.div>
    </button>
  );
};
