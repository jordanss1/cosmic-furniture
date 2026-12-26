import type { Metadata } from "next";
import { z } from "zod";
import OrderCompleteClient from "@/components/order/OrderCompleteClient";
import { calculateOrderTotals, ORDER_NUMBER_PATTERN } from "@/lib/order";
import type { CartItem } from "@/types/cart";

export const instant = false;

export const metadata: Metadata = {
  title: "Order confirmed",
  description:
    "Thank you for your Cosmic Furniture order. Your pieces are being prepared for shipping.",
  robots: {
    index: false,
    follow: false,
  },
};

type OrderCompletePageProps = {
  params: Promise<{ orderNumber: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const MAX_ORDER_ITEMS = 50;
const MAX_ORDER_ITEMS_JSON_LENGTH = 50_000;
const MAX_ORDER_ITEM_PRICE = 1_000_000;

const cartItemSchema = z.object({
  id: z.string().trim().min(1).max(100),
  name: z.string().trim().min(1).max(250),
  price: z
    .string()
    .trim()
    .max(20)
    .refine((value) => {
      if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(value)) return false;

      const parsed = Number(value);

      return Number.isFinite(parsed) && parsed <= MAX_ORDER_ITEM_PRICE;
    }, "Invalid price"),
  quantity: z.number().int().min(1).max(999),
  image: z
    .string()
    .trim()
    .max(500)
    .refine(
      (value) =>
        value === "" ||
        (value.startsWith("/") &&
          !value.includes("..") &&
          !value.includes("://")),
      "Invalid image path",
    ),
  href: z
    .string()
    .trim()
    .max(2048)
    .refine(
      (value) =>
        value === "" || value.startsWith("/") || /^https?:\/\//.test(value),
      "Invalid link",
    ),
  max: z.number().int().min(1).max(999).optional(),
});

const parseCartItems = (value: string | string[] | undefined): CartItem[] => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || raw.length > MAX_ORDER_ITEMS_JSON_LENGTH) return [];

  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }

  if (
    !Array.isArray(parsed) ||
    parsed.length === 0 ||
    parsed.length > MAX_ORDER_ITEMS
  ) {
    return [];
  }

  const items: CartItem[] = [];

  for (const entry of parsed) {
    const result = cartItemSchema.safeParse(entry);

    if (!result.success) return [];

    const { max, ...item } = result.data;
    const normalizedItem: CartItem = {
      ...item,
      price: String(Number(item.price)),
      ...(max !== undefined ? { max } : {}),
    };

    items.push(normalizedItem);
  }

  return items;
};

export default async function OrderCompletePage({
  params,
  searchParams,
}: OrderCompletePageProps) {
  const [{ orderNumber }, query] = await Promise.all([params, searchParams]);

  const safeOrderNumber = ORDER_NUMBER_PATTERN.test(orderNumber)
    ? orderNumber
    : null;
  const queryItems = parseCartItems(query.items);
  const totals =
    safeOrderNumber && queryItems.length > 0
      ? calculateOrderTotals(queryItems)
      : null;

  return (
    <OrderCompleteClient
      orderNumber={safeOrderNumber}
      totals={totals}
      queryItems={totals ? queryItems : []}
    />
  );
}
