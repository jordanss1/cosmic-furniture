"use client";

import { useMenu } from "@/components/context/MenuProvider";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";
import CircleIcon from "@/components/ui/icon/CircleIcon";
import Icon from "@/components/ui/icon";
import Separator from "@/components/ui/Separator";
import { cn } from "@/lib/utils";

const MobileMenuSkeleton = () => {
  const { isMenuOpen, closeMenu } = useMenu();
  const viewportWidth = useViewportWidth();
  const isOpen = isMenuOpen && viewportWidth < BREAKPOINTS.lg;

  if (!isOpen) return null;

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-menu-skeleton-title"
      className="black-gradient-1 fixed inset-y-0 left-0 z-200 flex h-full w-full max-w-md flex-col outline-none sm:max-w-lg lg:hidden"
    >
      <h2 id="mobile-menu-skeleton-title" className="sr-only">
        Loading menu
      </h2>

      <div className="grid grid-cols-3 items-center justify-between px-4 py-3">
        <div />
        <div className="mx-auto h-8 w-24 animate-pulse rounded-md bg-cosmic-white-1/10" />
        <CircleIcon
          type="button"
          onClick={closeMenu}
          aria-label="Close furniture menu"
          className="w-fit justify-self-end rounded-md p-2"
        >
          <Icon alt="Close mobile menu" name="x" size={12} className="icon" />
        </CircleIcon>
      </div>

      <Separator className="mb-8 h-px" />

      <div className="flex flex-col gap-6 px-4">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className={cn(
              "h-6 animate-pulse rounded-md bg-cosmic-white-1/10",
              item === 0 ? "w-40" : "w-32",
            )}
          />
        ))}
      </div>

      <Separator className="mt-8 h-px" />

      <div className="mt-4 flex flex-col gap-4 px-4">
        <div className="aspect-17/9 w-full animate-pulse rounded-lg bg-cosmic-white-1/10" />
        <div className="aspect-17/9 w-full animate-pulse rounded-lg bg-cosmic-white-1/10" />
      </div>
    </div>
  );
};

export default MobileMenuSkeleton;
