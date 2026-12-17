import AppLink from "./AppLink";
import Icon from "./icon";
import { cn } from "@/lib/utils";
import type { BreadcrumbItem } from "@/types/breadcrumb";

type BreadCrumbsProps = {
  items: BreadcrumbItem[];
  /** Accessible name for the breadcrumb navigation. */
  label?: string;
  size?: "lg" | "sm";
  className?: string;
};

const BreadCrumbs = ({
  items,
  label = "Breadcrumb",
  size = "lg",
  className,
}: BreadCrumbsProps) => {
  if (items.length === 0) return null;

  const textClass = size === "lg" ? "breadcrumb-lg" : "breadcrumb";
  const separatorSize = size === "lg" ? 17 : 12;

  return (
    <nav aria-label={label} className={cn("w-fit", className)}>
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => {
          const isCurrentPage = index === items.length - 1;

          return (
            <li
              key={`${item.link}-${index}`}
              className="flex items-center gap-1"
            >
              {isCurrentPage ? (
                <span aria-current="page" className={cn("", textClass)}>
                  {item.label}
                </span>
              ) : (
                <AppLink href={item.link} className={cn("link", textClass)}>
                  {item.label}
                </AppLink>
              )}

              {!isCurrentPage && (
                <Icon
                  name="breadcrumb-separator"
                  size={separatorSize}
                  className="mx-1 shrink-0 translate-y-0.5 text-cosmic-white-3"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default BreadCrumbs;
