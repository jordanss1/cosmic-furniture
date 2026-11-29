import HeroBackground from "./HeroBackground";
import HeroCTA from "./HeroCTA";

const Hero = () => {
  return (
    <section className="relative w-full  md:h-[90vh] h-screen">
      <HeroBackground />
      <HeroCTA />
    </section>
  );
};

export default Hero;
