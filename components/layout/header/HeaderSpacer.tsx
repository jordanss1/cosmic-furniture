import { cn } from "@/lib/utils";

type HeaderSpacerProps = {
  className?: string;
};

const HeaderSpacer = ({ className }: HeaderSpacerProps) => (
  <div
    aria-hidden="true"
    className={cn("h-32 w-full shrink-0 bg-transparent", className)}
  />
);

export default HeaderSpacer;
