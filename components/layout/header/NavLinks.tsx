"use client";

import AppLink from "@/components/ui/AppLink";
import Icon from "@/components/ui/icon";
import { useTransform } from "motion/react";
import * as motion from "motion/react-client";
import { useHeader } from "../../context/HeaderContext";
import { useMenu } from "../../context/MenuProvider";
import {
  navLinkColorTransition,
  navLinkColorVariants,
} from "@/lib/animations/header";

const NavLinks = () => {
  const { textScale, iconScale } = useHeader();
  const { isMenuOpen, openMenu, closeMenu } = useMenu();

  const iconCounterScale = useTransform<number, number>(
    [iconScale, textScale],
    ([icon, text]) => icon / text,
  );

  return (
    <motion.nav className="hidden lg:block" aria-label="Primary navigation">
      <ul className="flex gap-12 font-sans *:cursor-pointer">
        <li className="group flex items-end-safe gap-0.5">
          <AppLink
            variants={navLinkColorVariants}
            initial={false}
            animate={isMenuOpen ? "open" : "closed"}
            transition={navLinkColorTransition}
            className="link flex items-end group-focus-visible:text-cosmic-blue-1"
            href="/all-furniture"
            onPointerEnter={openMenu}
            onFocus={openMenu}
            onClick={closeMenu}
            aria-expanded={isMenuOpen}
            aria-controls="menu"
          >
            <motion.span
              className="flex origin-left items-end gap-0.5"
              style={{
                scale: textScale,
                color: isMenuOpen ? "var(--cosmic-blue-1)" : "",
              }}
            >
              All furniture
              <Icon
                className="relative bottom-0.5 inline-block"
                name="chevron-down"
                alt=""
                size={12}
                style={{
                  scale: iconCounterScale,
                  color: isMenuOpen ? "var(--cosmic-blue-1)" : "",
                }}
              />
            </motion.span>
          </AppLink>
        </li>
        <li>
          <AppLink className="link" href="/chairs" onClick={closeMenu}>
            <motion.span className="inline-block" style={{ scale: textScale }}>
              Chairs
            </motion.span>
          </AppLink>
        </li>
        <li>
          <AppLink className="link" href="/sofas" onClick={closeMenu}>
            <motion.span className="inline-block" style={{ scale: textScale }}>
              Sofas
            </motion.span>
          </AppLink>
        </li>
        <li>
          <AppLink className="link" href="/beds" onClick={closeMenu}>
            <motion.span className="inline-block" style={{ scale: textScale }}>
              Beds
            </motion.span>
          </AppLink>
        </li>
      </ul>
    </motion.nav>
  );
};

export default NavLinks;
