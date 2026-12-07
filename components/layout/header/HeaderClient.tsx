"use client";

import useBoundedScroll from "@/hooks/useBoundedScroll";
import { cn } from "@/lib/utils";
import {
  animate,
  useMotionTemplate,
  useMotionValue,
  useTransform,
  type HTMLMotionProps,
  type MotionValue,
} from "motion/react";
import * as motion from "motion/react-client";
import { useEffect, type ReactNode } from "react";
import HeaderProvider from "../../context/HeaderContext";
import { useMenu } from "@/components/context/MenuProvider";
import {
  headerSeparatorVariants,
  menuProgressTransition,
} from "@/lib/animations/header";
import Separator from "@/components/ui/Separator";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";

type HeaderClientProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  menu?: ReactNode;
};

const useBlendTo = (
  value: MotionValue<number>,
  target: number,
  progress: MotionValue<number>,
) =>
  useTransform<number, number>(
    [value, progress],
    ([latest, blend]) => latest + (target - latest) * blend,
  );

const HeaderClient = ({
  children,
  menu,
  className,
  ...props
}: HeaderClientProps) => {
  const scrollYBoundedProgress = useBoundedScroll(300);
  const { isMenuOpen } = useMenu();
  const viewportWidth = useViewportWidth();
  const isDesktop = viewportWidth >= BREAKPOINTS.lg;
  const isOpen = isMenuOpen && isDesktop;

  const menuProgress = useMotionValue(0);

  useEffect(() => {
    const controls = animate(
      menuProgress,
      isOpen ? 1 : 0,
      menuProgressTransition,
    );

    return () => controls.stop();
  }, [isOpen, menuProgress]);

  const scrollHeight = useTransform(
    scrollYBoundedProgress,
    [0, 0, 1],
    [128, 128, 70],
  );
  const scrollOpacity = useTransform(
    scrollYBoundedProgress,
    [0, 0, 1],
    [0, 0, 30],
  );
  const scrollShadowOpacity = useTransform(
    scrollYBoundedProgress,
    [0, 0, 1],
    [0, 0, 30],
  );
  const scrollTextScale = useTransform(
    scrollYBoundedProgress,
    [0, 0, 1],
    [1, 1, 0.875],
  );
  const scrollIconScale = useTransform(
    scrollYBoundedProgress,
    [0, 0, 1],
    [1, 1, 10 / 12],
  );
  const scrollLogoScale = useTransform(
    scrollYBoundedProgress,
    [0, 0, 1],
    [1, 1, 0.9],
  );
  const scrollBtnPadding = useTransform(
    scrollYBoundedProgress,
    [0, 0, 1],
    [8, 8, 6],
  );
  const scrollBtnLogoSize = useTransform(
    scrollYBoundedProgress,
    [0, 0, 1],
    [22, 22, 18],
  );

  const scrollBlur = useTransform(
    scrollYBoundedProgress,
    [0, 0, 1],
    [0, 0, 12],
  );

  const height = useBlendTo(scrollHeight, 128, menuProgress);
  const opacity = useBlendTo(scrollOpacity, 100, menuProgress);
  const shadowOpacity = useBlendTo(scrollShadowOpacity, 0, menuProgress);
  const textScale = useBlendTo(scrollTextScale, 1, menuProgress);
  const iconScale = useBlendTo(scrollIconScale, 1, menuProgress);
  const logoScale = useBlendTo(scrollLogoScale, 1, menuProgress);
  const btnPadding = useBlendTo(scrollBtnPadding, 8, menuProgress);
  const btnLogoSize = useBlendTo(scrollBtnLogoSize, 22, menuProgress);

  const backdropFilter = useMotionTemplate`blur(${scrollBlur}px)`;

  return (
    <HeaderProvider
      value={{
        scrollProgress: scrollYBoundedProgress,
        height,
        opacity,
        shadowOpacity,
        logoScale,
        textScale,
        iconScale,
        btnPadding,
        btnLogoSize,
      }}
    >
      <motion.div
        className="w-full"
        style={{
          background: useMotionTemplate`linear-gradient(to bottom,rgb(from var(--cosmic-black-2) r g b / ${opacity}%),rgb(from var(--cosmic-black-3) r g b / ${opacity}%))`,
          boxShadow: useMotionTemplate`0 3px 20px rgba(0, 0, 0, ${shadowOpacity}%)`,
        }}
      >
        <motion.div
          style={{
            height,
            backdropFilter,
            WebkitBackdropFilter: backdropFilter,
          }}
          className={cn(
            "container-site mx-auto flex w-full items-center justify-between bg-transparent",
            className,
          )}

          {...props}
        >
          {children}
        </motion.div>
      </motion.div>
      {isOpen && (
        <Separator
          variants={headerSeparatorVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ opacity }}
          className="hidden h-px lg:block"
        />
      )}
      {menu}
    </HeaderProvider>
  );
};

export default HeaderClient;
