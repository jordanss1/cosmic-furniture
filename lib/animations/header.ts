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
