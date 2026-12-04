import { cn } from "@/lib/utils";
import type { HTMLMotionProps } from "motion/react";
import * as motion from "motion/react-client";
import type { ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  className?: string;
};

type ButtonProps = BaseProps &
  HTMLMotionProps<"button"> & {
    isButton?: true;
  };

type DivProps = BaseProps &
  HTMLMotionProps<"div"> & {
    isButton: false;
  };

type CircleIconProps = ButtonProps | DivProps;

const CircleIcon = (props: CircleIconProps) => {
  const { className, children, isButton = true, ...rest } = props;

  const classes = cn(
    "icon-container group",
    isButton &&
      "icon-container-btn cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-blue-1",
    className,
  );

  if (isButton) {
    const { type = "button", ...buttonProps } =
      rest as HTMLMotionProps<"button">;

    return (
      <motion.button type={type} className={classes} {...buttonProps}>
        {children}
      </motion.button>
    );
  }

  return (
    <motion.div className={classes} {...(rest as HTMLMotionProps<"div">)}>
      {children}
    </motion.div>
  );
};

export default CircleIcon;
