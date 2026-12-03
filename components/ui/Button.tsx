"use client";

import { cn } from "@/lib/utils";
import type { HTMLMotionProps } from "motion/react";
import * as motion from "motion/react-client";
import type { ReactNode } from "react";
import { BorderRing } from "./AnimatedBorder";

const buttonVariants = {
  primary: "btn-primary",
  "primary-cta": "btn-primary-cta",
  secondary: "btn-secondary",
  "secondary-cta": "btn-secondary-cta",
  tertiary: "btn-tertiary",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

export type ButtonProps = HTMLMotionProps<"button"> & {
  variant?: ButtonVariant;
  children?: ReactNode;
  /** Show the animated gradient border. Defaults to true. */
  animatedBorder?: boolean;
  /** Border thickness in pixels. */
  borderWidth?: number;
  /** Seconds for one full border revolution. */
  borderDuration?: number;
};

const Button = ({
  variant = "primary",
  className,
  type = "button",
  children,
  animatedBorder = false,
  borderWidth = 1,
  borderDuration = 3,
  ...props
}: ButtonProps) => {
  return (
    <motion.button
      type={type}
      className={cn(
        "relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap [&_svg]:shrink-0",
        buttonVariants[variant],
        className,
      )}
      {...props}
    >
      {children}
      {animatedBorder && (
        <BorderRing
          animateOnHover
          borderWidth={borderWidth}
          duration={borderDuration}
        />
      )}
    </motion.button>
  );
};

export default Button;
