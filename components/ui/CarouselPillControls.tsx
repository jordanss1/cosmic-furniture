"use client";

import { cn } from "@/lib/utils";

type CarouselPillControlItem = {
  id: string;
  label: string;
};

type CarouselPillControlsProps = {
  items: CarouselPillControlItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
  label: string;
  className?: string;
};

const buttonClassName =
  "flex h-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-blue-1";

const CarouselPillControls = ({
  items,
  activeIndex,
  onSelect,
  label,
  className,
}: CarouselPillControlsProps) => {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("mx-auto flex gap-1.5", className)}
    >
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={index === activeIndex}
          aria-label={`Show ${item.label}`}
          onClick={() => onSelect(index)}
          className={buttonClassName}
        >
          <span
            aria-hidden="true"
            className={cn(
              "block h-6 rounded-full transition-all",
              index === activeIndex
                ? "w-15 bg-cosmic-blue-2"
                : "w-7 bg-cosmic-white-1",
            )}
          />
        </button>
      ))}
    </div>
  );
};

export default CarouselPillControls;
