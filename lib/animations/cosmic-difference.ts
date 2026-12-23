import type { Variants } from "motion/react";

export const cosmicDifferenceCardVariants: Variants = {
  rest: {
    scale: 1,
    y: 0,
    filter:
      "drop-shadow(0 0 0 rgba(24, 227, 255, 0)) drop-shadow(0 0 0 rgba(24, 227, 255, 0))",
    transition: {
      duration: 0.35,
      ease: "easeOut",
    },
  },
  hover: {
    scale: 1.02,
    y: -6,
    filter:
      "drop-shadow(0 18px 30px rgba(24, 227, 255, 0.35)) drop-shadow(0 0 18px rgba(24, 227, 255, 0.2))",
    transition: {
      duration: 0.35,
      ease: "easeOut",
    },
  },
};
