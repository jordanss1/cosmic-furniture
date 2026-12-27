"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type PLPDropdownVariant = "toolbar" | "modal";
type PLPDropdownAlign = "left" | "right";

type PLPDropdownControls = {
  close: (restoreFocus?: boolean) => void;
};

type PLPDropdownProps = {
  id: string;
  label: string;
  children: ReactNode | ((controls: PLPDropdownControls) => ReactNode);
  variant?: PLPDropdownVariant;
  align?: PLPDropdownAlign;
  ariaLabel?: string;
  className?: string;
  panelClassName?: string;
};

const PLPDropdown = ({
  id,
  label,
  children,
  variant = "toolbar",
  align = "left",
  ariaLabel,
  className,
  panelClassName,
}: PLPDropdownProps) => {
  const isModal = variant === "modal";
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [triggerRef, setTriggerRef] = useState<HTMLButtonElement | null>(null);
  const panelId = `plp-dropdown-${id}-panel`;
  const triggerId = `${panelId}-trigger`;

  useEffect(() => {
    if (!isOpen || isModal) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (dropdownRef.current?.contains(event.target as Node)) return;

      setIsOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isModal, triggerRef]);

  const close = (restoreFocus = false) => {
    setIsOpen(false);

    if (restoreFocus) {
      triggerRef?.focus();
    }
  };

  return (
    <div
      ref={dropdownRef}
      className={cn(
        "relative",
        isModal
          ? "flex w-full flex-col items-stretch"
          : "flex items-center gap-1.5",
        className,
      )}
    >
      <Button
        ref={setTriggerRef}
        id={triggerId}
        variant="transparent"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={ariaLabel}
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          "group",
          isModal
            ? "w-full items-center justify-between px-4 py-3 text-cosmic-white-1"
            : "items-end gap-0.5 p-0 sm:gap-1.5",
        )}
      >
        <span
          className={cn(
            "transition-colors duration-200",
            isModal
              ? "font-sans text-xl font-medium text-cosmic-white-1 group-hover:text-cosmic-blue-1"
              : "facet-font group-hover:text-cosmic-blue-3",
          )}
        >
          {label}
        </span>
        <Icon
          strokeWidth={1.5}
          size={16}
          name="chevron-down"
          className={cn(
            "transition-all duration-200",
            isModal
              ? "text-cosmic-white-1 group-hover:text-cosmic-blue-1"
              : "text-sm text-cosmic-black-1 group-hover:text-cosmic-blue-3 sm:text-[16px]",
            isOpen && "rotate-180",
          )}
        />
      </Button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!isOpen}
        className={cn(
          "z-30 shadow-[0_12px_30px_rgba(0,0,0,0.25)]",
          isModal
            ? "relative mt-3 mb-7 w-full bg-cosmic-black-2"
            : cn(
                "absolute top-full mt-1 rounded-md border-2 border-[#D2D2E0] bg-cosmic-white-1",
                align === "right" ? "right-0" : "left-0",
              ),
          panelClassName,
          !isOpen && "hidden",
        )}
      >
        {typeof children === "function" ? children({ close }) : children}
      </div>
    </div>
  );
};

type PLPOptionListProps = {
  children: ReactNode;
  label?: string;
  role?: "list" | "radiogroup";
};

const PLPOptionList = ({
  children,
  label,
  role = "list",
}: PLPOptionListProps) => (
  <ul
    role={role}
    aria-label={label}
    className="flex w-full flex-col overflow-hidden"
  >
    {children}
  </ul>
);

type PLPOptionRowProps = {
  selected: boolean;
  disabled?: boolean;
  onSelect: () => void;
  children: ReactNode;
  variant?: PLPDropdownVariant;
  role?: "checkbox" | "switch" | "radio";
};

const PLPOptionRow = ({
  selected,
  disabled = false,
  onSelect,
  children,
  variant = "toolbar",
  role = "checkbox",
}: PLPOptionRowProps) => {
  const isModal = variant === "modal";

  return (
    <li role={role === "radio" ? "none" : undefined}>
      <button
        type="button"
        role={role}
        aria-checked={selected}
        aria-disabled={disabled}
        disabled={disabled}
        onClick={onSelect}
        className={cn(
          "group flex min-h-11 w-full items-center justify-between gap-6 px-5 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-blue-1 sm:px-3",
          !isModal && "p-3",
          disabled
            ? "cursor-not-allowed opacity-40"
            : isModal
              ? "cursor-pointer hover:bg-cosmic-blue-3"
              : "cursor-pointer hover:bg-cosmic-blue-1",
        )}
      >
        <span
          className={cn(
            "facet-font-sm font-normal whitespace-nowrap transition-colors duration-200",
            isModal && "text-cosmic-white-1",
          )}
        >
          {children}
        </span>

        <span
          aria-hidden="true"
          className={cn(
            "relative shrink-0 rounded-full transition-all duration-200",
            selected
              ? "size-5 border-2 border-white bg-cosmic-blue-1 shadow-[0_2px_4px_#AAAACC] sm:size-6"
              : "size-4 -translate-x-0.5 border border-[#B5B5B5] bg-[#b8b9c1] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.15),inset_0_-1px_1px_rgba(255,255,255,0.75),0_2px_4px_#AAAACC] sm:size-5",
            !disabled &&
              (selected
                ? "group-hover:shadow-[0_2px_6px_#AAAACC]"
                : "group-hover:shadow-[inset_0_2px_4px_rgba(0,0,0,0.45),inset_0_-1px_1px_rgba(255,255,255,0.75),0_2px_6px_#AAAACC]"),
          )}
        />
      </button>
    </li>
  );
};

export { PLPDropdown, PLPOptionList, PLPOptionRow };
export default PLPDropdown;
