"use client";

import { useSyncExternalStore } from "react";

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

const subscribe = (onStoreChange: () => void) => {
  window.addEventListener("resize", onStoreChange);

  return () => window.removeEventListener("resize", onStoreChange);
};

const getSnapshot = () => window.innerWidth;

const getServerSnapshot = () => 0;

const useViewportWidth = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export default useViewportWidth;
