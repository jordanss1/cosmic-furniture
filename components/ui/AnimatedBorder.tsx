"use client";

import { cn } from "@/lib/utils";
import { useAnimationFrame, useMotionValue, useTransform } from "motion/react";
import type { MotionStyle } from "motion/react";
import * as motion from "motion/react-client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { borderRingVariants } from "@/lib/animations/borders";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import type { BorderRingGradient } from "@/types/border";

const ringClassName =
  "pointer-events-none absolute inset-0 z-10 rounded-[inherit]";

const ringGradientClassNames: Record<BorderRingGradient, string> = {
  default: "bg-cosmic-gradient-conic",
  "secondary-cta": "bg-cosmic-gradient-conic-secondary-cta",
};

const maskStyles = {
  WebkitMask:
    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  maskComposite: "exclude",
} as const;

type BorderRingProps = {
  className?: string;
  /** Gradient palette for the ring. */
  gradient?: BorderRingGradient;
  /** Force the border on or off. */
  visible?: boolean;
  /** Animate the gradient continuously. */
  active?: boolean;
  /** Keep the border visible and animate it while its parent is hovered. */
  animateOnHover?: boolean;
  /** Scale and bounce the ring while hovered. Padding still animates. Defaults to true. */
  scaleOnHover?: boolean;
  /** Border thickness in pixels. */
  borderWidth?: number;
  /** Seconds for one full revolution. */
  duration?: number;
};

export const BorderRing = ({
  className,
  gradient = "default",
  visible,
  active = false,
  animateOnHover = false,
  scaleOnHover = true,
  borderWidth = 1,
  duration = 3,
}: BorderRingProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const angle = useMotionValue(0);
  const borderAngle = useTransform(angle, (value) => `${value}deg`);
  const shouldReduceMotion = usePrefersReducedMotion();

  const isVisible = visible ?? (active || animateOnHover);
  const isAnimating =
    !shouldReduceMotion && isVisible && (active || (animateOnHover && hovered));

  useEffect(() => {
    if (!animateOnHover || !isVisible) return;

    const parent = ref.current?.parentElement;
    if (!parent) return;

    const previousTransition = parent.style.transition;

    if (scaleOnHover) {
      parent.style.transition = "scale 250ms ease-out";
    }

    const onEnter = () => {
      setHovered(true);
    };

    const onLeave = () => {
      setHovered(false);
    };

    parent.addEventListener("pointerenter", onEnter);
    parent.addEventListener("pointerleave", onLeave);

    return () => {
      parent.removeEventListener("pointerenter", onEnter);
      parent.removeEventListener("pointerleave", onLeave);
      parent.style.transition = previousTransition;
    };
  }, [animateOnHover, isVisible, scaleOnHover]);

  useAnimationFrame((_, delta) => {
    if (!isAnimating) return;

    angle.set((angle.get() + (delta / 1000) * (360 / duration)) % 360);
  });

  return (
    <motion.span
      ref={ref}
      aria-hidden
      className={cn(ringClassName, ringGradientClassNames[gradient], className)}
      variants={borderRingVariants}
      custom={borderWidth}
      animate={
        hovered && !shouldReduceMotion
          ? scaleOnHover
            ? "hover"
            : "hover-padding"
          : "idle"
      }
      style={
        {
          "--border-angle": borderAngle,
          opacity: isVisible ? 1 : 0,
          transition: "opacity 200ms ease",
          ...maskStyles,
        } as MotionStyle
      }
    />
  );
};

export type AnimatedBorderProps = {
  children?: ReactNode;
  className?: string;
  /** Force the border on or off. */
  visible?: boolean;
  /** Show and animate the border while the success state is active. */
  animateOnSuccess?: boolean;
  /** Keep the border visible and animate it while hovered. */
  animateOnHover?: boolean;
  /** Scale and bounce the ring while hovered. Padding still animates. Defaults to true. */
  scaleOnHover?: boolean;
  /** Border thickness in pixels. */
  borderWidth?: number;
  /** Seconds for one full revolution. */
  duration?: number;
  /** Uniform scale applied to the wrapper while hovered. */
  hoverScale?: number;
};

const AnimatedBorder = ({
  children,
  className,
  visible,
  animateOnSuccess = false,
  animateOnHover = false,
  scaleOnHover = true,
  borderWidth = 1,
  duration = 3,
}: AnimatedBorderProps) => {
  const isVisible = visible ?? (animateOnSuccess || animateOnHover);

  return (
    <div className={cn("relative", className)}>
      {children}
      <BorderRing
        visible={isVisible}
        active={animateOnSuccess}
        animateOnHover={animateOnHover}
        scaleOnHover={scaleOnHover}
        borderWidth={borderWidth}
        duration={duration}
      />
    </div>
  );
};

export default AnimatedBorder;
