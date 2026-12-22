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
import type { NavLinksReturnType } from "@/types/db";

type NavLinksProps = {
  navLinks: NavLinksReturnType;
};

const formatNavLabel = (name: string) =>
  name.charAt(0).toUpperCase() + name.slice(1);

const formatNavHref = (slug: string) =>
  slug.startsWith("/") ? slug : `/${slug}`;

const NavLinks = ({ navLinks }: NavLinksProps) => {
  const { textScale, iconScale } = useHeader();
  const { isMenuOpen, openMenu, closeMenu } = useMenu();

  const iconCounterScale = useTransform<number, number>(
    [iconScale, textScale],
    ([icon, text]) => icon / text,
  );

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
        {categoryLinks.map(({ name, slug }) => (
          <li key={slug}>
            <AppLink
              className="link"
              href={formatNavHref(slug)}
              onClick={closeMenu}
            >
              <motion.span
                className="inline-block"
                style={{ scale: textScale }}
              >
                {formatNavLabel(name)}
              </motion.span>
            </AppLink>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default NavLinks;
