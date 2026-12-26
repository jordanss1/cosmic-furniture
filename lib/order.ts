import { parsePrice } from "@/lib/price";
import type { CartItem } from "@/types/cart";
import type { OrderTotals } from "@/types/order";

export const ORDER_NUMBER_STORAGE_KEY = "cosmic-order-number";
export const ORDER_NUMBER_PATTERN = /^CF-\d{6}$/;
export const ORDER_SHIPPING = 60;
export const ORDER_TAX_RATE = 0.2;

export const calculateOrderTotals = (
  items: Pick<CartItem, "price" | "quantity">[],
): OrderTotals => {
  const subtotal = items.reduce(
    (total, item) => total + parsePrice(item.price) * item.quantity,
    0,
  );
  const shipping = ORDER_SHIPPING;
  const tax = subtotal * ORDER_TAX_RATE;

  return {
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax,
  };
};
