import type { Variants } from "motion/react";

export const collectionArticleVariants: Variants = {
  rest: {},
  hover: {},
};

export const collectionImageVariants: Variants = {
  rest: {
    scale: 1.1,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: "easeOut" },
  },
  hover: {
    scale: 1.15,
    filter: "blur(1px)",
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export const collectionButtonVariants: Variants = {
  rest: {
    scale: 1,
    x: 0,

    y: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  hover: {
    scale: 1.02,
    y: -3,
    x: 10,

    transition: { duration: 0.2, ease: "easeOut" },
  },
  tap: {
    x: 0,

    scale: 0.98,
    y: 0,
    transition: { duration: 0.1, ease: "easeOut" },
  },
};

export const collectionArrowVariants: Variants = {
  rest: {
    x: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  hover: {
    x: 3,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  tap: {
    x: 4,
    transition: { duration: 0.1, ease: "easeOut" },
  },
};
