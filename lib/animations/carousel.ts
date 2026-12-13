import type { Transition, Variants } from "motion/react";

export const carouselSlideVariants: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
};

export const carouselSlideTransition: Transition = {
  duration: 0.35,
  ease: "easeOut",
};
