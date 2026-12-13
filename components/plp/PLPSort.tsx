"use client";

import { useState } from "react";
import type { SelectedSort, Sort, SortOption } from "@/types/plp";
import { PLPDropdown, PLPOptionList, PLPOptionRow } from "./PLPDropdown";

type PLPSortProps = {
  sort: Sort;
  selectedSort?: SelectedSort;
};

const PLPSort = ({ sort, selectedSort }: PLPSortProps) => {
  const [selected, setSelected] = useState<SortOption | null>(
    selectedSort ?? sort[0] ?? null,
  );

  return (
    <PLPDropdown
      id="sort"
      label="Sort"
      align="right"
      ariaLabel={selected ? `Sort by ${selected.label}` : "Sort"}
      className="absolute top-1/2 right-0 -translate-y-1/2"
      panelClassName="min-w-56 overflow-hidden"
    >
      {({ close }) => (
        <PLPOptionList role="radiogroup" label="Sort options">
          {sort.map((option) => (
            <PLPOptionRow
              key={option.value}
              role="radio"
              selected={selected?.value === option.value}
              onSelect={() => {
                setSelected(option);
                close(true);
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
