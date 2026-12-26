"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useMenu } from "@/components/context/MenuProvider";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";
import type { CategoryLinksReturnType } from "@/types/db";

const MobileMenuClient = dynamic(() => import("./MobileMenuClient"));

type MobileMenuLoaderProps = {
  menuLinks: CategoryLinksReturnType;
};

const MobileMenuLoader = ({ menuLinks }: MobileMenuLoaderProps) => {
  const { isMenuOpen } = useMenu();
  const viewportWidth = useViewportWidth();
  const isOpen = isMenuOpen && viewportWidth < BREAKPOINTS.lg;
  const [hasOpened, setHasOpened] = useState(false);

  if (isOpen && !hasOpened) {
    setHasOpened(true);
  }

  if (!hasOpened) return null;

  return <MobileMenuClient menuLinks={menuLinks} />;
};

export default MobileMenuLoader;
