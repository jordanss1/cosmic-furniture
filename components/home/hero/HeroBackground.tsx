import Svg from "@/components/ui/svg";
import * as motion from "motion/react-client";
import Image from "next/image";

const HeroBackground = () => {
  return (
    <div className="full-bleed-bg bg-black">
      <div
        className="absolute left-0 top-0 w-full h-[120%]"
        style={{ transform: "translateY(-20.6667%)" }}
      >
        <Image
          priority
          fill
          sizes="100vw"
          className="object-cover object-right"
          src={`${process.env.MEDIA_URL}/sets/sky-photo.webp`}
          alt="Serene space"
        />
      </div>

      <motion.div
        className="h-full w-full relative z-20 mb-10"
        style={{
          background:
            "linear-gradient(to bottom,rgba(10, 204, 230, 0.15) 0%,rgba(0, 0, 0, 0.5) 52%,rgba(0, 0, 0, 0.29) 62%,rgb(9, 202, 229,.15) 69%,rgba(0,0,0,.0));",
        }}
      />

      <Svg
        name="ellipse"
        className="absolute z-10 lg:-bottom-5 bottom-4  left-1/2
      lg:w-[120vw] sm:w-[200vw] w-[180vw] md:w-[135vw] max-w-none
      lg:h-[50vh] lg:max-h-190 lg:min-h-0 md:h-[47vh] sm:h-[52vh] h-[48vh]
      -translate-x-1/2 [--ellipse-stroke-width:55]
      lg:[--ellipse-stroke-width:90] xl:[--ellipse-stroke-width:110]"
      />
    </div>
  );
};

export default HeroBackground;
