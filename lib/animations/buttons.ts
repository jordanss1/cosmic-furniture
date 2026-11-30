import type { Transition, Variants } from "motion/react";

export const tertiaryButtonVariants: Variants = {
  initial: {
    background: "var(--cosmic-white-1)",
  },
  hover: {
    scale: 0.97,
    background: "var(--cosmic-white-3)",
  },
  tap: {
    scale: 1.08,
    background: "var(--cosmic-white-1)",
    transition: {
      background: {
        delay: 0,
      },
    },
  },
};

export const tertiaryButtonTransition: Transition = {
  duration: 0.1,
  background: {
    delay: 0.1,
  },
  type: "spring",
};
