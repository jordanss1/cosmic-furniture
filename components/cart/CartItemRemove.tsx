"use client";

import { useTransition } from "react";
import { useCart } from "@/components/context/CartProvider";
import Icon from "@/components/ui/icon";
import CircleIcon from "@/components/ui/icon/CircleIcon";
import { cn } from "@/lib/utils";
import Spinner from "../ui/Spinner";

type CartItemRemoveProps = {
  itemId: string;
  itemName: string;
  className?: string;
};

const CartItemRemove = ({
  itemId,
  itemName,
  className,
}: CartItemRemoveProps) => {
  const { removeItem } = useCart();
  const [isPending, startTransition] = useTransition();

  const handleRemove = () => {
    removeItem(itemId);
  };

  return (
    <CircleIcon
      type="button"
      aria-label={`Remove ${itemName} from cart`}
      aria-busy={isPending || undefined}
      disabled={isPending}
      onClick={handleRemove}
      className={cn(
        "relative w-fit rounded-md p-2 text-cosmic-white-1/80",
        isPending && "opacity-60",
        className,
      )}
    >
      {isPending ? (
        <>
          <Icon
            alt="Remove item"
            name="trash"
            size={14}
            className="icon invisible"
          />
          <Spinner size={14} />
        </>
      ) : (
        <Icon alt="Remove item" name="trash" size={14} className="icon" />
      )}
    </CircleIcon>
  );
};

export default CartItemRemove;
