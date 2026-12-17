import { cn } from "@/lib/utils";
import * as motion from "motion/react-client";
import type { HTMLMotionProps } from "motion/react";

type SeparatorProps = HTMLMotionProps<"div"> & { vertical?: boolean };

const Separator = ({ className, vertical, ...props }: SeparatorProps) => {
  return (
    <motion.div
      aria-hidden="true"
      className={cn("bg-white/30", vertical ? "w-px" : "h-px", className)}
      {...props}
    />
  );
};

export default Separator;
