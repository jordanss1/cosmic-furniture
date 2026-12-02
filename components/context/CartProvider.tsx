"use client";

import { createContext, useContext, useState } from "react";
import { useOverlay } from "./OverlayProvider";

type CartContextType = {
  isCartOpen: boolean;
  toggleCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}

export default function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { toggleOverlay } = useOverlay();

  const toggleCart = () => {
    setIsCartOpen((prev) => !prev);
    toggleOverlay();
  };

  return (
    <CartContext.Provider value={{ isCartOpen, toggleCart }}>
      {children}
    </CartContext.Provider>
  );
}
