"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import * as motion from "motion/react-client";
import BenefitIconFrame from "./BenefitIconFrame";

const benefitImages = {
  aeromesh: "aeromesh.webp",
  "cloudcore-suspension": "cloudcore-suspension1.webp",
  halopulse: "halopulse2.webp",
  "mood-glow": "moodglow-frame1.webp",
  "orbittilt-balance": "orbittilt4.webp",
  bouncecore: "bouncecore.webp",
  gravitynest: "gravitynest.webp",
  lunasync: "lunasync.webp",
  "neutron-weave": "neutron-weave.webp",
  "starphase-cooling": "starphase2.webp",
} as const;

export type BenefitIconName = keyof typeof benefitImages;

export const benefitNames = Object.keys(benefitImages) as BenefitIconName[];

type BenefitIconListProps = {
  benefits: BenefitIconName[];
};

const BenefitIconList = ({ benefits }: BenefitIconListProps) => {
  const [activeBenefit, setActiveBenefit] = useState<BenefitIconName | null>(
    null,
  );
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!activeBenefit) return;

    const handlePointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target as Node | null;

      if (target && listRef.current?.contains(target)) return;

      setActiveBenefit(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [activeBenefit]);

  return (
    <ul
      ref={listRef}
      role="list"
      aria-label="Product benefits"
      className="flex flex-wrap gap-2"
    >
      {benefits.map((benefit) => (
        <li key={benefit} className="flex">
          <BenefitIcon
            name={benefit}
            isLabelOpen={activeBenefit === benefit}
            onSelect={() => {
              setActiveBenefit((current) =>
                current === benefit ? null : benefit,
              );
            }}
          />
        </li>
      ))}
    </ul>
  );
};

export default BenefitIconList;

const largeBenefitIcons = new Set<BenefitIconName>([
  "cloudcore-suspension",
  "orbittilt-balance",
  "starphase-cooling",
]);

const formatBenefitName = (name: BenefitIconName) =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

const BenefitIcon = ({
  name,
  isLabelOpen,
  onSelect,
}: {
  name: BenefitIconName;
  isLabelOpen: boolean;
  onSelect: () => void;
}) => {
  const image = `${process.env.NEXT_PUBLIC_MEDIA_URL}/logos/${name}/${benefitImages[name]}`;
  const isLarge = largeBenefitIcons.has(name);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={formatBenefitName(name)}
      className="group relative size-9 cursor-pointer rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-blue-1"
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 rounded-md border border-white/15 bg-black/90 px-2 py-1 font-sans text-xs font-medium whitespace-nowrap text-cosmic-white-1 shadow-lg backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100",
          isLabelOpen ? "opacity-100" : "opacity-0",
        )}
      >
        {name}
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
