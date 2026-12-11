"use client";

import { useEffect } from "react";
import { useCart } from "../context/CartProvider";
import { useMenu } from "../context/MenuProvider";
import { useOverlay } from "../context/OverlayProvider";
import { cn } from "@/lib/utils";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";

export default function GlobalOverlay() {
  const { isCartOpen, closeCart } = useCart();
  const { isMenuOpen, closeMenu } = useMenu();
  const { isOverlayVisible: isPreviewOpen, closeOverlay } = useOverlay();
  const isDesktop = useViewportWidth() >= BREAKPOINTS.lg;

  const desktopMenuOpen = isDesktop && isMenuOpen;
  const isModalOpen = isCartOpen || isMenuOpen;
  const isOverlayVisible = isModalOpen || isPreviewOpen;
  const isPreviewOnly = isPreviewOpen && !isModalOpen;

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isModalOpen);

    if (!isModalOpen) return;

    const html = document.documentElement;
    const previousOverflowY = html.style.overflowY;

    html.style.overflowY = "hidden";

    return () => {
      html.style.overflowY = previousOverflowY;
      document.body.classList.remove("overflow-hidden");
    };
  }, [isModalOpen]);

  const closeModals = () => {
    if (isCartOpen) closeCart();
    if (isMenuOpen) closeMenu();
    closeOverlay();
  };

  const zIndex = isPreviewOnly
    ? "z-140"
    : isCartOpen || !desktopMenuOpen
      ? "z-175"
      : "z-100";

  return (
    <div
      aria-hidden="true"
      onClick={closeModals}
      onPointerEnter={() => {
        if (isDesktop && isMenuOpen) closeMenu();
      }}
      className={cn(
        "fixed inset-0 bg-black/50 transition-opacity duration-300 ease-in-out motion-reduce:transition-none",
        isOverlayVisible ? "opacity-100" : "opacity-0",
        isOverlayVisible && !isPreviewOnly
          ? "pointer-events-auto"
          : "pointer-events-none",
        zIndex,
      )}
    />
  );
}
