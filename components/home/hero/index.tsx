import HeaderSpacer from "@/components/layout/header/HeaderSpacer";
import HeroBackground from "./HeroBackground";
import HeroCTA from "./HeroCTA";
import HeroPromoAsync from "./HeroPromoAsync";
import HeroPromoSkeleton from "./HeroPromoSkeleton";
import { Suspense } from "react";

const Hero = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh w-full flex-col md:min-h-[90svh]"
    >
      <HeaderSpacer />

      <HeroBackground />
      <div className="flex flex-1 flex-col py-16">
        <HeroCTA />

        <Suspense fallback={<HeroPromoSkeleton />}>
          <HeroPromoAsync />
        </Suspense>
      </div>
    </section>
  );
};

export default Hero;
