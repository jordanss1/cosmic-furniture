"use client";

import { subscribe } from "@/actions/newsletter/subscribe";
import TextInput from "@/components/ui/TextInput";
import {
  tertiaryButtonTransition,
  tertiaryButtonVariants,
} from "@/lib/animations/buttons";
import { initialNewsletterState } from "@/lib/newsletter";
import { useActionState } from "react";

const NewsLetterForm = () => {
  const [state, formAction, pending] = useActionState(
    subscribe,
    initialNewsletterState,
  );

  const success = state.status === "success";
  return (
    <form action={formAction} className="flex flex-col gap-3">
      <h3 id="newsletter-heading" className="eyebrow">
        SUBSCRIBE TO OUR NEWSLETTER
      </h3>
      <TextInput
        error={state.status === "error" ? state.message : ""}
        aria-labelledby="newsletter-heading"
        className="p-2 w-full text-sm outline outline-cosmic-white-1/50 rounded-lg"
        name="email"
        id="email"
        type="email"
        placeholder="Email"
        disabled={success}
        showButton
        defaultValue={success ? state.message : ""}
        buttonProps={{
          disabled: pending || success,
          variants: !success ? tertiaryButtonVariants : {},
          initial: "initial",
          whileHover: "hover",
          whileTap: "tap",
          transition: tertiaryButtonTransition,
          children: pending ? "Sending…" : "Subscribe",
        }}
      />
      <label htmlFor="email" className="sr-only">
        Email address
      </label>
    </form>
  );
};

export default NewsLetterForm;
