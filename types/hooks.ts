import type { RefObject } from "react";

export type ClampType = (number: number, min: number, max: number) => number;

export type UseModalAccessibilityOptions = {
  isOpen: boolean;
  onClose: () => void;
  /** Focus the modal when it opens. Defaults to true. */
  autoFocus?: boolean;
  /** Focus this element when the modal opens. Defaults to the modal container. */
  initialFocusRef?: RefObject<HTMLElement | null>;
  /** Restore focus here when the modal closes. Defaults to the previously focused element. */
  returnFocusRef?: RefObject<HTMLElement | null>;
  /** Close the modal when Escape is pressed. Defaults to true. */
  closeOnEscape?: boolean;
  /** Trap Tab and Shift+Tab inside the modal. Defaults to true. */
  trapFocus?: boolean;
  /** Lock body scrolling while the modal is open. Defaults to false. */
  lockScroll?: boolean;
};
