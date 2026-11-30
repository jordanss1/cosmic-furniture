import { Transition, Variants } from "motion";

export const formErrorTextVariants: Variants = {
  initial: { opacity: 0, x: 0 },
  animate: {
    opacity: 1,
    x: [0, -6, 6, -5, 5, -3, 3, 0],
    transition: {
      opacity: {
        duration: 0.3,
      },
    },
  },
};

export const formErrorTextTransition: Transition = {
  duration: 0.6,
  ease: "easeInOut",
  type: "tween",
};
