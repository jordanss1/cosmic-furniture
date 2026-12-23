"use client";

import LinkGroup from "@/components/ui/LinkGroup";
import { useMenu } from "@/components/context/MenuProvider";
import { AnimatePresence, motion, useMotionValue } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";
import useMeasure from "react-use-measure";
import { cn } from "@/lib/utils";
import { animate } from "motion";
import {
  headerImageLinkTransition,
  headerImageLinkVariants,
  menuBlurVariants,
  menuHeightTransition,
} from "@/lib/animations/header";
import { CategoryLinksReturnType } from "@/types/db";
import { LinkGroupItem } from "@/types/link";

type MenuClientProps = {
  menuLinks: CategoryLinksReturnType;
};

const formatHref = (slug: string) => (slug.startsWith("/") ? slug : `/${slug}`);

const MenuClient = ({ menuLinks }: MenuClientProps) => {
  const { closeMenu, isMenuOpen } = useMenu();
  const viewportWidth = useViewportWidth();
  const isDesktop = viewportWidth >= BREAKPOINTS.lg;
  const isOpen = isMenuOpen && isDesktop;

  const drawerRef = useModalAccessibility<HTMLDivElement>({
    isOpen,
    onClose: closeMenu,
    autoFocus: false,
  });

  const [ref, bounds] = useMeasure();

  const [hoveredLinkImage, setHoveredLinkImage] = useState<string>(
    menuLinks[0]?.products[0]?.image ?? "",
  );

  const onHoveredLink = useCallback((link: LinkGroupItem) => {
    setHoveredLinkImage(link.image ?? "");
  }, []);

  const height = useMotionValue(0);

  useEffect(() => {
    const controls = animate(
      height,
      isOpen ? bounds.height : 0,
      menuHeightTransition(isOpen),
    );

    return () => controls.stop();
  }, [isOpen, bounds.height, height]);

  return (
    <motion.div
      id="menu"
      ref={drawerRef}
      variants={menuBlurVariants}
      animate={isOpen ? "open" : "closed"}
      style={{
        height,
      }}
      className={cn(
        "black-gradient-1 hidden overflow-hidden focus:outline-0 lg:block",
        !isOpen && "pointer-events-none",
      )}
      inert={!isOpen}
      aria-hidden={!isOpen}
    >
      <div ref={ref} className="py-12">
        <nav
          aria-label="Furniture categories"
          className="container-site mx-auto grid w-full grid-cols-4"
        >
          {menuLinks.map(({ category, products }) => {
            const links: LinkGroupItem[] = products.map((prod) => ({
              label: prod.name,
              href: formatHref(prod.slug),
              image: prod.image ?? "",
            }));

            return (
              <LinkGroup
                className="w-full"
                key={category}
                title={category}
                links={links}
                size="lg"
                onLinkClick={closeMenu}
                onLinkHover={onHoveredLink}
              />
            );
          })}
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
                    src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${hoveredLinkImage}`}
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

export default MenuClient;
