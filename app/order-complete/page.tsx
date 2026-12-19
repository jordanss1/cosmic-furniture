import type { Metadata } from "next";
import OrderCompleteClient from "@/components/order/OrderCompleteClient";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OrderCompleteBasePage() {
  return (
    <OrderCompleteClient orderNumber={null} totals={null} queryItems={[]} />
  );
}
