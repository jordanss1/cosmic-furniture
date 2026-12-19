"use client";

import { useEffect, useState } from "react";
import type {
  Facet,
  FeatureFacet,
  ModelFacet,
  PriceRangeFacet,
} from "@/types/plp";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/price";
import Image from "next/image";
import { PLPDropdown, PLPOptionList, PLPOptionRow } from "./PLPDropdown";

type PLPFacetProps = Facet & {
  className?: string;
  variant?: "toolbar" | "modal";
};

const PLPFacet = (facet: PLPFacetProps) => {
  const { type, id, label, className, variant = "toolbar" } = facet;
  const isModal = variant === "modal";

  return (
    <PLPDropdown
      id={id}
      label={label}
      variant={variant}
      className={className}
      panelClassName={cn(
        isModal
          ? type === "range"
            ? "overflow-visible"
            : "overflow-hidden"
          : type === "range"
            ? "min-w-72 overflow-visible"
            : "min-w-64 overflow-hidden",
      )}
    >
      {type === "checkbox" ? (
        <CheckboxFacetOptions facet={facet} isModal={isModal} />
      ) : (
        <RangeFacetOptions facet={facet} isModal={isModal} />
      )}
    </PLPDropdown>
  );
};

type CheckboxFacet = FeatureFacet | ModelFacet;

type CheckboxFacetOptionsProps = {
  facet: CheckboxFacet;
  isModal: boolean;
};

const CheckboxFacetOptions = ({
  facet,
  isModal,
}: CheckboxFacetOptionsProps) => {
  const [selectedOptions, setSelectedOptions] = useState<
    CheckboxFacet["options"][number]["value"][]
  >([]);

  const toggleOption = (value: CheckboxFacet["options"][number]["value"]) => {
    setSelectedOptions((current) =>
      current.includes(value)
        ? current.filter((option) => option !== value)
        : [...current, value],
    );
  };

  return (
    <PLPOptionList label={`${facet.label} options`}>
      {facet.options.map((option) => (
        <PLPOptionRow
          key={option.value}
          selected={selectedOptions.includes(option.value)}
          onSelect={() => toggleOption(option.value)}
          variant={isModal ? "modal" : "toolbar"}
        >
          {option.label}
          <span className="eyebrow ml-1.5 font-expletus text-sm transition-colors duration-200 group-hover:text-cosmic-white-2 sm:text-[16px]">
            ({option.count})
          </span>
        </PLPOptionRow>
      ))}
    </PLPOptionList>
  );
};

type RangeFacetOptionsProps = {
  facet: PriceRangeFacet;
  isModal: boolean;
};

type RangeValueBubbleProps = {
  value: number;
  progress: number;
  isModal: boolean;
};

const RangeValueBubble = ({
  value,
  progress,
  isModal,
}: RangeValueBubbleProps) => (
  <div
    aria-hidden="true"
    className={cn(
      "eyebrow absolute bottom-0 flex w-max -translate-x-1/2 items-center gap-0.5 rounded-sm bg-cosmic-white-1 p-2 whitespace-nowrap text-cosmic-black-1",
      !isModal && "shadow-[0_2px_4px_#AAAACC]",
    )}
    style={{ left: `calc(${progress}% + ${12 - progress * 0.24}px)` }}
  >
    <Image
      className={"size-5 rounded-full"}
      width={20}
      height={16}
      alt=""
      aria-hidden="true"
      src={`${process.env.NEXT_PUBLIC_MEDIA_URL}/logos/currency.webp`}
    />
    {formatPrice(value)}
  </div>
);

const rangeInputClassName =
  "absolute inset-0 z-20 h-6 w-full pointer-events-none appearance-none bg-transparent outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-blue-1 [&::-moz-range-progress]:bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-cosmic-blue-1 [&::-moz-range-thumb]:shadow-[0_2px_4px_#AAAACC] [&::-moz-range-track]:bg-transparent [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:box-border [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:[-webkit-appearance:none] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-cosmic-blue-1 [&::-webkit-slider-thumb]:shadow-[0_2px_4px_#AAAACC]";

const RangeFacetOptions = ({ facet, isModal }: RangeFacetOptionsProps) => {
  const [range, setRange] = useState({
    min: facet.min,
    max: facet.max,
  });
  const [activeHandle, setActiveHandle] = useState<"min" | "max" | null>(null);
  const span = facet.max - facet.min;
  const minProgress = span === 0 ? 0 : ((range.min - facet.min) / span) * 100;
  const maxProgress = span === 0 ? 100 : ((range.max - facet.min) / span) * 100;

  useEffect(() => {
    if (!activeHandle) return;

    const clearActiveHandle = () => setActiveHandle(null);

    document.addEventListener("pointerup", clearActiveHandle);
    document.addEventListener("pointercancel", clearActiveHandle);

    return () => {
      document.removeEventListener("pointerup", clearActiveHandle);
      document.removeEventListener("pointercancel", clearActiveHandle);
    };
  }, [activeHandle]);

  return (
    <div role="group" aria-label={`${facet.label} range`} className="px-4 py-1">
      <div className="relative mb-2">
        {activeHandle === "min" && (
          <RangeValueBubble
            value={range.min}
            progress={minProgress}
            isModal={isModal}
          />
        )}
        {activeHandle === "max" && (
          <RangeValueBubble
            value={range.max}
            progress={maxProgress}
            isModal={isModal}
          />
        )}
      </div>

      <div className="relative h-6">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 z-0 h-1.5 -translate-y-1/2 rounded-full shadow-[inset_2px_2px_4px_rgba(0,0,0,0.15)]"
          style={{
            background: `linear-gradient(to right, #b8b9c1 ${minProgress}%, var(--cosmic-blue-1) ${minProgress}%, var(--cosmic-blue-1) ${maxProgress}%, #b8b9c1 ${maxProgress}%)`,
          }}
        />

        <input
          type="range"
          min={facet.min}
          max={facet.max}
          value={range.min}
          aria-label={`Minimum ${facet.label}`}
          aria-valuetext={formatPrice(range.min)}
          onFocus={() => setActiveHandle("min")}
          onBlur={() => setActiveHandle(null)}
          onPointerDown={() => setActiveHandle("min")}
          onChange={(event) => {
            setActiveHandle("min");
            const next = Number(event.target.value);
            setRange((current) => ({
              ...current,
              min: Math.min(next, current.max),
            }));
          }}
          className={rangeInputClassName}
          style={{ zIndex: minProgress > 50 ? 30 : 20 }}
        />

        <input
          type="range"
          min={facet.min}
          max={facet.max}
          value={range.max}
          aria-label={`Maximum ${facet.label}`}
          aria-valuetext={formatPrice(range.max)}
          onFocus={() => setActiveHandle("max")}
          onBlur={() => setActiveHandle(null)}
          onPointerDown={() => setActiveHandle("max")}
          onChange={(event) => {
            setActiveHandle("max");
            const next = Number(event.target.value);
            setRange((current) => ({
              ...current,
              max: Math.max(next, current.min),
            }));
          }}
          className={rangeInputClassName}
        />
      </div>

      <div
        aria-hidden="true"
        className="eyebrow mt-1 flex items-center justify-between"
      >
        <span>{formatPrice(facet.min)}</span>
        <span>{formatPrice(facet.max)}</span>
      </div>
    </div>
  );
};

export default PLPFacet;
