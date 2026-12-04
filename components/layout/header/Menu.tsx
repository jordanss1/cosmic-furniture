"use client";

import LinkGroup from "@/components/ui/LinkGroup";
import { useMenu } from "@/components/context/MenuProvider";
import { AnimatePresence, motion, useMotionValue } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";
import useMeasure from "react-use-measure";
import { cn } from "@/lib/utils";
import { animate } from "motion";
import {
  headerImageLinkTransition,
  headerImageLinkVariants,
  menuBlurVariants,
  menuHeightTransition,
} from "@/lib/animations/header";

const Menu = () => {
  const { closeMenu, isMenuOpen } = useMenu();

  const drawerRef = useModalAccessibility<HTMLDivElement>({
    isOpen: isMenuOpen,
    onClose: closeMenu,
    autoFocus: false,
  });

  const [ref, bounds] = useMeasure();

  const [hoveredLinkImage, setHoveredLinkImage] = useState<string>(
    menuLinks[0].links[0].image,
  );

  const onHoveredLink = useCallback((link: { image: string }) => {
    setHoveredLinkImage(link?.image);
  }, []);

  const height = useMotionValue(0);

  useEffect(() => {
    const controls = animate(
      height,
      isMenuOpen ? bounds.height : 0,
      menuHeightTransition(isMenuOpen),
    );

    return () => controls.stop();
  }, [isMenuOpen, bounds.height, height]);

  return (
    <motion.div
      id="menu"
      ref={drawerRef}
      variants={menuBlurVariants}
      animate={isMenuOpen ? "open" : "closed"}
      style={{
        height,
      }}
      className={cn(
        "black-gradient-1 hidden overflow-hidden focus:outline-0 lg:block",
        !isMenuOpen && "pointer-events-none",
      )}
      inert={!isMenuOpen}
      aria-hidden={!isMenuOpen}
    >
      <div ref={ref} className="py-12">
        <nav
          aria-label="Furniture categories"
          className="container-site mx-auto grid w-full grid-cols-4"
        >
          {menuLinks.map(({ title, links }) => (
            <LinkGroup
              className="w-full"
              key={title}
              title={title}
              links={links}
              size="lg"
              onLinkClick={closeMenu}
              onLinkHover={onHoveredLink}
            />
          ))}
          <div className="pointer-events-none" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              {hoveredLinkImage && (
                <motion.div
                  key={hoveredLinkImage}
                  variants={headerImageLinkVariants}
                  transition={headerImageLinkTransition}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="origin-top-right"
                >
                  <Image
                    className="h-auto w-80 rounded-lg"
                    width={200}
                    height={250}
                    alt=""
                    src={hoveredLinkImage}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </div>
    </motion.div>
  );
};

export default Menu;

const menuLinks = [
  {
    title: "Sofas",
    links: [
      {
        label: "NovaFloat II Lux",
        href: "/novafloat-ii-lux",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-ii-lux/1-tall.webp`,
      },
      {
        label: "NovaFloat II",
        href: "/novafloat-ii",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-ii/1-tall.webp`,
      },
      {
        label: "NovaFloat II Soft",
        href: "/novafloat-ii-soft",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-ii-soft/1-tall.webp`,
      },
      {
        label: "NovaFloat Lux",
        href: "/novafloat-lux",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-lux/1-tall.webp`,
      },
      {
        label: "NovaFloat Plus",
        href: "/novafloat-plus",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-plus/1-tall.webp`,
      },
      {
        label: "NovaFloat Edge",
        href: "/novafloat-edge",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-edge/1-tall.webp`,
      },
      {
        label: "NovaFloat Air",
        href: "/novafloat-air",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-air/1-tall.webp`,
      },
      {
        label: "NovaSoft Core",
        href: "/novasoft-core",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novasoft-core/1-tall.webp`,
      },
      {
        label: "NovaSoft One",
        href: "/novasoft-one",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novasoft-one/1-tall.webp`,
      },
    ],
  },
  {
    title: "Chairs",
    links: [
      {
        label: "StarThrone Elite",
        href: "/starthrone-elite",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/chairs/starthrone-elite/1-tall.webp`,
      },
      {
        label: "StarThrone",
        href: "/starthrone",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/chairs/starthrone/1-tall.webp`,
      },
      {
        label: "StarSoft",
        href: "/starsoft",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/chairs/starsoft/1-tall.webp`,
      },
    ],
  },
  {
    title: "Beds",
    links: [
      {
        label: "Celestia Dreammax",
        href: "/celestia-dreammax",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/beds/celestia-dreammax/1-tall.webp`,
      },
      {
        label: "Celestia Float",
        href: "/celestia-float",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/beds/celestia-float/1-tall.webp`,
      },
      {
        label: "Celestia Soft",
        href: "/celestia-soft",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/beds/celestia-soft/1-tall.webp`,
      },
    ],
  },
];
