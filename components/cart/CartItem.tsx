"use client";

import Image from "next/image";
import { useOptimistic, useTransition } from "react";
import QuantityStepper from "@/components/ui/QuantityStepper";
import type { CartItem as CartItemType } from "@/components/context/CartProvider";
import Price from "../ui/Price";
import AppLink from "../ui/AppLink";
import CartItemRemove from "./CartItemRemove";
import { motion } from "motion/react";

type CartItemProps = {
  item: CartItemType;
};

const CartItem = ({ item }: CartItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="py-14"
    >
      <div className="grid grid-cols-[1fr_auto] gap-6">
        <div className="flex gap-4">
          <AppLink href={item.href} className="w-full max-w-32">
            <Image
              width={88}
              height={66}
              alt=""
              className="h-auto w-full rounded-md"
              src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${item.image}`}
            />
          </AppLink>
          <div className="flex w-full flex-col justify-between">
            <AppLink href={item.href}>
              <h4 className="body link w-full text-[16px] leading-6">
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
  const [optimisticQuantity, setOptimisticQuantity] = useOptimistic(quantity);
  const [isPending, startTransition] = useTransition();

  const handleChange = (next: number) => {
    startTransition(async () => {
      setOptimisticQuantity(next);
      // future server action
      await new Promise((resolve) => setTimeout(() => resolve(""), 750));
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
