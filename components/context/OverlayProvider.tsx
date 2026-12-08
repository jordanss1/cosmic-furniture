"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

type OverlayContextType = {
  isOverlayVisible: boolean;
  openOverlay: () => void;
  closeOverlay: () => void;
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

export default function OverlayProvider({ children }: { children: ReactNode }) {
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);

  const openOverlay = useCallback(() => {
    setIsOverlayVisible(true);
  }, []);

  const closeOverlay = useCallback(() => {
    setIsOverlayVisible(false);
  }, []);

  const toggleOverlay = useCallback(() => {
    setIsOverlayVisible((prev) => !prev);
  }, []);

  return (
    <OverlayContext.Provider
      value={{ isOverlayVisible, openOverlay, closeOverlay, toggleOverlay }}
    >
      {children}
    </OverlayContext.Provider>
  );
}
