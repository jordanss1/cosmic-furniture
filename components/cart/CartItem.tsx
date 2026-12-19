"use client";

import Image from "next/image";
import { useOptimistic, useTransition } from "react";
import QuantityStepper from "@/components/ui/QuantityStepper";
import { useCart } from "@/components/context/CartProvider";
import type { CartItem as CartItemType } from "@/types/cart";
import { parsePrice } from "@/lib/price";
import Price from "../ui/Price";
import AppLink from "../ui/AppLink";
import CartItemRemove from "./CartItemRemove";
import { motion } from "motion/react";
import { cartItemTransition, cartItemVariants } from "@/lib/animations/cart";

type CartItemProps = {
  item: CartItemType;
  readOnly?: boolean;
};

const CartItem = ({ item, readOnly = false }: CartItemProps) => {
  const headingId = readOnly ? `order-item-${item.id}` : `cart-item-${item.id}`;
  const headingClasses =
    "body w-full max-w-24 text-sm leading-6 sm:max-w-none sm:text-[16px]";

  if (readOnly) {
    return (
      <motion.li
        aria-labelledby={headingId}
        variants={cartItemVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={cartItemTransition}
        className="overflow-hidden py-5 first:pt-0 last:pb-0"
      >
        <div className="flex items-start gap-4">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-md border border-white/10 bg-black">
            <Image
              fill
              sizes="80px"
              alt=""
              className="object-cover"
              src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${item.image}`}
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-1">
              <h3
                id={headingId}
                className="body font-semibold text-cosmic-white-1"
              >
                {item.name}
              </h3>
              <p className="body text-cosmic-white-3">
                Quantity: {item.quantity}
              </p>
            </div>
            <Price size="lg" price={parsePrice(item.price) * item.quantity} />
          </div>
        </div>
      </motion.li>
    );
  }

  return (
    <motion.article
      aria-labelledby={headingId}
      variants={cartItemVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={cartItemTransition}
      className="overflow-hidden"
    >
      <div className="grid grid-cols-[1fr_auto] gap-2 py-9 sm:gap-6">
        <div className="flex gap-2.5 xs:gap-4">
          <div className="my-auto w-full max-w-48 sm:max-w-32">
            <Image
              width={88}
              height={66}
              alt=""
              className="h-auto w-full rounded-md"
              src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${item.image}`}
            />
          </div>
          <div className="flex w-full flex-col justify-between gap-6">
            {item.href ? (
              <AppLink href={item.href}>
                <h4 id={headingId} className={headingClasses}>
                  {item.name}
                </h4>
              </AppLink>
            ) : (
              <h4 id={headingId} className={headingClasses}>
                {item.name}
              </h4>
            )}
            <CartItemQuantity
              itemId={item.id}
              quantity={item.quantity}
              max={item.max}
              label={item.name}
            />
          </div>
        </div>
        <div className="flex flex-col items-end justify-between">
          <Price price={item.price} />
          <CartItemRemove itemId={item.id} itemName={item.name} />
        </div>
      </div>
    </motion.article>
  );
};

export default CartItem;

type CartItemQuantityProps = {
  itemId: string;
  quantity: number;
  max?: number;
  label: string;
};

function CartItemQuantity({
  itemId,
  quantity,
  max,
  label,
}: CartItemQuantityProps) {
  const { updateQuantity } = useCart();
  const [optimisticQuantity, setOptimisticQuantity] = useOptimistic(quantity);
  const [isPending, startTransition] = useTransition();

  const handleChange = (next: number) => {
    startTransition(async () => {
      setOptimisticQuantity(next);
      // future server action
      await new Promise((resolve) => setTimeout(() => resolve(""), 750));

      updateQuantity(itemId, next);
    });
  };

  return (
    <QuantityStepper
      value={optimisticQuantity}
      onChange={handleChange}
      min={1}
      max={max}
      pending={isPending}
      size="sm"
      label={label}
    />
  );
}
