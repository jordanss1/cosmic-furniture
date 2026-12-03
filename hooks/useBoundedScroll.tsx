"use client";
import {
  useScroll,
  motion,
  useMotionValue,
  useTransform,
  useMotionTemplate,
  MotionValue,
} from "motion/react";
import { useEffect } from "react";

type ClampType = (number: number, min: number, max: number) => number;

const clamp: ClampType = (number, min, max) =>
  Math.min(Math.max(number, min), max);

const useBoundedScroll = (bounds: number): MotionValue<number> => {
  const { scrollY } = useScroll();
  const scrollYBounded = useMotionValue(0);
  const scrollYBoundedProgress = useTransform(
    scrollYBounded,
    [0, bounds],
    [0, 1],
  );

  useEffect(() => {
    return scrollY.on("change", (current) => {
      const prev = scrollY.getPrevious();

      if (!prev) return;

      const diff = current - prev;
      const newScrollYBounded = scrollYBounded.get() + diff;

      scrollYBounded.set(clamp(newScrollYBounded, 0, bounds));
    });
  }, [scrollY]);

  return scrollYBoundedProgress;
};

export default useBoundedScroll;
