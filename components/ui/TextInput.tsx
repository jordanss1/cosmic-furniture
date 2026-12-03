import {
  formErrorTextTransition,
  formErrorTextVariants,
} from "@/lib/animations/error";
import AnimatedBorder from "@/components/ui/AnimatedBorder";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";
import { MotionComponentProps } from "motion/remix";
import type { ComponentProps, ReactNode } from "react";

export type TextInputProps = ComponentProps<"input"> & {
  showButton?: boolean;
  error: string;
  buttonProps?: ComponentProps<"button"> & MotionComponentProps;
  success: ReactNode;
  isSuccess?: boolean;
};

const TextInput = ({
  className,
  placeholder = "Placeholder",
  showButton = false,
  buttonProps,
  success,
  isSuccess = false,
  error,
  ...inputProps
}: TextInputProps) => {
  const {
    className: buttonClassName,
    type = "submit",
    children,
    ...restButtonProps
  } = buttonProps ?? {};

  return (
    <>
      <AnimatedBorder
        borderWidth={2}
        animateOnSuccess={isSuccess}
        className="rounded-lg"
      >
        <div className="relative overflow-hidden rounded-lg border-b p-1 outline outline-cosmic-white-1/50 transition-colors duration-500 ease-in-out focus-within:border-b focus-within:border-cosmic-blue-1">
          <input
            placeholder={placeholder}
            className={`w-full font-sans text-cosmic-white-1 outline-0 placeholder:text-cosmic-white-1 ${showButton ? "pr-24" : ""} ${className ?? ""}`}
            {...inputProps}
          />
          <AnimatePresence mode="wait">
            {showButton ? (
              <Button
                key={1}
                type={type}
                variant="tertiary"
                className={cn(
                  "absolute top-1/2 right-1.5 -translate-y-1/2",
                  buttonClassName,
                )}
                {...restButtonProps}
              >
                {children ?? "Subscribe"}
              </Button>
            ) : (
              success
            )}
          </AnimatePresence>
        </div>
      </AnimatedBorder>
      {error && (
        <motion.span
          className="error-text -mt-1"
          variants={formErrorTextVariants}
          initial="initial"
          animate="animate"
          transition={formErrorTextTransition}
        >
          {error}
        </motion.span>
      )}
    </>
  );
};

export default TextInput;
