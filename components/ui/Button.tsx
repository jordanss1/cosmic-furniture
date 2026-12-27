"use client";

import Link from "next/link";
import { motion as motionMain, type HTMLMotionProps } from "motion/react";
import * as motion from "motion/react-client";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BorderRing } from "./AnimatedBorder";

const MotionLink = motionMain.create(Link);

const buttonVariants = {
  primary: "btn-primary",
  "primary-cta": "btn-primary-cta",
  secondary: "btn-secondary",
  "secondary-cta": "btn-secondary-cta",
  tertiary: "btn-tertiary",
  outline: "btn-outline",
  transparent: "btn-transparent",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

type ButtonBaseProps = {
  variant?: ButtonVariant;
  children?: ReactNode;
  /** Show the animated gradient border. Defaults to false. */
  animatedBorder?: boolean;
  /** Keep the animated border spinning continuously. */
  borderActive?: boolean;
  /** Animate the border while the button is hovered. Defaults to true. */
  animateOnHover?: boolean;
  /** Border thickness in pixels. */
  borderWidth?: number;
  /** Seconds for one full border revolution. */
  borderDuration?: number;
};

type ButtonAsButtonProps = ButtonBaseProps &
  HTMLMotionProps<"button"> & {
    href?: undefined;
  };

type ButtonAsLinkProps = ButtonBaseProps &
  HTMLMotionProps<"a"> & {
    href: string;
    prefetch?: boolean;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const Button = (props: ButtonProps) => {
  const {
    variant = "primary",
    className,
    children,
    animatedBorder = false,
    borderActive = false,
    animateOnHover = true,
    borderWidth = 1,
    borderDuration = 3,
    ...rest
  } = props;

  const classes = cn(
    "relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-blue-1 [&_svg]:shrink-0",
    buttonVariants[variant],
    className,
  );

  const border = animatedBorder ? (
    <BorderRing
      gradient={variant === "secondary-cta" ? "secondary-cta" : "default"}
      visible
      active={borderActive}
      animateOnHover={animateOnHover}
      borderWidth={borderWidth}
      duration={borderDuration}
    />
  ) : null;

  if ("href" in props && typeof props.href === "string") {
    const { href, prefetch, ...linkProps } = rest as HTMLMotionProps<"a"> & {
      href: string;
      prefetch?: boolean;
    };

    const resolvedTabIndex = (linkProps.tabIndex ?? null) as unknown as
      number | undefined;

    return (
      <MotionLink
        href={href}
        prefetch={prefetch}
        className={classes}
        {...linkProps}
        tabIndex={resolvedTabIndex}
      >
        {children}
        {border}
      </MotionLink>
    );
  }

  const { type = "button", ...buttonProps } = rest as HTMLMotionProps<"button">;
  const resolvedTabIndex = (buttonProps.tabIndex ?? null) as unknown as
    number | undefined;

  return (
    <motion.button
      type={type}
      className={classes}
      {...buttonProps}
      tabIndex={resolvedTabIndex}
    >
      {children}
      {border}
    </motion.button>
  );
};

export default Button;
