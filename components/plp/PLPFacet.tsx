"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useTransition,
} from "react";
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
import { useError } from "@/components/context/ErrorProvider";
import {
  parseAsArrayOf,
  parseAsInteger,
  parseAsString,
  useQueryState,
  useQueryStates,
} from "nuqs";

type PLPFacetProps = Facet & {
  className?: string;
  variant?: "toolbar" | "modal";
  onPendingChange: (isPending: boolean) => void;
};

const FILTER_REQUEST_DELAY = 250;

const PLPFacet = (facet: PLPFacetProps) => {
  const {
    type,
    id,
    label,
    className,
    variant = "toolbar",
    onPendingChange,
  } = facet;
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
        <CheckboxFacetOptions
          facet={facet}
          isModal={isModal}
          onPendingChange={onPendingChange}
        />
      ) : (
        <RangeFacetOptions
          facet={facet}
          isModal={isModal}
          onPendingChange={onPendingChange}
        />
      )}
    </PLPDropdown>
  );
};

type CheckboxFacet = FeatureFacet | ModelFacet;

type CheckboxFacetOptionsProps = {
  facet: CheckboxFacet;
  isModal: boolean;
  onPendingChange: (isPending: boolean) => void;
};

const CheckboxFacetOptions = ({
  facet,
  isModal,
  onPendingChange,
}: CheckboxFacetOptionsProps) => {
  const { showError } = useError();
  const [isTransitionPending, startTransition] = useTransition();
  const [isDelaying, setIsDelaying] = useState(false);
  const isPending = isDelaying || isTransitionPending;

  useEffect(() => {
    onPendingChange(isPending);
  }, [isPending, onPendingChange]);

  useEffect(() => {
    return () => onPendingChange(false);
  }, [onPendingChange]);

  const [selectedOptions, setSelectedOptions] = useQueryState(
    facet.id,
    parseAsArrayOf(parseAsString).withDefault([]).withOptions({
      shallow: false,
      startTransition,
    }),
  );
  const [, setPage] = useQueryState(
    "p",
    parseAsInteger.withOptions({ shallow: false, startTransition }),
  );

  const toggleOption = async (
    value: CheckboxFacet["options"][number]["id"],
  ) => {
    if (isPending) return;

    setIsDelaying(true);

    try {
      await new Promise<void>((resolve) =>
        setTimeout(resolve, FILTER_REQUEST_DELAY),
      );
      const optionsUpdate = setSelectedOptions((current) =>
        current.includes(value)
          ? current.filter((option) => option !== value)
          : [...current, value],
      );
      const pageUpdate = setPage(null);
      await Promise.all([optionsUpdate, pageUpdate]);
    } catch (error) {
      console.error("Failed to update filter", error);
      showError({
        title: "Couldn't update filters",
        details: "Something went wrong while updating your selected filters.",
      });
    } finally {
      setIsDelaying(false);
    }
  };

  return (
    <PLPOptionList label={`${facet.label} options`}>
      {facet.options.map((option) => {
        const isSelected = selectedOptions.includes(String(option.id));
        const isDisabled = (!isSelected && option.count === 0) || isPending;

        return (
          <PLPOptionRow
            key={option.id}
            selected={isSelected}
            disabled={isDisabled}
            role="checkbox"
            onSelect={() => {
              if (isDisabled) return;
              toggleOption(String(option.id));
            }}
            variant={isModal ? "modal" : "toolbar"}
          >
            {option.label}
            <span
              className={cn(
                "eyebrow ml-1.5 font-expletus text-sm transition-colors duration-200 sm:text-[16px]",
                !isModal && "text-cosmic-black-2",
                !isDisabled && isModal && "group-hover:text-cosmic-white-2",
              )}
            >
              ({option.count})
            </span>
          </PLPOptionRow>
        );
      })}
    </PLPOptionList>
  );
};

