"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import DreammaxPromoBg from "./DreammaxPromoBg";
import Image from "next/image";
import { motion } from "motion/react";
import PromoShine from "../hero/PromoShine";

const CTA_ALTERNATE_MS = 1500;

const DreammaxPromo = () => {
  const src = `${process.env.NEXT_PUBLIC_MEDIA_URL}/beds/celestia-dreammax/svg/2.webp`;
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const [activeLayer, setActiveLayer] = useState<0 | 1>(0);

  useEffect(() => {
    if (!isCtaHovered) return;

    const interval = setInterval(() => {
      setActiveLayer((current) => (current === 0 ? 1 : 0));
    }, CTA_ALTERNATE_MS);

    return () => clearInterval(interval);
  }, [isCtaHovered]);

  const handleCtaEnter = () => {
    setActiveLayer(0);
    setIsCtaHovered(true);
  };

  const handleCtaLeave = () => {
    setIsCtaHovered(false);
  };

  return (
    <section
      aria-labelledby="dreammax-heading"
      className="relative flex min-h-[1000px] w-full flex-col py-20 sm:min-h-[1200px] md:min-h-[1400px]"
    >
      <article className="z-50 mr-auto ml-auto flex w-full max-w-2xl flex-col items-center gap-14 text-center md:mt-0 md:mr-0 md:ml-auto md:items-end md:text-right">
        <div className="flex flex-col items-center md:items-end">
          <span className="pre-heading-lg max-w-76 font-expletus">
            Sleep beyond earthbound comfort.
          </span>
          <h2 id="dreammax-heading" className="h1-heavy text-cosmic-blue-1">
            CELESTIA DREAMMAX
          </h2>
        </div>
        <div className="flex flex-col items-center gap-8 md:items-end">
          <p className="sub-heading">
            The CELESTIA DREAMMAX™ turns bedtime into something truly out of
            this world, with cooling fabric, supportive comfort and a soft
            ambient glow working together for a better night’s sleep.
          </p>
          <Button
            className="rounded-lg text-xl sm:text-2xl"
            borderActive
            borderWidth={4}
            variant="secondary-cta"
            animatedBorder
            onHoverStart={handleCtaEnter}
            onHoverEnd={handleCtaLeave}
            onFocus={handleCtaEnter}
            onBlur={handleCtaLeave}
          >
            DISCOVER DREAMMAX
          </Button>
        </div>
      </article>
      <motion.div
        animate={{ scale: isCtaHovered ? 1.04 : 1 }}
        transition={{ ease: "backOut", type: "tween", duration: 0.5 }}
        className="pointer-events-none relative z-40 flex-1"
      >
        <div className="absolute bottom-16 left-0 w-full min-w-[410px] xs:bottom-24 sm:bottom-40 sm:max-w-5xl sm:min-w-0">
          <Image
            width={940}
            height={454}
            className="dreammax-bed-image relative z-10 h-auto w-full"
            src={src}
            alt=""
          />
          <PromoShine image={src} active={isCtaHovered} />
        </div>
      </motion.div>
      <DreammaxPromoBg hovered={isCtaHovered} activeLayer={activeLayer} />
    </section>
  );
};

export default DreammaxPromo;
