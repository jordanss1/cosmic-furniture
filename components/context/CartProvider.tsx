"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { removeCartItem } from "@/actions/cart/remove-item";
import { useError } from "./ErrorProvider";
import { useOverlay } from "./OverlayProvider";
import { useMenu } from "./MenuProvider";

export type CartItem = {
  id: string;
  name: string;
  price: string;
  quantity: number;
  image: string;
  href: string;
  max?: number;
};

export type RemoveItemInput = {
  id: string;
  name: string;
};

type CartContextType = {
  isCartOpen: boolean;
  toggleCart: () => void;
  closeCart: () => void;
  items: CartItem[];
  removeItem: (item: RemoveItemInput) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => void;
};

const initialCartItems: CartItem[] = [
  {
    id: "2",
    name: "StarThrone Elite",
    price: "9800",
    quantity: 1,
    image: "/chairs/starthrone-elite/1.webp",
    href: "",
  },
  {
    id: "3",
    name: "StarThrone Elite",
    price: "9800",
    quantity: 1,
    image: "/chairs/starthrone-elite/1.webp",
    href: "",
  },
];

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [items, setItems] = useState<CartItem[]>(initialCartItems);
  const { closeMenu } = useMenu();

  const { showError } = useError();

  const toggleCart = useCallback(() => {
    setIsCartOpen((prev) => !prev);
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  useEffect(() => {
    if (isCartOpen) closeMenu();
  }, [isCartOpen, closeMenu]);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  }, []);

  const removeItem = useCallback(
    async ({ id, name }: RemoveItemInput) => {
      try {
        const result = await removeCartItem({ itemId: id });

        if (!result.ok) {
          showError({
            title: `Couldn't remove ${name}`,
            details: result.error,
          });
          return;
        }

        setItems((prev) => prev.filter((item) => item.id !== id));
      } catch {
        showError({
          title: `Couldn't remove ${name}`,
          details: "Please try again.",
        });
      }
    },
    [showError],
  );

  return (
    <CartContext.Provider
      value={{
        isCartOpen,
        toggleCart,
        items,
        removeItem,
        updateQuantity,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
