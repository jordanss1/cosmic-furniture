"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import * as motion from "motion/react-client";
import {
  mobileMenuTransition,
  mobileMenuVariants,
} from "@/lib/animations/header";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";
import { BREAKPOINTS } from "@/hooks/useViewportWidth";
import Button from "@/components/ui/Button";
import CircleIcon from "@/components/ui/icon/CircleIcon";
import Icon from "@/components/ui/icon";
import Separator from "@/components/ui/Separator";
import { cn } from "@/lib/utils";
import type { Facet } from "@/types/plp";
import PLPFacet from "./PLPFacet";

type PLPFiltersProps = {
  facets: Facet[];
  onPendingChange: (isPending: boolean) => void;
};

const subscribeToClient = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const PLPFilters = ({ facets, onPendingChange }: PLPFiltersProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const isClient = useSyncExternalStore(
    subscribeToClient,
    getClientSnapshot,
    getServerSnapshot,
  );

  const modalRef = useModalAccessibility<HTMLDivElement>({
    isOpen,
    onClose: () => setIsOpen(false),
    lockScroll: true,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(min-width: ${BREAKPOINTS.sm}px)`);

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <>
      <div
        role="group"
        aria-label="Product filters"
        className="hidden min-w-0 flex-wrap items-center gap-8 sm:flex"
      >
        {facets.map((facet) => (
          <PLPFacet
            key={facet.id}
            {...facet}
            onPendingChange={onPendingChange}
          />
        ))}
      </div>

      <Button
        variant="transparent"
        aria-haspopup="dialog"
        aria-controls="plp-filters"
        aria-expanded={isOpen}
        aria-label="Open filters"
        onClick={() => setIsOpen(true)}
        className="group absolute top-1/2 left-0 flex -translate-y-1/2 items-center p-0 sm:hidden"
      >
        <Icon
          alt="Open filters"
          size={28}
          strokeWidth={2.5}
          name="filter"
          className="text-cosmic-black-1 transition-colors duration-200 group-hover:text-cosmic-blue-3"
        />
      </Button>

      {isClient &&
        createPortal(
          <>
            <div
              aria-hidden="true"
              onClick={() => setIsOpen(false)}
              className={cn(
                "fixed inset-0 z-175 bg-black/50 transition-opacity duration-300 ease-in-out motion-reduce:transition-none sm:hidden",
                isOpen
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0",
              )}
            />

            <motion.div
              ref={modalRef}
              id="plp-filters"
              role="dialog"
              aria-modal="true"
              aria-labelledby="plp-filters-title"
              tabIndex={-1}
              variants={mobileMenuVariants}
              initial="closed"
              animate={isOpen ? "open" : "closed"}
              transition={mobileMenuTransition}
              inert={!isOpen}
              aria-hidden={!isOpen}
              className={cn(
                "black-gradient-1 fixed inset-y-0 left-0 z-200 flex h-full w-full max-w-md flex-col outline-none sm:hidden",
                !isOpen && "pointer-events-none",
              )}
            >
              <div className="flex items-center justify-between px-4 py-3">
                <h2 id="plp-filters-title" className="h4">
                  Filters
                </h2>

                <CircleIcon
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close filters"
                  className="w-fit rounded-md p-2"
                >
                  <Icon
                    alt="Close filters"
                    name="x"
                    size={12}
                    className="icon"
                  />
                </CircleIcon>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto">
                <Separator className="mb-2 h-px" />

                <div className="flex flex-col divide-y divide-cosmic-white-1/15 pb-6">
                  {facets.map((facet) => (
                    <PLPFacet
                      key={facet.id}
                      {...facet}
                      variant="modal"
                      onPendingChange={onPendingChange}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </>,
          document.body,
        )}
    </>
  );
};

export default PLPFilters;
