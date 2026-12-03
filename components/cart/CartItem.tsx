"use client";

import Image from "next/image";
import { useOptimistic, useTransition } from "react";
import QuantityStepper from "@/components/ui/QuantityStepper";
import {
  useCart,
  type CartItem as CartItemType,
} from "@/components/context/CartProvider";
import Price from "../ui/Price";
import AppLink from "../ui/AppLink";
import CartItemRemove from "./CartItemRemove";
import { motion } from "motion/react";
import { cartItemTransition, cartItemVariants } from "@/lib/animations/cart";

type CartItemProps = {
  item: CartItemType;
};

const CartItem = ({ item }: CartItemProps) => {
  return (
    <motion.div
      variants={cartItemVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={cartItemTransition}
      className="overflow-hidden"
    >
      <div className="grid grid-cols-[1fr_auto] gap-2 py-9 sm:gap-6">
        <div className="flex gap-2.5 xs:gap-4">
          <AppLink
            href={item.href}
            className="my-auto w-full max-w-48 sm:max-w-32"
          >
            <Image
              width={88}
              height={66}
              alt=""
              className="h-auto w-full rounded-md"
              src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${item.image}`}
            />
          </AppLink>
          <div className="flex w-full flex-col justify-between gap-6">
            <AppLink href={item.href}>
              <h4 className="body w-full max-w-24 text-sm leading-6 sm:max-w-none sm:text-[16px]">
                {item.name}
              </h4>
            </AppLink>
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
    </motion.div>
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
