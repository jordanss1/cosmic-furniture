import HeaderSpacer from "@/components/layout/header/HeaderSpacer";
import HeroBackground from "./HeroBackground";
import HeroCTA from "./HeroCTA";
import HeroPromo from "./HeroPromo";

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
        <HeroPromo />
      </div>
    </section>
  );
};

export default Hero;
