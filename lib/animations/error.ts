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

export const errorContainerTransition: Transition = {
  duration: 0.2,
  ease: "easeOut",
};

export const errorContainerVariant: Variants = {
  initial: { opacity: 0, y: 16, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
  exit: { opacity: 0, y: -32, scale: 0.98 },
};

export const errorTextVariants: Variants = {
  initial: { opacity: 0, x: 15, filter: "blur(2px)" },
  animate: {
    opacity: 1,
    filter: "blur(0px)",
    x: 0,
    transition: {
      delay: (errorContainerTransition.duration as number) / 1.5,
    },
  },
  exit: { opacity: 0, x: 0 },
};

export const errorTextTransition: Transition = { type: "tween", duration: 0.1 };
