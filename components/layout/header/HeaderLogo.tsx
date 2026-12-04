"use client";

import * as motion from "motion/react-client";
import type { ReactNode } from "react";
import { useHeader } from "../../context/HeaderContext";

const HeaderLogo = ({ children }: { children: ReactNode }) => {
  const { logoScale } = useHeader();

  return (
    <motion.div
      className="flex origin-center items-center lg:origin-left"
      style={{
        scale: logoScale,
      }}
    >
      {children}
    </motion.div>
  );
};

export default HeaderLogo;
