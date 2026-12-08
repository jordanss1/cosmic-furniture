import { Transition, Variants } from "motion";

export const headerImageLinkVariants: Variants = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.96 },
};

export const headerImageLinkTransition: Transition = {
  duration: 0.2,
  ease: "easeOut",
};

export const navLinkColorVariants: Variants = {
  closed: { color: "var(--cosmic-white-1)" },
  open: { color: "var(--cosmic-blue-1)" },
};

export const navLinkColorTransition: Transition = {
  duration: 0.3,
};

export const menuBlurVariants: Variants = {
  closed: { filter: "blur(3px)" },
  open: { filter: "blur(0px)" },
};

export const headerSeparatorVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export const menuHeightTransition = (isOpen: boolean): Transition => ({
  duration: isOpen ? 0.4 : 0.2,
  ease: "easeInOut",
});

export const menuProgressTransition: Transition = {
  duration: 0.3,
  ease: "easeInOut",
};

export const mobileMenuVariants: Variants = {
  closed: { x: "-100%" },
  open: { x: "0%" },
};

export const mobileMenuTransition: Transition = {
  type: "tween",
  duration: 0.3,
  ease: "easeInOut",
};

export const mobileMenuListVariants: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: (height: number) => ({
    opacity: 1,
    y: 0,
    height: height ? height : "auto",
  }),
  exit: { opacity: 0, y: -10 },
};

export const mobileMenuListTransition: Transition = {
  duration: 0.25,
  ease: "easeInOut",
};

export const mobileMenuNestedLinkVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
};

export const mobileMenuNestedItemVariants: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: (height: number) => ({
    opacity: 1,
    y: 0,
    height: height ? height : "auto",
    transition: {
      ...mobileMenuListTransition,
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  }),
  exit: {
    opacity: 0,
    y: -10,
    height: 0,
    transition: {
      ...mobileMenuListTransition,
    },
  },
};

export const mobileMenuChevronLeftVariants: Variants = {
  initial: { x: "-100%", opacity: 0 },
  animate: { x: "0%", opacity: 1 },
  exit: { x: "-100%", opacity: 0 },
};

export const mobileMenuChevronRightVariants: Variants = {
  initial: { x: "100%", opacity: 0 },
  animate: { x: "0%", opacity: 1 },
  exit: { x: "100%", opacity: 0 },
};

export const mobileMenuIconTransition: Transition = {
  duration: 0.1,
  ease: "easeIn",
};

export const mobileMenuButtonVariants: Variants = {
  forward: { justifyContent: "space-between" },
  back: { justifyContent: "normal" },
};

export const mobileMenuTextVariants: Variants = {
  forward: { scale: 1, fontWeight: 400, x: 0 },
  back: { scale: 0.7, fontWeight: 600, x: 20 },
};
