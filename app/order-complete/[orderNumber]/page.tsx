import type { Metadata } from "next";
import OrderCompleteClient from "@/components/order/OrderCompleteClient";
import type { CartItem } from "@/types/cart";
import type { OrderTotals } from "@/types/order";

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

const toNumber = (value: string | string[] | undefined) => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return null;

  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : null;
};

const parseCartItems = (value: string | string[] | undefined): CartItem[] => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is CartItem =>
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.price === "string" &&
        typeof item.quantity === "number" &&
        typeof item.image === "string" &&
        typeof item.href === "string",
    );
  } catch {
    return [];
  }
};

export default async function OrderCompletePage({
  params,
  searchParams,
}: OrderCompletePageProps) {
  const [{ orderNumber }, query] = await Promise.all([params, searchParams]);

  const subtotal = toNumber(query.subtotal);
  const shipping = toNumber(query.shipping);
  const tax = toNumber(query.tax);
  const total = toNumber(query.total);

  const totals: OrderTotals | null =
    subtotal !== null && shipping !== null && tax !== null && total !== null
      ? { subtotal, shipping, tax, total }
      : null;

  return (
    <OrderCompleteClient
      orderNumber={orderNumber}
      totals={totals}
      queryItems={parseCartItems(query.items)}
    />
  );
}
