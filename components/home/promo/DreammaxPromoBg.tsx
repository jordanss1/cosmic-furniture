"use client";

import { useMemo, useRef } from "react";
import Svg from "@/components/ui/svg";
import Image from "next/image";
import * as motion from "motion/react-client";
import { useAnimationFrame, useInView, useMotionValue } from "motion/react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

const SCALE_DURATION = 14;
const ROTATE_DURATION_A = 24;
const ROTATE_DURATION_B = 18;
const HOVER_ROTATE_DURATION_A = 8;
const HOVER_ROTATE_DURATION_B = 5;

const BASE_BLUR = 120;
const SHARP_FADE_DURATION = 0.7;

const SCALE_A = [0.35, 1.4, 0.35];
const SCALE_B = [1.25, 0.4, 1.25];
const HOVER_SCALE_A = SCALE_A.map((value) => value + 0.5);
const HOVER_SCALE_B = SCALE_B.map((value) => value + 0.5);

type DreammaxPromoBgProps = {
  hovered: boolean;
  activeLayer: 0 | 1;
};

const DreammaxPromoBg = ({ hovered, activeLayer }: DreammaxPromoBgProps) => {
  const src = `${process.env.NEXT_PUBLIC_MEDIA_URL}/sets/photo set4.webp`;
  const rotationA = useMotionValue(0);
  const rotationB = useMotionValue(0);
  const shouldReduceMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "200px" });

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || !isInView) return;

    const speedA =
      360 / (hovered ? HOVER_ROTATE_DURATION_A : ROTATE_DURATION_A);
    const speedB =
      360 / (hovered ? HOVER_ROTATE_DURATION_B : ROTATE_DURATION_B);

    rotationA.set((rotationA.get() + (delta / 1000) * speedA) % 360);
    rotationB.set((rotationB.get() - (delta / 1000) * speedB) % 360);
  });

  const scaleAnimationA = useMemo(
    () => ({
      animate: {
        scale: shouldReduceMotion ? 1 : hovered ? HOVER_SCALE_A : SCALE_A,
      },
      transition: {
        duration: shouldReduceMotion ? 0 : SCALE_DURATION,
        repeat: shouldReduceMotion ? 0 : Infinity,
        ease: "easeInOut" as const,
      },
    }),
    [hovered, shouldReduceMotion],
  );

  const scaleAnimationB = useMemo(
    () => ({
      animate: {
        scale: shouldReduceMotion ? 1 : hovered ? HOVER_SCALE_B : SCALE_B,
      },
      transition: {
        duration: shouldReduceMotion ? 0 : SCALE_DURATION,
        repeat: shouldReduceMotion ? 0 : Infinity,
        ease: "easeInOut" as const,
      },
    }),
    [hovered, shouldReduceMotion],
  );

  const showSharpLayers = hovered && !shouldReduceMotion;
  const isLayerAActive = showSharpLayers && activeLayer === 0;
  const isLayerBActive = showSharpLayers && activeLayer === 1;
  const sharpFadeTransition = {
    duration: SHARP_FADE_DURATION,
    ease: "easeInOut" as const,
  };
  const blurredOpacityTransition = {
    duration: hovered ? SHARP_FADE_DURATION : 0,
    ease: "easeInOut" as const,
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="full-bleed-bg pointer-events-none overflow-hidden [content-visibility:auto]"
    >
      <Image fill src={src} alt="" className="object-cover" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-linear-to-b from-black/0 from-60% via-[#09CAE5]/15 via-80% to-black/10"
      />
      <div className="relative h-[60%] overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{ rotate: rotationA }}
            {...scaleAnimationA}
          >
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ filter: `blur(${BASE_BLUR}px)` }}
              initial={false}
              animate={{ opacity: isLayerAActive ? 0 : 1 }}
              transition={blurredOpacityTransition}
            >
              <Svg
                name="loopergroup"
                startColor="#FF1CF7"
                endColor="#00F0FF"
                className="absolute inset-0 h-full w-full overflow-visible"
                svgProps={{ preserveAspectRatio: "xMidYMid slice" }}
              />
            </motion.div>

            {showSharpLayers && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: isLayerAActive ? 1 : 0 }}
                transition={sharpFadeTransition}
              >
                <Svg
                  name="loopergroup"
                  startColor="#FF1CF7"
                  endColor="#00F0FF"
                  className="absolute inset-0 h-full w-full overflow-visible"
                  svgProps={{ preserveAspectRatio: "xMidYMid slice" }}
                />
              </motion.div>
            )}
          </motion.div>

          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{ rotate: rotationB }}
            {...scaleAnimationB}
          >
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ filter: `blur(${BASE_BLUR}px)` }}
              initial={false}
              animate={{ opacity: isLayerBActive ? 0 : 1 }}
              transition={blurredOpacityTransition}
            >
              <Svg
                name="loopergroup"
                startColor="#FF1CF7"
                endColor="#00F0FF"
                className="absolute inset-0 h-full w-full overflow-visible"
                svgProps={{ preserveAspectRatio: "xMidYMid slice" }}
              />
            </motion.div>

            {showSharpLayers && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: isLayerBActive ? 1 : 0 }}
                transition={sharpFadeTransition}
              >
                <Svg
                  name="loopergroup"
                  startColor="#FF1CF7"
                  endColor="#00F0FF"
                  className="absolute inset-0 h-full w-full overflow-visible"
                  svgProps={{ preserveAspectRatio: "xMidYMid slice" }}
                />
              </motion.div>
            )}
          </motion.div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_200%_50%_at_left,transparent_35%,#000_100%)]"
        />
      </div>
    </div>
  );
};

export default DreammaxPromoBg;
