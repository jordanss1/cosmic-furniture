import type { Transition, Variants } from "motion/react";

export const fabricSlideVariants: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
};

export const fabricSlideTransition: Transition = {
  duration: 0.35,
  ease: "easeOut",
};

export const fabricBackgroundTransition: Transition = {
  duration: 0.7,
  ease: "easeInOut",
};
