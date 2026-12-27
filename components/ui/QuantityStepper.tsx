"use client";

import Icon from "@/components/ui/icon";
import { quantityTransition, quantityVariants } from "@/lib/animations/text";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";

type QuantityStepperProps = {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  pending?: boolean;
  size?: "sm" | "md";
  label?: string;
  className?: string;
};

export default function QuantityStepper({
  value,
  onChange,
  min = 1,
  max,
  step = 1,
  disabled = false,
  pending = false,
  label,
  className,
}: QuantityStepperProps) {
  const atMin = value <= min;
  const atMax = max !== undefined && value >= max;
  const busy = disabled || pending;

  const decreaseLabel = label
    ? `Decrease quantity for ${label}`
    : "Decrease quantity";
  const increaseLabel = label
    ? `Increase quantity for ${label}`
    : "Increase quantity";

  return (
    <div
      role="group"
      aria-label={label ? `Quantity for ${label}` : "Quantity"}
      aria-busy={busy || undefined}
      className={cn(
        "flex w-fit items-center gap-2 rounded-md p-1 px-3 text-cosmic-white-1 outline-1 outline-white/20 *:p-1",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - step))}
        disabled={busy || atMin}
        aria-label={decreaseLabel}
        className={
          "cursor-pointer text-cosmic-white-1 transition-colors duration-300 ease-out disabled:cursor-auto disabled:text-white/20"
        }
      >
        <Icon alt="Decrease quantity" name="minus" size={12} />
      </button>

      <AnimatePresence mode="popLayout">
        <motion.span
          variants={quantityVariants}
          transition={quantityTransition}
          initial="initial"
          animate="animate"
          exit="exit"
          aria-live="polite"
          aria-atomic="true"
          className="min-w-[2ch] text-center font-sans text-sm tabular-nums select-none"
        >
          {value}
        </motion.span>
      </AnimatePresence>

      <button
        type="button"
        className={
          "cursor-pointer text-cosmic-white-1 transition-colors duration-150 ease-out disabled:cursor-auto disabled:text-white/20"
        }
        onClick={() =>
          max === undefined
            ? onChange(value + step)
            : onChange(Math.min(max, value + step))
        }
        disabled={busy || atMax}
        aria-label={increaseLabel}
      >
        <Icon alt="Increase quantity" name="plus" size={12} />
      </button>
    </div>
  );
}
