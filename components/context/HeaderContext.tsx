"use client";

import type { MotionValue } from "motion/react";
import { createContext, useContext, type ReactNode } from "react";

type HeaderContextProps = {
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

const HeaderContext = createContext<HeaderContextProps | null>(null);

export const useHeader = () => {
  const context = useContext(HeaderContext);

  if (!context) {
    throw new Error("useHeader must be used within HeaderProvider");
  }

  return context;
};

const HeaderProvider = ({
  value,
  children,
}: {
  value: HeaderContextProps;
  children: ReactNode;
}) => <HeaderContext.Provider value={value}>{children}</HeaderContext.Provider>;

export default HeaderProvider;
