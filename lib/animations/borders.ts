import type { Variants } from "motion/react";

export const borderRingVariants: Variants = {
  idle: (borderWidth: number) => ({
    padding: borderWidth,
    scaleY: 1,
    translateY: 0,
    transition: {
      padding: {
        duration: 0.1,
        type: "tween",
        ease: "easeIn",
      },
    },
  }),
  hover: (borderWidth: number) => ({
    padding: [borderWidth, borderWidth + 3, borderWidth + 2],
    scaleY: [1, 1.15],
    translateY: [0, 1, -2, 0],
    transition: {
      padding: {
        duration: 0.3,
        type: "tween",
        ease: "backIn",
      },
    },
  }),
  "hover-padding": (borderWidth: number) => ({
    padding: [borderWidth, borderWidth + 3, borderWidth + 2],
    scaleY: 1,
    translateY: 0,
    transition: {
      padding: {
        duration: 0.3,
        type: "tween",
        ease: "backIn",
      },
    },
  }),
};
