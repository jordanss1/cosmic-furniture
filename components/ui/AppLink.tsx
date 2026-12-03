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

const AppLink = ({ href, className, children, ...props }: AppLinkProps) => (
  <MotionLink className={cn("link", className)} href={href} {...props}>
    {children}
  </MotionLink>
);

export default AppLink;
