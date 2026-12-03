"use client";

import * as motion from "motion/react-client";
import type { ReactNode } from "react";
import { useHeaderMotion } from "./HeaderMotionContext";

const HeaderLogo = ({ children }: { children: ReactNode }) => {
  const { logoScale } = useHeaderMotion();

  return (
    <motion.div
      className="flex items-center"
      style={{
        scale: logoScale,
        transformOrigin: "left center",
      }}
    >
      {children}
    </motion.div>
  );
};

export default HeaderLogo;
