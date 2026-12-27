"use client";

import { cn } from "@/lib/utils";
import { motion as motionMain, type MotionProps } from "motion/react";
import Link from "next/link";
import type { ComponentProps } from "react";

const MotionLink = motionMain.create(Link);

type AppLinkProps = Omit<
  ComponentProps<typeof Link>,
  "style" | "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"
> &
  MotionProps;

const AppLink = ({
  href,
  className,
  children,
  tabIndex,
  ...props
}: AppLinkProps) => (
  <MotionLink
    className={cn(
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-blue-1",
      className,
    )}
    href={href}
    {...props}
    tabIndex={(tabIndex ?? null) as unknown as number | undefined}
  >
    {children}
  </MotionLink>
);

export default AppLink;
