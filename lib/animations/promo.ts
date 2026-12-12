import type { Transition, Variants } from "motion/react";

export const promoChairVariants: Variants = {
  rest: { scale: 1, y: 0 },
  hover: { scale: 0.9, y: -25 },
};

export const promoPreviewVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 12 },
};

export const promoPreviewTransition: Transition = {
  duration: 0.2,
  ease: "easeOut",
};

type PromoRimCustom = {
  delay: number;
  duration: number;
};

export const promoRimVariants: Variants = {
  rest: ({ delay, duration }: PromoRimCustom) => ({
    x: [0, 2, 0, -2, 0],
    y: [-1, 1, 2, 1, -1],
    opacity: [0.35, 0.9, 0.35],
    transition: {
      duration,
      delay,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "loop",
    },
  }),
  hover: {
    x: 0,
    y: 0,
    opacity: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  hidden: {
    x: 0,
    y: 0,
    opacity: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
};
