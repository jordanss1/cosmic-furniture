import { cn } from "@/lib/utils";
import * as motion from "motion/react-client";
import type { HTMLMotionProps } from "motion/react";

type SeparatorProps = HTMLMotionProps<"div">;

const Separator = ({ className, ...props }: SeparatorProps) => {
  return (
    <motion.div
      aria-hidden="true"
      className={cn("h-0.5 bg-white/20", className)}
      {...props}
    />
  );
};

export default Separator;
