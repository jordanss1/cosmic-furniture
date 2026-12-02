"use client";
import * as motion from "motion/react-client";
import { useCart } from "../context/CartProvider";
import {
  cartDrawerTransition,
  cartDrawerVariants,
} from "@/lib/animations/cart";

const CartDrawerClient = () => {
  const { isCartOpen } = useCart();

  return (
    <motion.div
      variants={cartDrawerVariants}
      transition={cartDrawerTransition}
      animate="animate"
      custom={isCartOpen}
      style={{ x: "100%", scaleY: 0.97 }}
      className="fixed top-1/2 right-0 z-150 h-[99%] w-full max-w-sm origin-right -translate-y-1/2 rounded-2xl"
    >
      <motion.div className="black-gradient-1 h-full w-full rounded-2xl"></motion.div>
    </motion.div>
  );
};

export default CartDrawerClient;
