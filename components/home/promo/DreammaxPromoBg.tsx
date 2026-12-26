"use client";

import { useMemo, useRef } from "react";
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
const ACTIVE_BLUR = 0;

const SCALE_A = [0.35, 1.4, 0.35];
const SCALE_B = [1.25, 0.4, 1.25];
const HOVER_SCALE_A = SCALE_A.map((value) => value + 0.5);
const HOVER_SCALE_B = SCALE_B.map((value) => value + 0.5);

// Pre-rasterized from LoopergroupSvg so the animated blur filter operates on
// cached bitmap textures instead of re-rasterizing large inline SVG path trees.
const LOOPER_IMAGE = "/images/dreammax-loops.webp";
const LOOPER_VIEWBOX = 1850;

const LooperImage = () => (
  <svg
    viewBox={`0 0 ${LOOPER_VIEWBOX} ${LOOPER_VIEWBOX}`}
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
  >
    <image
      href={LOOPER_IMAGE}
      width={LOOPER_VIEWBOX}
      height={LOOPER_VIEWBOX}
      preserveAspectRatio="none"
    />
  </svg>
);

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

  const blurA =
    !shouldReduceMotion && hovered && activeLayer === 0
      ? ACTIVE_BLUR
      : BASE_BLUR;
  const blurB =
    !shouldReduceMotion && hovered && activeLayer === 1
      ? ACTIVE_BLUR
      : BASE_BLUR;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="full-bleed-bg pointer-events-none overflow-hidden [content-visibility:auto]"
    >
      <Image fill sizes="100vw" src={src} alt="" className="object-cover" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-linear-to-b from-black/0 from-60% via-[#09CAE5]/15 via-80% to-black/10"
      />
      <div className="relative h-[60%] overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute inset-0 transition-[filter] duration-700 ease-in-out"
            style={{
              filter: `blur(${blurA}px)`,
              willChange: "filter, transform",
            }}
            {...scaleAnimationA}
          >
            <motion.div
              className="absolute inset-0"
              style={{ rotate: rotationA, willChange: "transform" }}
            >
              <LooperImage />
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute inset-0 transition-[filter] duration-700 ease-in-out"
            style={{
              filter: `blur(${blurB}px)`,
              willChange: "filter, transform",
            }}
            {...scaleAnimationB}
          >
            <motion.div
              className="absolute inset-0"
              style={{ rotate: rotationB, willChange: "transform" }}
            >
              <LooperImage />
            </motion.div>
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
