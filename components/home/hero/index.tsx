import HeaderSpacer from "@/components/layout/header/HeaderSpacer";
import HeroBackground from "./HeroBackground";
import HeroCTA from "./HeroCTA";
import HeroPromo from "./HeroPromo";

const Hero = () => {
  return (
    <section className="relative flex h-screen w-full flex-col md:h-[90vh]">
      <HeaderSpacer />
      <HeroBackground />
      <div className="flex flex-1 flex-col py-24 lg:py-16">
        <HeroCTA />
        <HeroPromo />
      </div>
    </section>
  );
};

export default Hero;
