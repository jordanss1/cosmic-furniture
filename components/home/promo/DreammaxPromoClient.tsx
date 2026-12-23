"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import ScrollReveal, { ScrollRevealItem } from "@/components/ui/ScrollReveal";
import DreammaxPromoBg from "./DreammaxPromoBg";
import Image from "next/image";
import { motion } from "motion/react";
import PromoShine from "../hero/PromoShine";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import {
  cartEmptyButtonTransition,
  cartEmptyButtonVariants,
} from "@/lib/animations/cart";
import { formatHref } from "../featured/TopCollectionsClient";

const CTA_ALTERNATE_MS = 1500;

const DreammaxPromoClient = ({ slug }: { slug: string }) => {
  const src = `${process.env.NEXT_PUBLIC_MEDIA_URL}/beds/celestia-dreammax/svg/2.webp`;
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const [activeLayer, setActiveLayer] = useState<0 | 1>(0);
  const shouldReduceMotion = usePrefersReducedMotion();
  const hoverActive = isCtaHovered && !shouldReduceMotion;

  useEffect(() => {
    if (!hoverActive) return;

    const interval = setInterval(() => {
      setActiveLayer((current) => (current === 0 ? 1 : 0));
    }, CTA_ALTERNATE_MS);

    return () => clearInterval(interval);
  }, [hoverActive]);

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
      className="relative flex min-h-250 w-full flex-col py-20 sm:min-h-300 sm:py-36 md:min-h-350"
    >
      <ScrollReveal className="flex w-full flex-1 flex-col">
        <article
          aria-labelledby="dreammax-heading"
          className="z-50 mr-auto ml-auto flex w-full max-w-2xl flex-col items-center gap-14 text-center md:mt-0 md:mr-0 md:ml-auto md:items-end md:text-right"
        >
          <ScrollRevealItem className="flex flex-col items-center md:items-end">
            <p className="pre-heading-lg max-w-76 font-expletus">
              Sleep beyond earthbound comfort.
            </p>
            <h2 id="dreammax-heading" className="h1-heavy text-cosmic-blue-1">
              CELESTIA DREAMMAX
            </h2>
          </ScrollRevealItem>
          <ScrollRevealItem
            delay={0.1}
            className="flex flex-col items-center gap-8 md:items-end"
          >
            <p className="sub-heading">
              The CELESTIA DREAMMAX™ turns bedtime into something truly out of
              this world, with cooling fabric, supportive comfort and a soft
              ambient glow working together for a better night’s sleep.
            </p>
            <Button
              className="rounded-lg px-8 text-xl sm:text-2xl"
              borderActive={!shouldReduceMotion}
              borderWidth={4}
              variant="secondary-cta"
              animatedBorder
              variants={
                shouldReduceMotion ? undefined : cartEmptyButtonVariants
              }
              transition={
                shouldReduceMotion ? undefined : cartEmptyButtonTransition
              }
              href={formatHref(slug)}
              whileHover={shouldReduceMotion ? undefined : "hover"}
              whileTap={shouldReduceMotion ? undefined : "tap"}
              onHoverStart={handleCtaEnter}
              onHoverEnd={handleCtaLeave}
              onFocus={handleCtaEnter}
              onBlur={handleCtaLeave}
              borderDuration={1.5}
            >
              DISCOVER DREAMMAX
            </Button>
          </ScrollRevealItem>
        </article>
        <motion.div
          animate={{ scale: hoverActive ? 1.04 : 1 }}
          transition={{ ease: "backOut", type: "tween", duration: 0.5 }}
          className="pointer-events-none relative z-40 flex-1"
        >
          <ScrollRevealItem
            aria-hidden="true"
            delay={0.18}
            className="absolute bottom-16 left-0 w-full min-w-102 xs:bottom-24 sm:bottom-40 sm:max-w-5xl sm:min-w-0"
          >
            <Image
              width={940}
              height={454}
              className="dreammax-bed-image relative z-10 h-auto w-full"
              src={src}
              alt=""
            />
            <PromoShine image={src} active={hoverActive} />
          </ScrollRevealItem>
        </motion.div>
      </ScrollReveal>
      <DreammaxPromoBg hovered={hoverActive} activeLayer={activeLayer} />
    </section>
  );
};

export default DreammaxPromoClient;
