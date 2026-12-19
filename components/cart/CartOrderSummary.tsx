"use client";

import { useId } from "react";
import Separator from "@/components/ui/Separator";
import { cn } from "@/lib/utils";
import Price from "../ui/Price";

type CartOrderSummaryProps = {
  className?: string;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
};

const CartOrderSummary = ({
  className,
  subtotal,
  shipping,
  tax,
  total,
}: CartOrderSummaryProps) => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn("flex flex-col gap-3", className)}
    >
      <h4 id={headingId} className="h5 pb-2">
        Order Summary
      </h4>

      <dl className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <dt className="body text-sm text-cosmic-white-3">Subtotal</dt>
          <dd className="body text-cosmic-white-1">
            {<Price size="lg" price={subtotal} />}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="body text-sm text-cosmic-white-3">Shipping</dt>
          <dd className="body text-cosmic-white-1">
            {<Price size="lg" price={shipping} />}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="body text-sm text-cosmic-white-3">Tax</dt>
          <dd className="body text-cosmic-white-1">
            {<Price size="lg" price={tax} />}
          </dd>
        </div>

        <Separator className="my-1 h-px" />

        <div className="flex items-center justify-between gap-4 py-1">
          <dt className="body text-sm font-medium text-cosmic-white-1">
            Total
          </dt>
          <dd
            className="body font-medium text-cosmic-white-1"
            aria-live="polite"
            aria-atomic="true"
          >
            {<Price size="lg" price={total} />}
          </dd>
        </div>
      </dl>
    </section>
  );
};

export default CartOrderSummary;
