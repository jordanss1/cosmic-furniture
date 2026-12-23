"use client";

import Button from "@/components/ui/Button";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import {
  cartEmptyButtonTransition,
  cartEmptyButtonVariants,
} from "@/lib/animations/cart";

const HeroCTA = () => {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <div className="relative flex flex-col items-center gap-12 text-center sm:gap-10">
      <h1
        id="hero-heading"
        className="h1-heavy max-w-md text-cosmic-blue-1 uppercase sm:max-w-5xl"
      >
        <span className="hidden whitespace-nowrap md:block">
          A new dimension
        </span>
        <span className="hidden whitespace-nowrap md:block">of comfort</span>
        <span className="md:hidden">A new dimension of comfort</span>
      </h1>
      <div className="flex flex-col items-center gap-8 sm:gap-10">
        <p className="sub-heading max-w-3xl text-cosmic-white-1 lg:max-w-4xl">
          The newest STARTHRONE™ additions have landed — three new ways to take
          your seat among the stars.
        </p>
        <Button
          href="/chairs?models=starthrone"
          variant="primary-cta"
          borderWidth={5}
          className="z-50 w-fit px-8 sm:px-12 sm:py-5"
          animatedBorder
          borderActive={!shouldReduceMotion}
          variants={shouldReduceMotion ? undefined : cartEmptyButtonVariants}
          transition={
            shouldReduceMotion ? undefined : cartEmptyButtonTransition
          }
          whileHover={shouldReduceMotion ? undefined : "hover"}
          whileTap={shouldReduceMotion ? undefined : "tap"}
          borderDuration={1.5}
        >
          Choose your throne
        </Button>
      </div>
    </div>
  );
};

export default HeroCTA;
