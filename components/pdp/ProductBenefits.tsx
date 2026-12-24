"use client";
import Image from "next/image";
import Icon from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { PDPProductBenefit } from "@/types/product";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import { useEffect, useRef, type Ref } from "react";
import { INTERVAL_LENGTH } from "../ui/BenefitSlide";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";

type ProductBenefitsProps = {
  benefits: PDPProductBenefit[];
  className?: string;
  vertical?: boolean;
  carousel?: boolean;
  selectedIndex?: number;
  handleClick?: (i: number) => void;
  listRef?: Ref<HTMLUListElement>;
  isInView?: boolean;
};

const BenefitVisual = ({ visual }: { visual: PDPProductBenefit["visual"] }) => (
  <span
    aria-hidden="true"
    className="flex size-8 shrink-0 items-center justify-center text-cosmic-white-1"
  >
    {visual.type === "svg" ? (
      <Icon name={visual.name} size={28} />
    ) : (
      <Image
        src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${visual.src}`}
        alt=""
        width={36}
        height={36}
        className="size-full object-contain"
      />
    )}
  </span>
);

const ProductBenefits = ({
  benefits,
  className,
  vertical = false,
  carousel = false,
  handleClick,
  selectedIndex,
  listRef,
  isInView = true,
}: ProductBenefitsProps) => {
  if (benefits.length === 0) return null;

  return (
    <ul
      ref={listRef}
      role="list"
      aria-label="Product benefits"
      className={cn(
        "grid gap-6 sm:auto-rows-fr lg:grid-cols-1",
        carousel && "max-lg:flex max-lg:touch-pan-y max-sm:gap-1.5",
        className,
      )}
    >
      {benefits.map((benefit, i) => {
        const isSelected = selectedIndex === i;
        const content = (
          <>
            <div
              className={cn(
                "flex gap-3",
                vertical ? "flex-col items-start" : "items-center",
              )}
            >
              <BenefitVisual visual={benefit.visual} />
              <h3 className="body font-semibold">{benefit.title}</h3>
            </div>
            <p className="body text-cosmic-white-2">{benefit.description}</p>
          </>
        );
        const contentClassName = cn(
          "flex h-full w-full flex-col gap-2",
          vertical && "justify-center",
          handleClick &&
            "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-blue-1",
        );

        return vertical ? (
          <li
            className={cn(
              "grid h-full grid-cols-1 gap-4 lg:grid-cols-[auto_1fr]",
              carousel && "w-full shrink-0 sm:w-69 lg:w-auto",
            )}
            key={benefit.title}
          >
            {selectedIndex !== undefined && (
              <BenefitProgress
                index={i}
                selectedIndex={selectedIndex}
                isInView={isInView}
              />
            )}

            {handleClick ? (
              <button
                type="button"
                aria-current={isSelected ? "true" : undefined}
                onClick={() => handleClick(i)}
                className={cn(contentClassName, "text-left")}
              >
                {content}
              </button>
            ) : (
              <div className={contentClassName}>{content}</div>
            )}
          </li>
        ) : (
          <li key={benefit.title} className="h-full">
            {handleClick ? (
              <button
                type="button"
                aria-current={isSelected ? "true" : undefined}
                onClick={() => handleClick(i)}
                className={cn(contentClassName, "text-left")}
              >
                {content}
              </button>
            ) : (
              <div className={contentClassName}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default ProductBenefits;

type BenefitProgressProps = {
  selectedIndex: number;
  index: number;
  isInView: boolean;
};

const BenefitProgress = ({
  selectedIndex,
  index,
  isInView,
}: BenefitProgressProps) => {
  const progress = useMotionValue(0);
  const previousSelectedIndex = useRef<number | null>(null);
  const width = useViewportWidth();
  const isTablet = width <= BREAKPOINTS.lg;

  const directionString = isTablet ? "to right" : "to bottom";

  const background = useMotionTemplate`
  linear-gradient(
    ${directionString},
    var(--cosmic-blue-1) ${progress}%,
    rgba(255, 255, 255, 0.3) ${progress}%
  )
`;

  useEffect(() => {
    const isSelected = selectedIndex === index;
    const isPastThisIndex = selectedIndex > index;
    const previousIndex = previousSelectedIndex.current;
    previousSelectedIndex.current = selectedIndex;

    if (isPastThisIndex) {
      progress.set(100);
      return;
    }

    if (!isSelected) {
      progress.set(0);
      return;
    }

    if (!isInView) {
      progress.set(0);
      return;
    }

    const wrappedBackToStart =
      previousIndex !== null && previousIndex > selectedIndex;

    if (wrappedBackToStart) {
      progress.set(0);
    }

    const controls = animate(progress, 100, {
      duration: INTERVAL_LENGTH / 1000,
      ease: "linear",
    });

    return () => controls.stop();
  }, [selectedIndex, progress, index, isInView]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ background }}
      className="h-px w-full lg:h-full lg:w-0.5"
    />
  );
};
