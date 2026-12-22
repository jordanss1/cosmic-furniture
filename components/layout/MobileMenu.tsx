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
  mobileMenuNestedItemVariants,
  mobileMenuNestedLinkVariants,
  mobileMenuTextVariants,
  mobileMenuTransition,
  mobileMenuVariants,
} from "@/lib/animations/header";
import { cn } from "@/lib/utils";
import type { CategoryLinksReturnType } from "@/types/db";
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

type MobileCategory = {
  href: string;
  label: string;
  links: { href: string; label: string }[];
};

type MobileInnerMenuProps = {
  categories: MobileCategory[];
  expanded: boolean;
  linksVisible: boolean;
  onLinkClick: () => void;
};

type CategoryItemProps = {
  category: MobileCategory;
  expanded: boolean;
  linksVisible: boolean;
  onLinkClick: () => void;
};

type MobileSubmenuProps = {
  categories: MobileCategory[];
  expanded: boolean;
  linksVisible: boolean;
  onLinkClick: () => void;
  onAnimationComplete: () => void;
};

type MobileMenuProps = {
  menuLinks: CategoryLinksReturnType;
};

const formatHref = (slug: string) => (slug.startsWith("/") ? slug : `/${slug}`);

const formatLabel = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

export default function MobileMenu({ menuLinks }: MobileMenuProps) {
  const [showAllFurniture, setShowAllFurniture] = useState(false);
  const [displayBack, setDisplayBack] = useState(false);
  const [linksVisible, setLinksVisible] = useState(false);
  const showAllFurnitureRef = useRef(showAllFurniture);
  const { isMenuOpen, closeMenu } = useMenu();
  const viewportWidth = useViewportWidth();
  const isDesktop = viewportWidth >= BREAKPOINTS.lg;
  const isOpen = isMenuOpen && !isDesktop;

  const categories: MobileCategory[] = menuLinks.map(
    ({ category, categorySlug, products }) => ({
      label: formatLabel(category),
      href: formatHref(categorySlug),
      links: products.map((product) => ({
        label: product.name,
        href: formatHref(product.slug),
      })),
    }),
  );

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
                onToggle={() => {
                  setShowAllFurniture((prev) => !prev);
                }}
              />
            </li>

            <MobileSubmenu
              categories={categories}
              expanded={showAllFurniture}
              linksVisible={linksVisible}
              onLinkClick={closeMenu}
              onAnimationComplete={() => {
                const isExpanded = showAllFurnitureRef.current;
                setDisplayBack(isExpanded);
                setLinksVisible(isExpanded);
              }}
            />
          </ul>
        </motion.nav>

        <Separator className="mt-8 h-px" />

        <div className="mt-4 flex flex-col gap-4 px-4 pb-6">
          {promoList.map((promo) => (
            <PromoCard
              key={promo.heading}
              {...promo}
              onClick={closeMenu}
              whileHover={{
                scale: 0.97,
              }}
              whileTap={{ scale: 1.03 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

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

function MobileInnerMenu({
  categories,
  expanded,
  linksVisible,
  onLinkClick,
}: MobileInnerMenuProps) {
  return (
    <motion.ul
      variants={mobileMenuListVariants}
      initial="initial"
      animate="animate"
      transition={mobileMenuListTransition}
      className="flex flex-col gap-6"
    >
      {expanded && (
        <li>
          <AppLink
            className="link h4 mt-2 mb-5 block w-full"
            href="/all-furniture"
            onClick={onLinkClick}
          >
            Shop all furniture
          </AppLink>
        </li>
      )}
      {categories.map((category) => (
        <CategoryItem
          key={category.href}
          category={category}
          expanded={expanded}
          linksVisible={linksVisible}
          onLinkClick={onLinkClick}
        />
      ))}
    </motion.ul>
  );
}

function CategoryItem({
  category,
  expanded,
  linksVisible,
  onLinkClick,
}: CategoryItemProps) {
  const [ref, bounds] = useMeasure();
  const links = category.links;

  return (
    <li>
      <AppLink
        className="link block w-full"
        href={category.href}
        onClick={onLinkClick}
      >
        {category.label}
      </AppLink>

      <AnimatePresence initial={false}>
        {expanded && links.length > 0 && (
          <motion.div
            key={category.label}
            variants={mobileMenuNestedItemVariants}
            initial="initial"
            animate={linksVisible ? "animate" : "initial"}
            exit="exit"
            custom={bounds.height}
            className="mt-6"
          >
            <motion.ul ref={ref} className="flex flex-col gap-5 pl-4">
              {links.map((link) => (
                <motion.li
                  key={link.href}
                  variants={mobileMenuNestedLinkVariants}
                  transition={mobileMenuIconTransition}
                >
                  <AppLink
                    className="link h5 block w-full"
                    href={link.href}
                    onClick={onLinkClick}
                  >
                    {link.label}
                  </AppLink>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileSubmenu({
  categories,
  expanded,
  linksVisible,
  onLinkClick,
  onAnimationComplete,
}: MobileSubmenuProps) {
  const [ref, bounds] = useMeasure();

  return (
    <li id="mobile-furniture-submenu">
      <motion.div
        animate={{ height: bounds.height }}
        transition={mobileMenuListTransition}
        onAnimationComplete={onAnimationComplete}
        className="mt-2 overflow-hidden"
      >
        <div ref={ref}>
          <MobileInnerMenu
            categories={categories}
            expanded={expanded}
            linksVisible={linksVisible}
            onLinkClick={onLinkClick}
          />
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
    image: `/chairs/starthrone-elite/1.webp`,
    className: "aspect-17/9 w-full",
    imageClassName:
      "object-[40%_65%] origin-[100%_center] scale-[1.4] xs:scale-[1.35]",
    headingClassName:
      "promo xs:max-w-52 max-w-40 sm:max-w-59 self-start ml-auto text-left",
  },
  {
    heading: "NovaFloat II Collection",
    href: "/sofas",
    image: `/sofas/novafloat-ii/4.webp`,
    className: "aspect-17/9 w-full",
    imageClassName:
      "object-cover object-[70%_center] origin-[45%_center] [transform:scale(-1.3,1.3)]",
    headingClassName: "promo max-w-62 self-start mr-auto text-left",
  },
  {
    heading: "Celestia Float",
    href: "/beds",
    image: `/beds/celestia-float/4.webp`,
    className: "aspect-17/9 w-full",
    imageClassName: "object-[80%_center] origin-[40%_30%] scale-[1.5]",
    headingClassName: "promo max-w-46 self-start mr-auto text-left",
  },
];
