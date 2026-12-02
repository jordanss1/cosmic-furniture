import { cn } from "@/lib/utils";

type SeparatorProps = {
  className?: string;
  breakMaxWidth?: boolean;
};

const Separator = ({ className, breakMaxWidth = false }: SeparatorProps) => {
  const classes = cn(
    `h-0.5 bg-white/20`,
    className,
    breakMaxWidth && "absolute left-1/2 w-full -translate-x-1/2",
  );

  return <div aria-hidden="true" className={classes} />;
};

export default Separator;
