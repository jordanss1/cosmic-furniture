import type { ComponentProps, ReactNode } from "react";
import Icon from "./index";

export type CircleIconProps = ComponentProps<"button"> & {
  children: ReactNode;
};

const CircleIcon = ({
  className,
  type = "button",
  "aria-label": ariaLabel = "Open shopping cart",
  children,
  ...props
}: CircleIconProps) => {
  return (
    <button
      type={type}
      aria-label={ariaLabel}
      className={`bg-white/15 rounded-full                                               
      cursor-pointer ${className ?? ""}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default CircleIcon;
