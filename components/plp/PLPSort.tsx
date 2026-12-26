"use client";

import { useEffect, useTransition, useState } from "react";
import { useQueryState, parseAsInteger, parseAsString } from "nuqs";
import { useError } from "@/components/context/ErrorProvider";
import type { Sort } from "@/types/plp";
import { PLPDropdown, PLPOptionList, PLPOptionRow } from "./PLPDropdown";

const FILTER_REQUEST_DELAY = 250;

type PLPSortProps = {
  sort: Sort;
  onPendingChange: (isPending: boolean) => void;
};

const PLPSort = ({ sort, onPendingChange }: PLPSortProps) => {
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

  const [selected, setSelected] = useQueryState(
    "sort",
    parseAsString.withOptions({ shallow: false, startTransition }),
  );
  const [, setPage] = useQueryState(
    "p",
    parseAsInteger.withOptions({ shallow: false, startTransition }),
  );

  const selectedSort = sort.find((option) => option.value === selected);

  const handleSelect = async (
    value: string,
    close: (restoreFocus?: boolean) => void,
  ) => {
    if (isPending) return;

    setIsDelaying(true);

    try {
      await new Promise<void>((resolve) =>
        setTimeout(resolve, FILTER_REQUEST_DELAY),
      );
      const sortUpdate = setSelected(value);
      const pageUpdate = setPage(null);
      await Promise.all([sortUpdate, pageUpdate]);
      close(true);
    } catch (error) {
      console.error("Failed to update sort", error);
      showError({
        title: "Couldn't update sorting",
        details: "Something went wrong while sorting these products.",
      });
    } finally {
      setIsDelaying(false);
    }
  };

  return (
    <PLPDropdown
      id="sort"
      label="Sort"
      align="right"
      ariaLabel={selectedSort ? `Sort by ${selectedSort.label}` : "Sort"}
      className="absolute top-1/2 right-0 -translate-y-1/2"
      panelClassName="min-w-56 overflow-hidden"
    >
      {({ close }) => (
        <PLPOptionList role="radiogroup" label="Sort options">
          {sort.map((option) => (
            <PLPOptionRow
              key={option.value}
              role="radio"
              selected={selected === option.value}
              disabled={isPending}
              onSelect={() => {
                void handleSelect(option.value, close);
              }}
            >
              {option.label}
            </PLPOptionRow>
          ))}
        </PLPOptionList>
      )}
    </PLPDropdown>
  );
};

export default PLPSort;
