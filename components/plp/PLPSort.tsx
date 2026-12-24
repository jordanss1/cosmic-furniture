"use client";

import { useQueryState, parseAsString } from "nuqs";
import { useError } from "@/components/context/ErrorProvider";
import type { Sort } from "@/types/plp";
import { PLPDropdown, PLPOptionList, PLPOptionRow } from "./PLPDropdown";

type PLPSortProps = {
  sort: Sort;
};

const PLPSort = ({ sort }: PLPSortProps) => {
  const { showError } = useError();
  const [selected, setSelected] = useQueryState(
    "sort",
    parseAsString.withOptions({ shallow: false }),
  );

  const selectedSort = sort.find((option) => option.value === selected);

  const handleSelect = async (
    value: string,
    close: (restoreFocus?: boolean) => void,
  ) => {
    try {
      await setSelected(value);
      close(true);
    } catch (error) {
      console.error("Failed to update sort", error);
      showError({
        title: "Couldn’t update sorting",
        details: "Something went wrong while sorting these products.",
      });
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
