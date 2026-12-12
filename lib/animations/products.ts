import type { Transition, Variants } from "motion/react";

export const productSlideVariants: Variants = {
  initial: {
    opacity: 0,
    y: -50,
    filter: "blur(10px)",
    scale: 0.9,
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
  },
  exit: {
    opacity: 0,
    y: 50,
    filter: "blur(10px)",
    scale: 0.8,
    transition: {
      duration: 0.1,
    },
  },
};

export const productSlideTransition: Transition = {
  y: {
    type: "tween",
    duration: 0.1,
    ease: "backOut",
  },
};
