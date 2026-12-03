"use client";

import type { MotionValue } from "motion/react";
import { createContext, useContext, type ReactNode } from "react";

type HeaderMotionContextValue = {
  scrollProgress: MotionValue<number>;
  height: MotionValue<number>;
  opacity: MotionValue<number>;
  shadowOpacity: MotionValue<number>;
  logoScale: MotionValue<number>;
  fontSize: MotionValue<number>;
  iconSize: MotionValue<number>;
  btnPadding: MotionValue<number>;
  btnLogoSize: MotionValue<number>;
};

const HeaderMotionContext = createContext<HeaderMotionContextValue | null>(
  null,
);

export const useHeaderMotion = () => {
  const context = useContext(HeaderMotionContext);

  if (!context) {
    throw new Error("useHeaderMotion must be used within HeaderMotionProvider");
  }

  return context;
};

export const HeaderMotionProvider = ({
  value,
  children,
}: {
  value: HeaderMotionContextValue;
  children: ReactNode;
}) => (
  <HeaderMotionContext.Provider value={value}>
    {children}
  </HeaderMotionContext.Provider>
);
