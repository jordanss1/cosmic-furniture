"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";
import { useInView } from "motion/react";
import type { HTMLMotionProps, UseInViewOptions } from "motion/react";
import * as motion from "motion/react-client";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type ScrollRevealContextValue = {
  isVisible: boolean;
  delay: number;
};

const ScrollRevealContext = createContext<ScrollRevealContextValue>({
  isVisible: true,
  delay: 0,
});

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  amount?: number;
  once?: boolean;
  margin?: UseInViewOptions["margin"];
  /** Delay in seconds applied to every item in this container. */
  delay?: number;
};

export const ScrollReveal = ({
  children,
  className,
  amount = 0.15,
  once = true,
  margin = "0px 0px -10% 0px",
  delay = 0.3,
}: ScrollRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useInView(ref, { once, amount, margin });

  return (
    <ScrollRevealContext.Provider value={{ isVisible, delay }}>
      <div ref={ref} className={className}>
        {children}
      </div>
    </ScrollRevealContext.Provider>
  );
};

type ScrollRevealItemProps = Omit<
  HTMLMotionProps<"div">,
  "children" | "initial" | "animate" | "transition"
> & {
  children?: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  blur?: number;
};

export const ScrollRevealItem = ({
  children,
  className,
  delay = 0,
  duration = 0.75,
  y = 24,
  blur = 12,
  ...props
}: ScrollRevealItemProps) => {
  const { isVisible, delay: containerDelay } = useContext(ScrollRevealContext);
  const shouldReduceMotion = usePrefersReducedMotion();

  const hidden = {
    opacity: 0,
    y,
    filter: `blur(${blur}px)`,
  };

  const visible = {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  };

  return (
    <motion.div
      {...props}
      className={cn(className)}
      initial={shouldReduceMotion ? false : hidden}
      animate={shouldReduceMotion || isVisible ? visible : hidden}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : {
              duration,
              delay: containerDelay + delay,
              ease: [0.22, 1, 0.36, 1],
            }
      }
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
