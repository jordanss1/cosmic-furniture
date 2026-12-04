"use client";

import AppLink from "@/components/ui/AppLink";
import { cn } from "@/lib/utils";
import { useId } from "react";

type LinkGroupItem = {
  label: string;
  href: string;
};

type LinkGroupProps<T extends LinkGroupItem> = {
  title?: string;
  links: T[];
  className?: string;
  size?: "sm" | "lg";
  onLinkClick?: () => void;
  onLinkHover?: (link: T) => void;
};

const LinkGroup = <T extends LinkGroupItem>({
  title,
  links,
  className,
  size = "sm",
  onLinkClick,
  onLinkHover,
}: LinkGroupProps<T>) => {
  const isLarge = size === "lg";
  const headingId = useId();

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {title && (
        <h3
          id={headingId}
          className={cn("eyebrow mb-3", isLarge && "eyebrow-lg")}
        >
          {title}
        </h3>
      )}

      <ul
        aria-labelledby={title ? headingId : undefined}
        className="flex flex-col gap-4"
      >
        {links.map((link) => (
          <li
            className={cn("list-item", isLarge && "list-item-lg")}
            key={link.label}
          >
            <AppLink
              className="link"
              href={link.href}
              onPointerEnter={() => onLinkHover?.(link)}
              onFocus={() => onLinkHover?.(link)}
              onClick={onLinkClick}
            >
              {link.label}
            </AppLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LinkGroup;
