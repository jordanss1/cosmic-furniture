import type { MotionValue } from "motion/react";

export type HeaderContextProps = {
  scrollProgress: MotionValue<number>;
  height: MotionValue<number>;
  opacity: MotionValue<number>;
  shadowOpacity: MotionValue<number>;
  logoScale: MotionValue<number>;
  textScale: MotionValue<number>;
  iconScale: MotionValue<number>;
  btnPadding: MotionValue<number>;
  btnLogoSize: MotionValue<number>;
};
