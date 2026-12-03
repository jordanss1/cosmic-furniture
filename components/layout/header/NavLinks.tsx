"use client";

import AppLink from "@/components/ui/AppLink";
import Icon from "@/components/ui/icon";
import * as motion from "motion/react-client";
import { useHeaderMotion } from "./HeaderMotionContext";

const NavLinks = () => {
  const { fontSize, iconSize } = useHeaderMotion();

  return (
    <motion.nav className="hidden md:block" aria-label="Primary navigation">
      <ul className="flex gap-12 font-sans *:cursor-pointer">
        <li className="group flex items-end-safe gap-0.5">
          <AppLink
            style={{ fontSize }}
            className="flex items-end gap-0.5 group-hover:*:text-cosmic-blue-1 group-focus-visible:text-cosmic-blue-1"
            href="/all-furniture"
          >
            All furniture
            <Icon
              className="link relative bottom-0.5"
              name="chevron-down"
              alt=""
              style={{ width: iconSize, height: iconSize }}
            />
          </AppLink>
        </li>
        <li>
          <AppLink style={{ fontSize }} href="/chairs">
            Chairs
          </AppLink>
        </li>
        <li>
          <AppLink style={{ fontSize }} href="/sofas">
            Sofas
          </AppLink>
        </li>
        <li>
          <AppLink style={{ fontSize }} href="/beds">
            Beds
          </AppLink>
        </li>
      </ul>
    </motion.nav>
  );
};

export default NavLinks;
