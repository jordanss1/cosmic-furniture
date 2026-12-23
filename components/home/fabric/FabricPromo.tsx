"use client";

import { useRef, useState } from "react";
import CarouselPillControls from "@/components/ui/CarouselPillControls";
import ContentCarousel from "@/components/ui/ContentCarousel";
import ScrollReveal, { ScrollRevealItem } from "@/components/ui/ScrollReveal";
import {
  carouselSlideTransition,
  carouselSlideVariants,
} from "@/lib/animations/carousel";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";
import FabricBackground from "./FabricBackground";
import FabricSlide from "./FabricSlide";
import type { FabricItem } from "@/types/fabric";

const FabricPromo = ({ items }: { items: FabricItem[] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const viewportWidth = useViewportWidth();
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const shouldReduceMotion = usePrefersReducedMotion();
  const isSmallScreen = viewportWidth <= BREAKPOINTS.sm;

  const handleSelect = (index: number) => {
    setActiveIndex(index);

    if (!isSmallScreen) return;

    headingRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      aria-labelledby="fabric-heading"
      className="relative flex w-full flex-col sm:min-h-screen"
    >
      <FabricBackground items={items} activeIndex={activeIndex} />

      <ScrollReveal className="relative z-20 flex flex-1 flex-col gap-20 py-20 sm:gap-36 sm:py-36 lg:gap-76">
        <ScrollRevealItem className="w-full">
          <h2
            ref={headingRef}
            id="fabric-heading"
            className="h1-heavy max-w-5xl text-center lg:text-left"
          >
            Fabric that breathes with you.
          </h2>
        </ScrollRevealItem>

        <ScrollRevealItem delay={0.12} className="flex w-full flex-1 flex-col">
          <ContentCarousel
            items={items}
            activeIndex={activeIndex}
            onIndexChange={setActiveIndex}
            getKey={(item) => item.id}
            getSlideLabel={(item, index) =>
              `${item.title}, ${index + 1} of ${items.length}`
            }
            variants={carouselSlideVariants}
            transition={carouselSlideTransition}
            label="Fabric technologies"
            className="gap-20 sm:gap-6 lg:gap-70"
            renderItem={(item) => (
              <FabricSlide
                {...item}
                isStarphase={item.id === "starphase-cooling"}
              />
            )}
            renderControls={({ items, activeIndex }) => (
              <CarouselPillControls
                items={items.map((item) => ({
                  id: item.id,
                  label: item.title,
                }))}
                activeIndex={activeIndex}
                onSelect={handleSelect}
                label="Select fabric technology"
                className="gap-1.5"
              />
            )}
          />
        </ScrollRevealItem>
      </ScrollReveal>
    </section>
  );
};

export default FabricPromo;
