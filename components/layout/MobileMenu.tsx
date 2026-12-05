"use client";

import * as motion from "motion/react-client";
import { AnimatePresence } from "motion/react";
import { useEffect, useRef, useState, type Ref } from "react";
import useMeasure from "react-use-measure";
import { useMenu } from "@/components/context/MenuProvider";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";
import {
  mobileMenuChevronLeftVariants,
  mobileMenuChevronRightVariants,
  mobileMenuIconTransition,
  mobileMenuListTransition,
  mobileMenuListVariants,
  mobileMenuTextVariants,
  mobileMenuTransition,
  mobileMenuVariants,
} from "@/lib/animations/header";
import { cn } from "@/lib/utils";
import { menuLinks } from "@/lib/menu-links";
import Separator from "@/components/ui/Separator";
import CircleIcon from "@/components/ui/icon/CircleIcon";
import Icon from "@/components/ui/icon";
import CompanyLogo from "../ui/CompanyLogo";
import AppLink from "../ui/AppLink";
import PromoCard from "../ui/PromoCard";

type AllFurnitureButtonProps = {
  expanded: boolean;
  showBack: boolean;
  onToggle: () => void;
};

type MenuListProps = {
  onLinkClick: () => void;
  onAnimationComplete: () => void;
};

type MobileSubmenuProps = {
  expanded: boolean;
  onLinkClick: () => void;
  onExpandedComplete: () => void;
  onCollapsedComplete: () => void;
};

