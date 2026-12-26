"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useMenu } from "@/components/context/MenuProvider";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";
import type { CategoryLinksReturnType } from "@/types/db";

const MenuClient = dynamic(() => import("./MenuClient"));

type MenuLoaderProps = {
  menuLinks: CategoryLinksReturnType;
};

const MenuLoader = ({ menuLinks }: MenuLoaderProps) => {
  const { isMenuOpen } = useMenu();
  const viewportWidth = useViewportWidth();
  const isOpen = isMenuOpen && viewportWidth >= BREAKPOINTS.lg;
  const [hasOpened, setHasOpened] = useState(false);

  if (isOpen && !hasOpened) {
    setHasOpened(true);
  }

  if (!hasOpened) return null;

  return <MenuClient menuLinks={menuLinks} />;
};

export default MenuLoader;
