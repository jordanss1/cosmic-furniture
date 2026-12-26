"use client";

import AppLink from "@/components/ui/AppLink";
import Icon from "@/components/ui/icon";
import { useTransform } from "motion/react";
import { useSyncExternalStore } from "react";
import * as motion from "motion/react-client";
import { useHeader } from "../../context/HeaderContext";
import { useMenu } from "../../context/MenuProvider";
import {
  navLinkColorTransition,
  navLinkColorVariants,
} from "@/lib/animations/header";
import type { NavLinksReturn } from "@/types/db";
import { capitalize } from "@/lib/utils";
import { formatHref } from "@/components/home/featured/TopCollectionsClient";

type NavLinksClientProps = {
  navLinks: NavLinksReturn;
};

const emptySubscribe = () => () => {};

const NavLinksClient = ({ navLinks }: NavLinksClientProps) => {
  const { textScale, iconScale } = useHeader();
  const { isMenuOpen, openMenu, closeMenu } = useMenu();
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const iconCounterScale = useTransform<number, number>(
    [iconScale, textScale],
    ([icon, text]) => icon / text,
  );

  const textStyle = isHydrated
    ? {
        scale: textScale,
        color: isMenuOpen ? "var(--cosmic-blue-1)" : undefined,
      }
    : undefined;

  const iconStyle = isHydrated
    ? {
        scale: iconCounterScale,
        color: isMenuOpen ? "var(--cosmic-blue-1)" : undefined,
      }
    : undefined;

  const categoryLinks = navLinks.filter(
    ({ name, slug }) =>
      name.toLowerCase() !== "all furniture" && slug !== "all-furniture",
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
            prefetch={true}
            onPointerEnter={openMenu}
            onFocus={openMenu}
            onClick={closeMenu}
            aria-expanded={isMenuOpen}
            aria-controls="menu"
          >
            <motion.span
              className="flex origin-left items-end gap-0.5"
              style={textStyle}
            >
              All furniture
              <Icon
                className="relative bottom-0.5 inline-block"
                name="chevron-down"
                alt=""
                size={12}
                style={iconStyle}
              />
            </motion.span>
          </AppLink>
        </li>
        {categoryLinks.map(({ name, slug }) => (
          <li key={slug}>
            <AppLink
              className="link"
              href={formatHref(slug)}
              prefetch={true}
              onClick={closeMenu}
            >
              <motion.span
                className="inline-block"
                style={isHydrated ? { scale: textScale } : undefined}
              >
                {capitalize(name)}
              </motion.span>
            </AppLink>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default NavLinksClient;
