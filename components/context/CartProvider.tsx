"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useMenu } from "./MenuProvider";
import type { CartContextType, CartItem } from "@/types/cart";

const CartContext = createContext<CartContextType | undefined>(undefined);

const ADD_TO_CART_DELAY = 250;

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const { closeMenu } = useMenu();

  const toggleCart = useCallback(() => {
    setIsCartOpen((prev) => !prev);
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem("cart");

      if (storedCart) {
        setItems(JSON.parse(storedCart));
      }
    } catch {
      localStorage.removeItem("cart");
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem("cart", JSON.stringify(items));
  }, [items, isLoaded]);

  useEffect(() => {
    if (isCartOpen) closeMenu();
  }, [isCartOpen, closeMenu]);

  const addToCart = useCallback(
    async (cartItem: Omit<CartItem, "quantity">, quantity: number) => {
      await new Promise<void>((resolve) =>
        setTimeout(resolve, ADD_TO_CART_DELAY),
      );

      setItems((prev) => {
        const existingCartItem = prev.find((item) => item.id === cartItem.id);

        if (existingCartItem) {
          return prev.map((item) =>
            item.id === cartItem.id
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }

        return [...prev, { ...cartItem, quantity }];
      });

      setIsCartOpen(true);
    },
    [],
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <CartContext.Provider
      value={{
        isCartOpen,
        toggleCart,
        items,
        removeItem,
        updateQuantity,
        closeCart,
        clearCart,
        addToCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
