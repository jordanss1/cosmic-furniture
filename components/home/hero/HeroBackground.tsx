import Svg from "@/components/ui/svg";
import * as motion from "motion/react-client";
import Image from "next/image";

const HeroBackground = () => {
  return (
    <>
      <div aria-hidden="true" className="full-bleed-bg bg-black">
        <div
          className="absolute top-0 left-0 h-[120%] w-full"
          style={{ transform: "translateY(-20.6667%)" }}
        >
          <Image
            loading="eager"
            fetchPriority="high"
            fill
            sizes="100vw"
            className="object-cover object-right"
            src={`${process.env.MEDIA_URL}/sets/sky-photo.webp`}
            alt=""
          />
        </div>

        <motion.div
          className="relative z-20 mb-10 h-full w-full"
          style={{
            background:
              "linear-gradient(to bottom,rgba(10, 204, 230, 0.15) 0%,rgba(0, 0, 0, 0.5) 52%,rgba(0, 0, 0, 0.29) 62%,rgb(9, 202, 229,.15) 69%,rgba(0,0,0,.0))",
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-screen -translate-x-1/2"
      >
        <Svg
          svgProps={{
            style: {
              transformPerspective: 700,
              rotateX: 40,
              scale: 1.1,
              transformOrigin: "center",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.72) 18%, rgba(0,0,0,0.86) 45%, #000 70%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.72) 18%, rgba(0,0,0,0.86) 45%, #000 70%)",
            },
          }}
          name="ellipse"
          className="absolute bottom-36 left-1/2 z-10 h-203 w-[180vw] max-w-none -translate-x-1/2 transform [--ellipse-stroke-width:55] perspective-distant sm:h-208 sm:w-[200vw] md:bottom-20 md:h-187 md:w-[135vw] lg:bottom-8 lg:h-184 lg:w-[120vw] lg:[--ellipse-stroke-width:90] xl:h-180 xl:[--ellipse-stroke-width:110] 2xl:h-192"
        />
      </div>
    </>
  );
};

export default HeroBackground;
