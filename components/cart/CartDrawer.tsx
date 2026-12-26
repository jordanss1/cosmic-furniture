"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useCart } from "../context/CartProvider";

const CartDrawerClient = dynamic(() => import("./CartDrawerClient"));

const CartDrawer = () => {
  const { isCartOpen } = useCart();
  const [hasOpened, setHasOpened] = useState(false);

  if (isCartOpen && !hasOpened) {
    setHasOpened(true);
  }

  if (!hasOpened) return null;

  return <CartDrawerClient />;
};

export default CartDrawer;
