import {
  formErrorTextTransition,
  formErrorTextVariants,
} from "@/lib/animations/inputs";
import AnimatedBorder, { BorderRing } from "@/components/ui/AnimatedBorder";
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
        <div className="relative outline overflow-hidden rounded-lg outline-cosmic-white-1/50 border-b focus-within:border-b p-1 focus-within:border-cosmic-blue-1 transition-colors ease-in-out  duration-500 ">
          <input
            placeholder={placeholder}
            className={`w-full text-cosmic-white-1 font-sans outline-0 placeholder:text-cosmic-white-1 ${showButton ? "pr-24" : ""} ${className ?? ""}`}
            {...inputProps}
          />
          <AnimatePresence mode="wait">
            {showButton ? (
              <motion.button
                key={1}
                type={type}
                className={cn(
                  "btn-tertiary absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg",
                  buttonClassName,
                )}
                {...restButtonProps}
              >
                {children ?? "Subscribe"}
              </motion.button>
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
