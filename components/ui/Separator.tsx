import { cn } from "@/lib/utils";

type SeparatorProps = {
  className?: string;
};

const Separator = ({ className }: SeparatorProps) => {
  return (
    <div aria-hidden="true" className={cn("h-0.5 bg-white/20", className)} />
  );
};

export default Separator;
