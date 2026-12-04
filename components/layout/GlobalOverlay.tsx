"use client";

import { useEffect } from "react";
import { useCart } from "../context/CartProvider";
import { useMenu } from "../context/MenuProvider";
import { cn } from "@/lib/utils";

export default function GlobalOverlay() {
  const { isCartOpen, closeCart } = useCart();
  const { isMenuOpen, closeMenu } = useMenu();

  const isOverlayVisible = isCartOpen || isMenuOpen;

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isOverlayVisible);

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOverlayVisible]);

  const closeModals = () => {
    if (isCartOpen) closeCart();
    if (isMenuOpen) closeMenu();
  };

  return (
    <div
      aria-hidden="true"
      onClick={closeModals}
      onPointerEnter={isMenuOpen ? () => closeMenu() : () => {}}
      className={cn(
        "fixed inset-0 bg-black/50 transition-opacity duration-300 ease-in-out",
        isOverlayVisible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0",
        isCartOpen ? "z-175" : "z-100",
      )}
    />
  );
}
