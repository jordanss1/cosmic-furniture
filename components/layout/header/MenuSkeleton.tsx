"use client";

import { useMenu } from "@/components/context/MenuProvider";
import { cn } from "@/lib/utils";

const menuColumns = [
  { titleWidth: "w-20", itemCount: 6 },
  { titleWidth: "w-16", itemCount: 3 },
  { titleWidth: "w-14", itemCount: 3 },
];

const itemWidths = ["w-36", "w-28", "w-32", "w-24", "w-40", "w-28"];

const MenuSkeleton = () => {
  const { isMenuOpen } = useMenu();

  return (
    <div
      id="menu"
      aria-hidden="true"
      className={cn(
        "black-gradient-1 hidden overflow-hidden lg:block",
        !isMenuOpen && "pointer-events-none",
      )}
      style={{ height: isMenuOpen ? "auto" : 0 }}
    >
      <div className="py-12">
        <div className="container-site mx-auto grid w-full grid-cols-4">
          {menuColumns.map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-col gap-4">
              <span
                className={cn(
                  "mb-3 h-5 animate-pulse rounded-md bg-cosmic-white-1/10",
                  column.titleWidth,
                )}
              />
              <div className="flex flex-col gap-4">
                {Array.from({ length: column.itemCount }).map((_, index) => (
                  <span
                    key={index}
                    className={cn(
                      "h-4 animate-pulse rounded-md bg-cosmic-white-1/10",
                      itemWidths[index % itemWidths.length],
                    )}
                  />
                ))}
              </div>
            </div>
          ))}

          <div className="flex justify-end">
            <div className="aspect-4/5 w-full max-w-80 animate-pulse rounded-lg bg-cosmic-white-1/10" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuSkeleton;
