"use client";

import { subscribe } from "@/actions/newsletter/subscribe";
import CircleIcon from "@/components/ui/icon/CircleIcon";
import Spinner from "@/components/ui/Spinner";
import Svg from "@/components/ui/svg";
import TextInput from "@/components/ui/TextInput";
import {
  successCheckBgVariants,
  tertiaryButtonVariants,
} from "@/lib/animations/buttons";
import {
  successCheckSvgTransition,
  successCheckSvgVariants,
} from "@/lib/animations/svg";
import { initialNewsletterState } from "@/lib/newsletter";
import { Variant, Variants } from "motion";
import { useActionState } from "react";

const newsletterSuccessVariant: Variant = {
  x: "110%",
  background: "var(--cosmic-white-1)",
  transformOrigin: "right",
  transition: {
    duration: 0.3,
    type: "tween",
    ease: "easeIn",
  },
};

const newsletterButtonVariants: Variants = {
  ...tertiaryButtonVariants,
  success: newsletterSuccessVariant,
};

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
        className="p-2 w-full text-sm overflow-hidden"
        name="email"
        id="email"
        type="email"
        required
        placeholder="Email"
        disabled={success}
        showButton={!success}
        isSuccess={success}
        defaultValue={success ? state.message : ""}
        buttonProps={{
          disabled: pending || success,
          variants: newsletterButtonVariants,
          initial: "initial",
          whileHover: "hover",
          whileTap: "tap",
          exit: "success",
          children: pending ? (
            <>
              <span className="invisible">Subscribe</span>
              <Spinner size={24} />
            </>
          ) : (
            "Subscribe"
          ),
        }}
        success={<SuccessCheck key={2} />}
      />
      <label htmlFor="email" className="sr-only">
        Email address
      </label>
    </form>
  );
};

const SuccessCheck = () => {
  return (
    <CircleIcon
      variants={successCheckBgVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      isButton={false}
      className="absolute right-2 top-1/2 p-1 flex justify-center items-center -translate-y-1/2"
    >
      <Svg
        svgProps={{ style: { translateY: 1 } }}
        pathProps={{
          variants: successCheckSvgVariants,
          transition: successCheckSvgTransition,
        }}
        name="check"
        className="size-5 text-white"
      />
    </CircleIcon>
  );
};

export default NewsLetterForm;
