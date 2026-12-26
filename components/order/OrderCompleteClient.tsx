"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import HeaderSpacer from "@/components/layout/header/HeaderSpacer";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/icon";
import Separator from "@/components/ui/Separator";
import { useCart } from "@/components/context/CartProvider";
import CartItem from "@/components/cart/CartItem";
import { ORDER_NUMBER_STORAGE_KEY } from "@/lib/order";
import type { CartItem as CartItemType } from "@/types/cart";
import type { OrderTotals } from "@/types/order";
import {
  cartEmptyButtonTransition,
  cartEmptyButtonVariants,
} from "@/lib/animations/cart";
import CartOrderSummary from "../cart/CartOrderSummary";

type OrderCompleteClientProps = {
  orderNumber: string | null;
  totals: OrderTotals | null;
  queryItems: CartItemType[];
};

const subscribeToSessionStorage = () => () => {};
const getServerAuthorizationSnapshot = () => false;

const OrderCompleteClient = ({
  orderNumber,
  totals,
  queryItems,
}: OrderCompleteClientProps) => {
  const router = useRouter();
  const { items, clearCart } = useCart();
  const initialContextItems = useRef(items);
  const getAuthorizationSnapshot = useCallback(() => {
    if (!orderNumber) return false;

    try {
      return (
        window.sessionStorage.getItem(ORDER_NUMBER_STORAGE_KEY) === orderNumber
      );
    } catch {
      return false;
    }
  }, [orderNumber]);
  const isAuthorized = useSyncExternalStore(
    subscribeToSessionStorage,
    getAuthorizationSnapshot,
    getServerAuthorizationSnapshot,
  );

  useEffect(() => {
    let authorized = false;

    try {
      authorized =
        Boolean(orderNumber) &&
        window.sessionStorage.getItem(ORDER_NUMBER_STORAGE_KEY) === orderNumber;
    } catch {
      authorized = false;
    }

    if (!authorized || !orderNumber || !totals) {
      if (window.history.length > 1) {
        router.back();
      } else {
        router.replace("/");
      }

      return;
    }

    if (initialContextItems.current.length > 0) {
      clearCart();
    }
  }, [orderNumber, router, totals, clearCart]);

  if (!isAuthorized || !orderNumber || !totals) {
    return (
      <main
        aria-busy="true"
        className="flex min-h-svh flex-1 items-center justify-center bg-black font-sans text-cosmic-white-1"
      />
    );
  }

  return (
    <div className="relative flex flex-1 flex-col items-center overflow-hidden bg-black font-sans text-cosmic-white-1">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 15%, rgba(24, 227, 255, 0.18), transparent 48%), radial-gradient(circle at 85% 65%, rgba(154, 58, 224, 0.16), transparent 50%)",
          }}
        />
        <div className="absolute top-20 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cosmic-blue-1/15 blur-[120px]" />
        <div className="bg-cosmic-purple-1/15 absolute top-64 right-0 h-96 w-96 rounded-full blur-[120px]" />
      </div>

      <HeaderSpacer />

      <main
        aria-labelledby="order-complete-heading"
        className="container-site relative z-10 flex w-full flex-1 flex-col gap-12 py-10 sm:py-16"
      >
        <header className="relative z-10 mx-auto flex flex-col items-center gap-8 text-center">
          <span className="eyebrow-lg flex items-center gap-2 text-cosmic-blue-1">
            <Icon name="verified" size={18} />
            Order confirmed
          </span>
          <h1
            id="order-complete-heading"
            className="h1-heavy max-w-3xl leading-22 text-balance lg:max-w-5xl"
          >
            Thank you for choosing Cosmic.
          </h1>
          <p className="sub-heading max-w-2xl text-balance sm:py-6">
            Your order has been received and our team is preparing your pieces
            for delivery. We’re grateful to have a place in your space.
          </p>
        </header>

        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <section
            aria-labelledby="order-items-heading"
            className="flex flex-col gap-6 rounded-xl border border-white/10 bg-cosmic-black-2/80 p-5 shadow-2xl backdrop-blur-xl sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h2 id="order-items-heading" className="h4-medium">
                  Your order
                </h2>
                <p className="body text-cosmic-white-3">
                  Order number{" "}
                  <span className="font-medium text-cosmic-blue-1">
                    {orderNumber}
                  </span>
                </p>
              </div>
              <span className="eyebrow rounded-full border border-cosmic-blue-1/30 bg-cosmic-blue-1/10 px-3 py-1 text-cosmic-blue-1">
                Confirmed
              </span>
            </div>

            <div className="flex gap-4 rounded-lg border border-cosmic-blue-1/20 bg-cosmic-blue-1/8 p-4">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cosmic-blue-1/15 text-cosmic-blue-1"
              >
                <Icon name="star" size={18} />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="body font-semibold">Shipping is underway</h3>
                <p className="body text-cosmic-white-2">
                  Your pieces are being prepared for instantaneous interstellar
                  dispatch. We’ll send tracking details as soon as they leave
                  our orbital warehouse, typically within 1 hour.
                </p>
                <p className="body mt-2 text-cosmic-white-2">
                  Orders placed before 14:00 Galactic Time should be delivered
                  within 3 hours.
                </p>
              </div>
            </div>

            <Separator className="h-px" />

            <ul
              role="list"
              aria-label="Order lines"
              className="flex flex-col divide-y divide-white/10"
            >
              {queryItems.map((item) => (
                <CartItem key={item.id} item={item} readOnly />
              ))}
            </ul>
          </section>

          <aside
            aria-labelledby="order-total-heading"
            className="flex h-fit flex-col gap-6 rounded-xl border border-white/10 bg-cosmic-black-2/80 p-5 shadow-2xl backdrop-blur-xl sm:p-6"
          >
            <CartOrderSummary
              subtotal={totals.subtotal}
              shipping={totals.shipping}
              tax={totals.tax}
              total={totals.total}
            />

            <div className="flex flex-col gap-3">
              <Button
                animatedBorder
                borderWidth={2}
                borderActive
                animateOnHover={false}
                variants={cartEmptyButtonVariants}
                transition={cartEmptyButtonTransition}
                whileHover={"hover"}
                whileTap={"tap"}
                href="/all-furniture"
                variant="primary"
                className="w-full border-none px-6 py-4 uppercase sm:w-auto"
              >
                Continue exploring
              </Button>
              <Button
                href="/"
                variant="outline"
                className="w-full rounded-lg border-none px-5 py-3 text-base uppercase"
              >
                Back to home
              </Button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default OrderCompleteClient;
