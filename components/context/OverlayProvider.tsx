"use client";

import { createContext, useCallback, useContext, useState } from "react";

type OverlayContextType = {
  isOverlayVisible: boolean;
  toggleOverlay: () => void;
};

const OverlayContext = createContext<OverlayContextType | undefined>(undefined);

export function useOverlay() {
  const context = useContext(OverlayContext);

  if (!context) {
    throw new Error("useOverlay must be used within OverlayProvider");
  }

  return context;
}

export default function OverlayProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);

  const toggleOverlay = useCallback(() => {
    setIsOverlayVisible((prev) => !prev);
  }, []);

  return (
    <OverlayContext.Provider value={{ isOverlayVisible, toggleOverlay }}>
      {children}
    </OverlayContext.Provider>
  );
}
