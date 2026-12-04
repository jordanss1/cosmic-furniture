import type { Transition, Variant, Variants } from "motion/react";

export const tertiaryButtonVariants: Variants = {
  initial: {
    background: "var(--cosmic-white-1)",
    scale: 1,
  },
  hover: {
    scale: 0.97,
    background: "var(--cosmic-white-3)",
  },

  tap: {
    scale: 1.08,
    transition: {
      out: {
        type: "tween",
        duration: 0.12,
        ease: "easeOut",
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

export const newsletterSuccessVariant: Variant = {
  x: "110%",
  background: "var(--cosmic-white-1)",
  transformOrigin: "right",
  transition: {
    duration: 0.3,
    type: "tween",
    ease: "easeIn",
  },
};

export const newsletterButtonVariants: Variants = {
  ...tertiaryButtonVariants,
  success: newsletterSuccessVariant,
};

export const successCheckBgVariants: Variants = {
  initial: {
    background: "var(--cosmic-blue-1)",
    opacity: 0,
    scale: 0.7,
    y: 5,
    transformOrigin: "bottom",
  },
  animate: {
    transformOrigin: "bottom",
    scale: 1,
    opacity: 1,
    y: 0,
  },
  exit: {
    translateX: "110%",
    transition: {
      duration: 0.1,
      type: "tween",
      ease: "easeIn",
    },
  },
};

export const successCheckBgTransition: Transition = {
  duration: 0.6,
  type: "spring",
};
