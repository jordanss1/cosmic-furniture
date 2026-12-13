"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { HeaderContextProps } from "@/types/header";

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
