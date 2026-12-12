"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import ContentCarousel from "@/components/ui/ContentCarousel";
import {
  fabricSlideTransition,
  fabricSlideVariants,
} from "@/lib/animations/fabric";
import FabricBackground from "./FabricBackground";
import FabricSlide from "./FabricSlide";
import type { FabricItem } from "./types";

const controlButtonClassName =
  "flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-blue-1";

const FabricPromo = ({ items }: { items: FabricItem[] }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      aria-labelledby="fabric-heading"
      className="relative flex w-full flex-col sm:min-h-[90vh]"
    >
      <FabricBackground items={items} activeIndex={activeIndex} />

      <div className="relative z-20 flex flex-1 flex-col gap-20 py-16 sm:gap-6 sm:py-20 lg:gap-0">
        <h2
          id="fabric-heading"
          className="h1-heavy max-w-5xl text-center lg:text-left"
        >
          Fabric that breathes with you.
        </h2>

        <ContentCarousel
          items={items}
          activeIndex={activeIndex}
          onIndexChange={setActiveIndex}
          getKey={(item) => item.id}
          getSlideLabel={(item, index) =>
            `${item.title}, ${index + 1} of ${items.length}`
          }
          variants={fabricSlideVariants}
          transition={fabricSlideTransition}
          label="Fabric technologies"
          className="gap-20 sm:gap-6 lg:gap-0"
          renderItem={(item) => (
            <FabricSlide
              {...item}
              isStarphase={item.id === "starphase-cooling"}
            />
          )}
          renderControls={({ items, activeIndex, goTo }) => (
            <div
              role="group"
              aria-label="Select fabric technology"
              className="mx-auto flex gap-2"
            >
              {items.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={index === activeIndex}
                  aria-label={`Show ${item.title}`}
                  onClick={() => goTo(index)}
                  className={controlButtonClassName}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-6 rounded-full transition-all",
                      index === activeIndex
                        ? "w-15 bg-cosmic-blue-2"
                        : "w-7 bg-cosmic-white-1",
                    )}
                  />
                </button>
              ))}
            </div>
          )}
        />
      </div>
    </section>
  );
};

export default FabricPromo;
