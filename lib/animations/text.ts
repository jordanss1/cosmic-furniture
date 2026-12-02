import type { Transition, Variants } from "motion/react";

export const quantityVariants: Variants = {
  initial: {
    x: 5,
    transformOrigin: "left",
    filter: "blur(0px)",
  },
  animate: {
    transformOrigin: "left",
    x: 0,
  },
  exit: {
    x: "100%",
    filter: "blur(.5px)",
    transition: {
      duration: 0.1,
      type: "tween",
      ease: "easeIn",
    },
  },
};

export const quantityTransition: Transition = {
  duration: 0.3,
  type: "spring",
};