type RangeFacetOptionsProps = {
  facet: PriceRangeFacet;
  isModal: boolean;
  onPendingChange: (isPending: boolean) => void;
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

const RangeFacetOptions = ({
  facet,
  isModal,
  onPendingChange,
}: RangeFacetOptionsProps) => {
  const { showError } = useError();
  const rangeId = useId();
  const [isTransitionPending, startTransition] = useTransition();
  const [isDelaying, setIsDelaying] = useState(false);
  const isPending = isDelaying || isTransitionPending;
  const isCommittingRef = useRef(false);

  useEffect(() => {
    onPendingChange(isPending);
  }, [isPending, onPendingChange]);

  useEffect(() => {
    return () => onPendingChange(false);
  }, [onPendingChange]);

  const [range, setRange] = useQueryStates({
    minPrice: parseAsInteger
      .withOptions({ shallow: false, startTransition })
      .withDefault(facet.min),
    maxPrice: parseAsInteger
      .withOptions({ shallow: false, startTransition })
      .withDefault(facet.max),
  });
  const [, setPage] = useQueryState(
    "p",
    parseAsInteger.withOptions({ shallow: false, startTransition }),
  );

  const [activeHandle, setActiveHandle] = useState<"min" | "max" | null>(null);
  const [draftRange, setDraftRange] = useState<{
    minPrice: number;
    maxPrice: number;
  } | null>(null);

  const clampToFacet = (value: number) =>
    Math.min(Math.max(value, facet.min), facet.max);
  const queryMin = clampToFacet(range?.minPrice ?? facet.min);
  const queryMax = clampToFacet(range?.maxPrice ?? facet.max);
  const minPrice = draftRange?.minPrice ?? queryMin;
  const maxPrice = draftRange?.maxPrice ?? queryMax;
  const span = facet.max - facet.min;
  const minProgress = span === 0 ? 0 : ((minPrice - facet.min) / span) * 100;
  const maxProgress = span === 0 ? 100 : ((maxPrice - facet.min) / span) * 100;

  const startInteraction = (handle: "min" | "max") => {
    setActiveHandle(handle);
    setDraftRange(
      (current) => current ?? { minPrice: queryMin, maxPrice: queryMax },
    );
  };

  const updateDraftRange = (handle: "min" | "max", next: number) => {
    setActiveHandle(handle);
    setDraftRange((current) => {
      const base = current ?? { minPrice: queryMin, maxPrice: queryMax };

      return handle === "min"
        ? { ...base, minPrice: Math.min(next, base.maxPrice) }
        : { ...base, maxPrice: Math.max(next, base.minPrice) };
    });
  };

  const commitDraftRange = useCallback(async () => {
    if (!draftRange || isCommittingRef.current) return;

    isCommittingRef.current = true;
    setIsDelaying(true);
    const nextRange = draftRange;

    try {
      await new Promise<void>((resolve) =>
        setTimeout(resolve, FILTER_REQUEST_DELAY),
      );

      const rangeUpdate = setRange((current) => ({
        ...current,
        minPrice: nextRange.minPrice,
        maxPrice: nextRange.maxPrice,
      }));
      const pageUpdate = setPage(null);
      await Promise.all([rangeUpdate, pageUpdate]);
      setDraftRange(null);
    } catch (error) {
      console.error("Failed to update price filter", error);
      showError({
        title: "Couldn’t update price filter",
        details: "Something went wrong while updating the price range.",
      });
    } finally {
      isCommittingRef.current = false;
      setIsDelaying(false);
    }
  }, [draftRange, setPage, setRange, showError]);

  useEffect(() => {
    if (!activeHandle) return;

    const clearActiveHandle = () => {
      setActiveHandle(null);
      commitDraftRange();
    };

    document.addEventListener("pointerup", clearActiveHandle);
    document.addEventListener("pointercancel", clearActiveHandle);

    return () => {
      document.removeEventListener("pointerup", clearActiveHandle);
      document.removeEventListener("pointercancel", clearActiveHandle);
    };
  }, [activeHandle, commitDraftRange]);

  return (
    <div
      role="group"
      aria-label={`${facet.label} range`}
      aria-busy={isPending || undefined}
      className="px-4 py-1"
    >
      <div className="relative mb-2">
        {activeHandle === "min" && (
          <RangeValueBubble
            value={minPrice}
            progress={minProgress}
            isModal={isModal}
          />
        )}
        {activeHandle === "max" && (
          <RangeValueBubble
            value={maxPrice}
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

        <label htmlFor={`${rangeId}-min`} className="sr-only">
          Minimum {facet.label}
        </label>
        <input
          id={`${rangeId}-min`}
          type="range"
          min={facet.min}
          max={facet.max}
          value={minPrice}
          disabled={isPending}
          aria-valuetext={formatPrice(minPrice)}
          onFocus={() => startInteraction("min")}
          onBlur={() => {
            setActiveHandle(null);
            commitDraftRange();
          }}
          onPointerDown={() => startInteraction("min")}
          onKeyUp={commitDraftRange}
          onChange={(event) => {
            updateDraftRange("min", Number(event.target.value));
          }}
          className={rangeInputClassName}
          style={{ zIndex: minProgress > 50 ? 30 : 20 }}
        />

        <label htmlFor={`${rangeId}-max`} className="sr-only">
          Maximum {facet.label}
        </label>
        <input
          id={`${rangeId}-max`}
          type="range"
          min={facet.min}
          max={facet.max}
          value={maxPrice}
          disabled={isPending}
          aria-valuetext={formatPrice(maxPrice)}
          onFocus={() => startInteraction("max")}
          onBlur={() => {
            setActiveHandle(null);
            commitDraftRange();
          }}
          onPointerDown={() => startInteraction("max")}
          onKeyUp={commitDraftRange}
          onChange={(event) => {
            updateDraftRange("max", Number(event.target.value));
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
