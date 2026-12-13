import type { ReactNode } from "react";
import Icon from "@/components/ui/icon";
import type { IconName } from "@/types/icon";
import { cn } from "@/lib/utils";

const cardShellClassName =
  "w-full overflow-hidden rounded-lg border border-cosmic-white-3 px-(--card-padding-x) py-(--card-padding-y)";
const cardHeadingClassName = "h3 sm:leading-10 font-semibold";

export const CardShell = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <div className={cn(cardShellClassName, className)}>{children}</div>;
};

export const CardHeading = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <h3 className={cn(cardHeadingClassName, className)}>{children}</h3>;
};

export const IconCard = ({
  icon,
  iconSize,
  title,
  heightClassName = "h-125",
}: {
  icon: IconName;
  iconSize: number;
  title: string;
  heightClassName?: string;
}) => {
  return (
    <CardShell
      className={cn(
        "col-span-6 max-w-103 bg-cosmic-blue-3 xl:col-span-4",
        heightClassName,
      )}
    >
      <div className="flex flex-col justify-center gap-4 pt-5">
        <Icon name={icon} size={iconSize} className="text-cosmic-blue-1" />
        <CardHeading className="max-w-44 px-0.5 sm:max-w-56">
          {title}
        </CardHeading>
      </div>
    </CardShell>
  );
};
