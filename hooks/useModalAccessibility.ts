"use client";

import { useEffect, useRef, type RefObject } from "react";

type useModalAccessibilityOptions = {
  isOpen: boolean;
  onClose: () => void;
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

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

export function useModalAccessibility<T extends HTMLElement = HTMLDivElement>({
  isOpen,
  onClose,
  initialFocusRef,
  returnFocusRef,
  closeOnEscape = true,
  trapFocus = true,
  lockScroll = false,
}: useModalAccessibilityOptions): RefObject<T | null> {
  const modalRef = useRef<T>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const modal = modalRef.current;
    if (!modal) return;

    const previouslyFocused =
      returnFocusRef?.current ?? (document.activeElement as HTMLElement | null);

    const previousOverflow = lockScroll
      ? document.body.style.overflow
      : undefined;

    if (lockScroll) {
      document.body.style.overflow = "hidden";
    }

    if (initialFocusRef?.current) {
      initialFocusRef.current.focus();
    } else {
      if (!modal.hasAttribute("tabindex")) {
        modal.setAttribute("tabindex", "-1");
      }
      modal.focus();
    }

    const getFocusable = () =>
      Array.from(
        modal.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.getClientRects().length > 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && closeOnEscape) {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (!trapFocus || event.key !== "Tab") return;

      const focusable = getFocusable();

      if (focusable.length === 0) {
        event.preventDefault();
        modal.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!modal.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === modal)
      ) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      if (lockScroll) {
        document.body.style.overflow = previousOverflow ?? "";
      }

      previouslyFocused?.focus();
    };
  }, [
    isOpen,
    closeOnEscape,
    trapFocus,
    lockScroll,
    initialFocusRef,
    returnFocusRef,
  ]);

  return modalRef;
}
