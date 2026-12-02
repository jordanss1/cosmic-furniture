import { Transition, Variants } from "motion";

export const cartDrawerVariants: Variants = {
  animate: (open) => ({
    x: open ? "-2%" : "100%",
    scaleY: open ? 1 : 0.97,
    transition: {
      x: {
        type: "tween",
        duration: open ? 0.4 : 0.2,
      },
    },
  }),
};

export const cartDrawerTransition: Transition = {
  duration: 0.4,
  type: "tween",
};