export default function MobileMenu() {
  const [showAllFurniture, setShowAllFurniture] = useState(false);
  const [displayBack, setDisplayBack] = useState(false);
  const showAllFurnitureRef = useRef(showAllFurniture);
  const { isMenuOpen, closeMenu } = useMenu();
  const viewportWidth = useViewportWidth();
  const isDesktop = viewportWidth >= BREAKPOINTS.lg;
  const isOpen = isMenuOpen && !isDesktop;

  useEffect(() => {
    showAllFurnitureRef.current = showAllFurniture;
  }, [showAllFurniture]);

  const drawerRef = useModalAccessibility<HTMLDivElement>({
    isOpen,
    onClose: closeMenu,
  });

  return (
    <motion.div
      ref={drawerRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-menu-title"
      tabIndex={-1}
      variants={mobileMenuVariants}
      initial="closed"
      animate={isOpen ? "open" : "closed"}
      transition={mobileMenuTransition}
      inert={!isOpen}
      aria-hidden={!isOpen}
      className={cn(
        "black-gradient-1 fixed inset-y-0 left-0 z-200 flex h-full w-full max-w-md flex-col outline-none sm:max-w-lg lg:hidden",
        !isOpen && "pointer-events-none",
      )}
    >
      <h2 id="mobile-menu-title" className="sr-only">
        Menu
      </h2>

      <div className="grid grid-cols-3 items-center justify-between px-4 py-3">
        <div />
        <CompanyLogo className="w-24 justify-self-center" />

        <CircleIcon
          onClick={closeMenu}
          aria-label="Close furniture menu"
          className="w-fit justify-self-end rounded-md p-2"
        >
          <Icon name="x" size={12} className="icon" />
        </CircleIcon>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <Separator className="mb-8 h-px" />

        <motion.nav aria-label="Primary navigation">
          <ul className="h4 flex flex-col gap-6 px-4 font-sans">
            <li>
              <AllFurnitureButton
                expanded={showAllFurniture}
                showBack={displayBack}
                onToggle={() => setShowAllFurniture((prev) => !prev)}
              />
            </li>

            <MobileSubmenu
              expanded={showAllFurniture}
              onLinkClick={closeMenu}
              onExpandedComplete={() => {
                if (showAllFurnitureRef.current) {
                  setDisplayBack(true);
                }
              }}
              onCollapsedComplete={() => {
                if (!showAllFurnitureRef.current) {
                  setDisplayBack(false);
                }
              }}
            />
          </ul>
        </motion.nav>

        <Separator className="mt-8 h-px" />

        <div className="mt-4 flex flex-col gap-4 px-4 pb-6">
          {promoList.map((promo) => (
            <PromoCard key={promo.heading} {...promo} onClick={closeMenu} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

const categoryLinks = [
  { href: "/chairs", label: "Chairs" },
  { href: "/sofas", label: "Sofas" },
  { href: "/beds", label: "Beds" },
];

const expandedLinks = menuLinks.flatMap((group) => group.links);

function AllFurnitureButton({
  expanded,
  showBack,
  onToggle,
}: AllFurnitureButtonProps) {
  return (
    <motion.button
      type="button"
      aria-expanded={expanded}
      aria-controls="mobile-furniture-submenu"
      className={cn(
        "link relative flex w-full cursor-pointer items-center gap-0.5",
        showBack ? "justify-start" : "justify-between",
      )}
      onClick={onToggle}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {showBack && <LeftChevron key="back" />}
      </AnimatePresence>

      <motion.span
        layout="position"
        transition={mobileMenuIconTransition}
        className="inline-block"
      >
        <motion.span
          variants={mobileMenuTextVariants}
          initial={false}
          animate={showBack ? "back" : "forward"}
          transition={mobileMenuIconTransition}
          className="inline-block origin-left"
        >
          All furniture
        </motion.span>
      </motion.span>

      <AnimatePresence mode="popLayout" initial={false}>
        {!showBack && <RightChevron key="forward" />}
      </AnimatePresence>
    </motion.button>
  );
}

function FirstMenu({ onLinkClick, onAnimationComplete }: MenuListProps) {
  return (
    <motion.ul
      variants={mobileMenuListVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={mobileMenuListTransition}
      onAnimationComplete={onAnimationComplete}
      className="flex flex-col gap-6"
    >
      {categoryLinks.map(({ href, label }) => (
        <li key={href}>
          <AppLink
            className="link block w-full"
            href={href}
            onClick={onLinkClick}
          >
            {label}
          </AppLink>
        </li>
      ))}
    </motion.ul>
  );
}

function ExpandedMenu({ onLinkClick, onAnimationComplete }: MenuListProps) {
  return (
    <motion.ul
      variants={mobileMenuListVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={mobileMenuListTransition}
      onAnimationComplete={onAnimationComplete}
      className="flex flex-col gap-4"
    >
      {expandedLinks.map(({ href, label }) => (
        <li key={href}>
          <AppLink
            className="link h5 block w-full"
            href={href}
            onClick={onLinkClick}
          >
            {label}
          </AppLink>
        </li>
      ))}
    </motion.ul>
  );
}

function MobileSubmenu({
  expanded,
  onLinkClick,
  onExpandedComplete,
  onCollapsedComplete,
}: MobileSubmenuProps) {
  const [ref, bounds] = useMeasure();

  return (
    <li id="mobile-furniture-submenu">
      <motion.div
        animate={{ height: bounds.height }}
        transition={mobileMenuListTransition}
        className="mt-2 overflow-hidden"
      >
        <div ref={ref}>
          <AnimatePresence mode="wait" initial={false}>
            {expanded ? (
              <ExpandedMenu
                key="all-furniture"
                onLinkClick={onLinkClick}
                onAnimationComplete={onExpandedComplete}
              />
            ) : (
              <FirstMenu
                key="categories"
                onLinkClick={onLinkClick}
                onAnimationComplete={onCollapsedComplete}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </li>
  );
}

function LeftChevron({ ref }: { ref?: Ref<HTMLSpanElement> }) {
  return (
    <motion.span
      ref={ref}
      variants={mobileMenuChevronLeftVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={mobileMenuIconTransition}
      className="relative bottom-0.5 inline-block"
    >
      <Icon name="chevron-left" alt="" size={20} />
    </motion.span>
  );
}

function RightChevron({ ref }: { ref?: Ref<HTMLSpanElement> }) {
  return (
    <motion.span
      ref={ref}
      variants={mobileMenuChevronRightVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={mobileMenuIconTransition}
      className="relative bottom-0.5 inline-block"
    >
      <Icon name="chevron-right" alt="" size={26} />
    </motion.span>
  );
}

const promoList = [
  {
    heading: "StarThrone Series",
    href: "/chairs",
    image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/chairs/starthrone-elite/1.webp`,
    className: "aspect-17/9 w-full",
    imageClassName:
      "object-[40%_65%] origin-[100%_center] scale-[1.4] xs:scale-[1.35]",
    headingClassName:
      "promo xs:max-w-52 max-w-40 sm:max-w-59 self-start ml-auto text-left",
  },
  {
    heading: "NovaFloat II Collection",
    href: "/sofas",
    image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-ii/4.webp`,
    className: "aspect-17/9 w-full",
    imageClassName:
      "object-cover object-[70%_center] origin-[45%_center] [transform:scale(-1.3,1.3)]",
    headingClassName: "promo max-w-62 self-start mr-auto text-left",
  },
  {
    heading: "Celestia Float",
    href: "/beds",
    image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/beds/celestia-float/4.webp`,
    className: "aspect-17/9 w-full",
    imageClassName: "object-[80%_center] origin-[40%_30%] scale-[1.5]",
    headingClassName: "promo max-w-49 self-start mr-auto text-left",
  },
];
