"use client";
import * as motion from "motion/react-client";
import { useCart } from "../context/CartProvider";
import {
  cartDrawerTransition,
  cartDrawerVariants,
} from "@/lib/animations/cart";
import Icon from "../ui/icon";
import CircleIcon from "../ui/icon/CircleIcon";
import Separator from "../ui/Separator";
import CartItem from "./CartItem";
import { AnimatePresence } from "motion/react";

const CartDrawerClient = () => {
  const { isCartOpen, toggleCart, items } = useCart();

  return (
    <motion.div
      variants={cartDrawerVariants}
      transition={cartDrawerTransition}
      animate="animate"
      custom={isCartOpen}
      style={{ x: "100%", scaleY: 0.97 }}
      className="fixed top-1/2 right-0 z-150 h-[99%] w-full max-w-sm origin-right -translate-y-1/2 sm:max-w-md"
    >
      <motion.div className="black-gradient-1 relative h-full w-full rounded-md p-4">
        <div className="flex items-center justify-between">
          <h3 className="h5">Your cart</h3>
          <CircleIcon onClick={toggleCart} className="rounded-md p-2">
            <Icon name="x" size={12} className="icon" />
          </CircleIcon>
        </div>
        <Separator breakMaxWidth className="mt-4 h-px" />

        <AnimatePresence initial={false}>
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default CartDrawerClient;
