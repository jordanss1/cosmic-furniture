"use client";

import { useOverlay } from "@/components/context/OverlayProvider";
import { useEffect } from "react";
import { useCart } from "../context/CartProvider";

export default function GlobalOverlay() {
  const { isOverlayVisible } = useOverlay();
  const { toggleCart } = useCart();

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isOverlayVisible);

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOverlayVisible]);

  return (
    <div
      aria-hidden="true"
      onClick={toggleCart}
      className={`fixed inset-0 z-100 bg-black/50 transition-opacity duration-300 ease-in-out ${
        isOverlayVisible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    />
  );
}
