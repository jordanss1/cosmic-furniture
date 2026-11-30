import {
  formErrorTextTransition,
  formErrorTextVariants,
} from "@/lib/animations/inputs";
import * as motion from "motion/react-client";
import { MotionComponentProps } from "motion/remix";
import type { ComponentProps } from "react";

export type TextInputProps = ComponentProps<"input"> & {
  showButton?: boolean;
  error: string;
  buttonProps?: ComponentProps<"button"> & MotionComponentProps;
};

const TextInput = ({
  className,
  placeholder = "Placeholder",
  showButton = false,
  buttonProps,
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
      <div className="relative">
        <input
          placeholder={placeholder}
          className={`w-full text-cosmic-white-1 font-sans placeholder:text-cosmic-white-1 border-b border-cosmic-white-3/0 transition-colors ease-in-out duration-500 focus:border-cosmic-blue-1 ${showButton ? "pr-24" : ""} ${className ?? ""}`}
          {...inputProps}
        />
        {showButton && (
          <motion.button
            type={type}
            className={`btn-tertiary absolute right-1 top-1/2 -translate-y-1/2 ${buttonClassName ?? ""}`}
            {...restButtonProps}
          >
            {children ?? "Subscribe"}
          </motion.button>
        )}
      </div>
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
