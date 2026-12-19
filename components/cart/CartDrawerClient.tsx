"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as motion from "motion/react-client";
import { useCart } from "../context/CartProvider";
import { parsePrice } from "@/lib/price";
import {
  cartCheckoutButtonVariants,
  cartDrawerTransition,
  cartDrawerVariants,
  cartEmptyButtonTransition,
  cartEmptyButtonVariants,
  cartEmptyTextTransition,
  cartEmptyTextVariants,
  cartEmptyTransition,
  cartEmptyVariants,
  cartSummaryTransition,
  cartSummaryVariants,
} from "@/lib/animations/cart";
import Icon from "../ui/icon";
import CircleIcon from "../ui/icon/CircleIcon";
import Separator from "../ui/Separator";
import CartItem from "./CartItem";
import CartOrderSummary from "./CartOrderSummary";
import { AnimatePresence } from "motion/react";
import Button from "../ui/Button";
import { Fragment } from "react/jsx-runtime";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";

const CHECKOUT_DELAY = 1000;
const ORDER_NUMBER_STORAGE_KEY = "cosmic-order-number";

const CartDrawerClient = () => {
  const router = useRouter();
  const { isCartOpen, toggleCart, closeCart, items } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const checkoutTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drawerRef = useModalAccessibility<HTMLDivElement>({
    isOpen: isCartOpen,
    onClose: toggleCart,
  });

  const subtotal = items.reduce(
    (total, item) => total + parsePrice(item.price) * item.quantity,
    0,
  );
  const shipping = 60;
  const tax = subtotal * 0.2;
  const total = subtotal + shipping + tax;

  useEffect(() => {
    return () => {
      if (checkoutTimer.current) {
        clearTimeout(checkoutTimer.current);
      }
    };
  }, []);

  const handleCheckout = () => {
    if (isCheckingOut || items.length === 0) return;

    setIsCheckingOut(true);
    checkoutTimer.current = setTimeout(() => {
      const orderNumber = `CF-${Math.floor(100000 + Math.random() * 900000)}`;

      try {
        window.sessionStorage.setItem(ORDER_NUMBER_STORAGE_KEY, orderNumber);
      } catch {}

      const params = new URLSearchParams({
        subtotal: String(subtotal),
        shipping: String(shipping),
        tax: String(tax),
        total: String(total),
        items: JSON.stringify(items),
      });

      closeCart();
      router.push(`/order-complete/${orderNumber}?${params.toString()}`);
    }, CHECKOUT_DELAY);
  };

  return (
    <motion.div
      variants={cartDrawerVariants}
      transition={cartDrawerTransition}
      animate="animate"
      custom={isCartOpen}
      style={{ x: "100%", scaleY: 0.97 }}
      inert={!isCartOpen}
      aria-hidden={!isCartOpen}
      className="fixed top-1/2 right-0 z-200 h-full w-full max-w-none origin-right -translate-y-1/2 [--cart-x-open:0%] sm:h-[99%] sm:max-w-md sm:[--cart-x-open:-2%]"
    >
      <motion.div
        ref={drawerRef}
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        aria-describedby="cart-drawer-description"
        tabIndex={-1}
        className="black-gradient-1 relative flex h-full w-full flex-col justify-between outline-none sm:rounded-md"
      >
        <p id="cart-drawer-description" className="sr-only" aria-live="polite">
          {items.length === 0
            ? "Your cart is empty."
            : `${items.length} item${items.length === 1 ? "" : "s"} in your cart.`}
        </p>
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="relative z-10 px-4 pt-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 id="cart-drawer-title" className="h5">
                Your cart
              </h3>
              <CircleIcon
                onClick={toggleCart}
                aria-label="Close cart"
                className="rounded-md p-2"
              >
                <Icon name="x" size={12} className="icon" />
              </CircleIcon>
            </div>
          </div>
          <Separator className="h-px" />
          <div className="min-h-0 overflow-y-auto">
            <AnimatePresence initial={false}>
              {items.map((item, i) => (
                <Fragment key={item.id}>
                  <div className="px-4">
                    <CartItem item={item} />
                  </div>
                  {i < items.length - 1 && <Separator className="h-px" />}
                </Fragment>
              ))}
            </AnimatePresence>
          </div>
          <AnimatePresence>
            {!items.length && <CartEmptyClientState />}
          </AnimatePresence>
        </div>
        <AnimatePresence>
          {items.length && (
            <motion.div
              variants={cartSummaryVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={cartSummaryTransition}
              className="shrink-0"
            >
              <Separator className="h-px" />
              <div className="px-4 pb-4">
                <CartOrderSummary
                  className="mb-1 py-4"
                  subtotal={subtotal}
                  shipping={shipping}
                  tax={tax}
                  total={total}
                />
                <Button
                  type="button"
                  className="w-full cursor-pointer rounded-lg capitalize disabled:cursor-wait disabled:opacity-70"
                  variant="primary"
                  animatedBorder={true}
                  borderWidth={3}
                  borderDuration={1.5}
                  variants={cartCheckoutButtonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  aria-busy={isCheckingOut}
                >
                  {isCheckingOut
                    ? "Preparing your order..."
                    : "Instant galactic checkout"}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

const CartEmptyClientState = () => {
  const { toggleCart } = useCart();

  return (
    <motion.div
      key={2}
      variants={cartEmptyVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={cartEmptyTransition}
      role="group"
      aria-labelledby="cart-empty-title"
      aria-describedby="cart-empty-description"
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4"
    >
      <div className="pointer-events-auto flex flex-col items-center gap-3">
        <motion.h4
          id="cart-empty-title"
          variants={cartEmptyTextVariants}
          transition={cartEmptyTextTransition}
          className="h3 text-center font-semibold text-cosmic-blue-2"
        >
          Your home starts here.
        </motion.h4>
        <motion.span
          id="cart-empty-description"
          variants={cartEmptyTextVariants}
          transition={cartEmptyTextTransition}
          className="h4 mb-5 max-w-xs text-center text-lg text-cosmic-white-3"
        >
          Find the piece that transforms your space.
        </motion.span>
        <Button
          href="/all-furniture"
          className="w-full cursor-pointer rounded-lg"
          variant="primary-cta"
          variants={cartEmptyButtonVariants}
          transition={cartEmptyButtonTransition}
          animatedBorder={true}
          borderWidth={3.5}
          borderDuration={1.5}
          whileHover="hover"
          whileTap="tap"
          onClick={toggleCart}
        >
          Explore the collection
        </Button>
      </div>
    </motion.div>
  );
};

export default CartDrawerClient;
