import { cn } from "@/lib/utils";
import * as motion from "motion/react-client";
import type { CheckSvgProps } from "./index";

const CheckSvg = ({
  className,
  alt = "",
  svgProps,
  pathProps,
}: CheckSvgProps) => {
  const {
    className: svgClassName,
    style: svgStyle,
    ...restSvgProps
  } = svgProps ?? {};

  return (
    <motion.svg
      width="9"
      height="7"
      viewBox="0 0 9 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      {...restSvgProps}
      className={cn(className, svgClassName)}
      style={svgStyle}
    >
      <motion.path
        d="M1 3.5L3.5 6L8 1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...pathProps}
      />
    </motion.svg>
  );
};

export default CheckSvg;
