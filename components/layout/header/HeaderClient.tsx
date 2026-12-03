"use client";

import useBoundedScroll from "@/hooks/useBoundedScroll";
import { cn } from "@/lib/utils";
import {
  useMotionTemplate,
  useTransform,
  type HTMLMotionProps,
} from "motion/react";
import * as motion from "motion/react-client";
import { type ReactNode } from "react";
import { HeaderMotionProvider } from "./HeaderMotionContext";

type HeaderClientProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
};

const HeaderClient = ({ children, className, ...props }: HeaderClientProps) => {
  const scrollYBoundedProgress = useBoundedScroll(300);

  const {
    height,
    opacity,
    shadowOpacity,
    fontSize,
    logoScale,
    iconSize,
    btnPadding,
    btnLogoSize,
  } = useTransform(scrollYBoundedProgress, [0, 0, 1], {
    height: [128, 128, 70],
    opacity: [0, 0, 100],
    shadowOpacity: [0, 0, 30],
    fontSize: [16, 16, 14],
    iconSize: [12, 12, 10],
    logoScale: [1, 1, 0.8],
    btnPadding: [8, 8, 6],
    btnLogoSize: [22, 22, 18],
  });

  return (
    <motion.div
      className={cn(
        "container-site flex items-center justify-between bg-transparent backdrop-blur-md",
        className,
      )}
      style={{
        height,
        background: useMotionTemplate`rgba(#505050, #FFFFFF, #616161, ${opacity}%)`,
        boxShadow: useMotionTemplate`0 3px 20px rgba(0, 0, 0, ${shadowOpacity}%)`,
      }}
      {...props}
    >
      <HeaderMotionProvider
        value={{
          scrollProgress: scrollYBoundedProgress,
          height,
          opacity,
          shadowOpacity,
          logoScale,
          fontSize,
          iconSize,
          btnPadding,
          btnLogoSize,
        }}
      >
        {children}
      </HeaderMotionProvider>
    </motion.div>
  );
};

export default HeaderClient;
