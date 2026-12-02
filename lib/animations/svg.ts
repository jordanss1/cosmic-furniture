import type { Transition, Variants } from "motion/react";
import { successCheckBgTransition } from "./buttons";

export const successCheckSvgVariants: Variants = {
  initial: {
    pathLength: 0,
  },
  animate: {
    pathLength: 1,
  },
};

export const successCheckSvgTransition: Transition = {
  duration: 0.1,
  delay: (successCheckBgTransition.duration as number) / 2,
};
