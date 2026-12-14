import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const maskStyles = {
  WebkitMask:
    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  maskComposite: "exclude",
} as const;

type BenefitIconFrameProps = {
  children?: ReactNode;
  className?: string;
  borderWidth?: number;
};

const BenefitIconFrame = ({
  children,
  className,
  borderWidth = 2,
}: BenefitIconFrameProps) => {
  return (
    <div
      className={cn(
        "relative isolate inline-flex items-center justify-center rounded-full",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-cosmic-gradient-1"
        style={{ padding: borderWidth, ...maskStyles }}
      />
      <div className="absolute inset-0.5 -z-10 rounded-[inherit] bg-cosmic-gradient-1 opacity-35" />
      {children}
    </div>
  );
};

export default BenefitIconFrame;
