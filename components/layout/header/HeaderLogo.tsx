"use client";

import * as motion from "motion/react-client";
import type { ReactNode } from "react";
import { useHeader } from "../../context/HeaderContext";
import { useMenu } from "@/components/context/MenuProvider";

const HeaderLogo = ({ children }: { children: ReactNode }) => {
  const { logoScale } = useHeader();
  const { isMenuOpen, closeMenu } = useMenu();

  const handleClick = () => {
    if (isMenuOpen) closeMenu();
  };

  return (
    <motion.div
      className="flex origin-center items-center lg:origin-left"
      style={{
        scale: logoScale,
      }}
      onClick={handleClick}
    >
      {children}
    </motion.div>
  );
};

export default HeaderLogo;
