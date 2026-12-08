import { Transition, Variants, stagger } from "motion";

export const cartDrawerVariants: Variants = {
  animate: (open) => ({
    x: open ? "var(--cart-x-open)" : "100%",
    scaleY: open ? 1 : 0.97,
    transition: {
      x: {
        type: "tween",
        duration: open ? 0.4 : 0.3,
      },
    },
  }),
};

export const cartDrawerTransition: Transition = {
  type: "tween",
};

export const cartItemVariants: Variants = {
  initial: { opacity: 1 },
  animate: { opacity: 1 },
  exit: { height: 0, opacity: 0, filter: "blur(20px)" },
};
export const cartItemTransition: Transition = {
  duration: 0.4,
  ease: "easeInOut",
};
export const cartSummaryVariants: Variants = {
  initial: { opacity: 1 },
  animate: { opacity: 1 },
  exit: { height: 0, opacity: 0, filter: "blur(20px)" },
};
export const cartSummaryTransition: Transition = {
  duration: 0.4,
  ease: "easeInOut",
};
export const cartEmptyTransition: Transition = {
  duration: 0.4,
  delayChildren: stagger(0.2),
  ease: "easeInOut",
  from: "",
};

export const cartEmptyVariants: Variants = {
  initial: { filter: "blur(10px)", scale: 0.9 },
  animate: { filter: "blur(0px)", scale: 1 },
  exit: {
    filter: "blur(10px)",
    scale: 0.9,
    transition: {
      duration: (cartEmptyTransition.duration as number) / 2,
    },
  },
};

export const cartEmptyTextVariants: Variants = {
  initial: { x: 10, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: {
    scale: 0.9,
    opacity: 0,
    transition: {
      duration: (cartEmptyTransition.duration as number) / 2,
    },
  },
};

export const cartEmptyTextTransition: Transition = {
  duration: 0.2,
  ease: "easeIn",
};
export const cartEmptyButtonVariants: Variants = {
  initial: { scale: 0.9, opacity: 0 },
  animate: { scale: 1, opacity: 1, transition: { duration: 0.1 } },
  exit: {
    scale: 0.9,
    opacity: 0,
    transition: {
      duration: (cartEmptyTransition.duration as number) / 2,
    },
  },
  hover: {
    scale: 1.02,
    transition: { duration: 0.2, type: "tween", ease: "backIn" },
  },
  tap: {
    scale: 0.96,
    transition: { duration: 0.1 },
  },
};

export const cartCheckoutButtonVariants: Variants = {
  hover: { scale: 1.05 },
  tap: { scale: 1 },
};

export const cartEmptyButtonTransition: Transition = {
  duration: 0.2,
  ease: "easeIn",
};
