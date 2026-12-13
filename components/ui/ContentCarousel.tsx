"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import type { Transition, Variants } from "motion/react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

export type ContentCarouselControls<T> = {
  items: T[];
  activeIndex: number;
  goTo: (index: number) => void;
};

type ContentCarouselProps<T> = {
  items: T[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  getKey: (item: T, index: number) => string;
  renderItem: (item: T, index: number) => ReactNode;
  /** `animate` is the visible state and `exit` is the hidden state. */
  variants: Variants;
  transition?: Transition;
  getSlideLabel?: (item: T, index: number) => string;
  /** Align shorter slides to the end of the tallest slide's row. */
  align?: "center" | "end";
  renderControls?: (controls: ContentCarouselControls<T>) => ReactNode;
  label?: string;
  className?: string;
};

const ContentCarousel = <T,>({
  items,
  activeIndex,
  onIndexChange,
  getKey,
  renderItem,
  variants,
  transition,
  getSlideLabel,
  align = "center",
  renderControls,
  label = "Content carousel",
  className,
}: ContentCarouselProps<T>) => {
  const shouldReduceMotion = usePrefersReducedMotion();
  const activeItem = items[activeIndex];

  if (!activeItem) return null;

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      className={cn("flex w-full flex-1 flex-col", className)}
    >
      <div
        className={cn(
          "grid flex-1",
          align === "end" ? "items-end" : "items-center",
        )}
      >
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          const slideLabel = getSlideLabel
            ? getSlideLabel(item, index)
            : `${index + 1} of ${items.length}`;

          return (
            <motion.div
              key={getKey(item, index)}
              role="group"
              aria-roledescription="slide"
              aria-label={slideLabel}
              aria-hidden={isActive ? undefined : true}
              inert={!isActive}
              variants={variants}
              initial={false}
              animate={isActive ? "animate" : "exit"}
              transition={shouldReduceMotion ? { duration: 0 } : transition}
              className={cn(
                "col-start-1 row-start-1",
                align === "center" ? "h-fit" : "h-full",
                !isActive && "pointer-events-none",
              )}
            >
              {renderItem(item, index)}
            </motion.div>
          );
        })}
      </div>

      <p role="status" aria-atomic="true" className="sr-only">
        Showing {activeIndex + 1} of {items.length}
      </p>

      {renderControls?.({
        items,
        activeIndex,
        goTo: onIndexChange,
      })}
    </section>
  );
};

export default ContentCarousel;
