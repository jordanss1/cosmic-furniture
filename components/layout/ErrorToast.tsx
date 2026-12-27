"use client";

import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";
import { useEffect } from "react";
import { useError } from "@/components/context/ErrorProvider";
import Icon from "@/components/ui/icon";
import CircleIcon from "@/components/ui/icon/CircleIcon";
import {
  errorContainerTransition,
  errorContainerVariant,
  errorTextTransition,
  errorTextVariants,
} from "@/lib/animations/error";

const DISMISS_DELAY = 5000;

const ErrorToast = () => {
  const { error, clearError } = useError();

  useEffect(() => {
    if (!error) return;

    const timer = window.setTimeout(clearError, DISMISS_DELAY);

    return () => window.clearTimeout(timer);
  }, [error, clearError]);

  return (
    <AnimatePresence>
      {error && (
        <motion.div
          role="alert"
          aria-atomic="true"
          variants={errorContainerVariant}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={errorContainerTransition}
          className="black-gradient-1 fixed inset-x-4 top-2 right-2 z-200 rounded-md border-2 border-red-500/30 p-4 shadow-lg sm:left-auto sm:w-full sm:max-w-md"
        >
          <div className="flex items-start justify-between gap-4">
            <motion.div
              variants={errorTextVariants}
              transition={errorTextTransition}
            >
              <h4 className="body font-medium text-cosmic-white-1">
                {error.title}
              </h4>
              <p className="body mt-1 text-cosmic-white-3">{error.details}</p>
            </motion.div>
            <CircleIcon
              type="button"
              aria-label="Dismiss error"
              onClick={clearError}
              className="shrink-0 rounded-md p-2"
            >
              <Icon alt="Dismiss error" name="x" size={12} className="icon" />
            </CircleIcon>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ErrorToast;
