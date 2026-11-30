import { cn } from "@/lib/utils";

type SeparatorProps = {
  className?: string;
};

const Separator = ({ className }: SeparatorProps) => {
  return (
    <div
      aria-hidden="true"
      className={cn(`w-full bg-white/20 h-0.5`, className)}
    />
  );
};

export default Separator;
