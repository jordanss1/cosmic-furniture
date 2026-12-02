import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

type SpinnerProps = {
  /** Diameter in pixels. */
  size?: number;
};

const Spinner = ({ size = 16 }: SpinnerProps) => {
  return (
    <span className="absolute inset-0 flex items-center justify-center">
      <span
        className={cn(
          "inline-block animate-spin rounded-full border-3 border-current border-t-transparent size-(--spinner-size)",
        )}
        style={{ "--spinner-size": `${size}px` } as CSSProperties}
      />
    </span>
  );
};

export default Spinner;
