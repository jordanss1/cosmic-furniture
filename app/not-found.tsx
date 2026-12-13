import type { Metadata } from "next";
import HeaderSpacer from "@/components/layout/header/HeaderSpacer";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/icon";
import {
  cartEmptyButtonTransition,
  cartEmptyButtonVariants,
} from "@/lib/animations/cart";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you are looking for has drifted beyond our orbit. Return to Cosmic Furniture and keep exploring.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main
      aria-labelledby="not-found-heading"
      className="relative flex min-h-svh w-full flex-col overflow-hidden bg-black py-10 font-sans text-cosmic-white-1 sm:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 28%, rgba(24, 227, 255, 0.28), transparent 52%), radial-gradient(circle at 62% 68%, rgba(154, 58, 224, 0.24), transparent 55%)",
          }}
        />
        <div className="absolute top-1/3 left-1/2 h-136 w-136 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cosmic-blue-1/25 blur-[120px]" />
        <div className="bg-cosmic-purple-1/25 absolute top-1/2 left-1/2 h-112 w-md translate-x-[-20%] -translate-y-1/3 rounded-full blur-[110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(235,235,235,0.65)_1px,transparent_1px)] mask-[radial-gradient(circle_at_center,#000_0%,transparent_70%)] bg-size-[44px_44px] opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.55)_100%)]" />
        <span className="absolute top-3/7 left-1/2 -translate-x-1/2 -translate-y-1/2 font-expletus text-[clamp(10rem,34vw,28rem)] leading-none font-extrabold tracking-tighter text-cosmic-white-1/10 select-none">
          404
        </span>
      </div>

      <HeaderSpacer />

      <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-24 text-center">
        <div className="flex flex-col items-center gap-8">
          <span className="eyebrow-lg flex items-center gap-2 text-cosmic-blue-1">
            <Icon name="star" size={14} />
            Error 404
          </span>

          <h1
            id="not-found-heading"
            className="h1-heavy max-w-4xl text-balance"
          >
            Lost in the cosmos
          </h1>

          <p className="sub-heading mt-2 max-w-2xl text-balance">
            The page you’re looking for has drifted beyond our orbit. Let’s get
            you back to familiar ground.
          </p>

          <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
            <Button
              variants={cartEmptyButtonVariants}
              transition={cartEmptyButtonTransition}
              whileHover={"hover"}
              whileTap={"tap"}
              href="/"
              variant="primary-cta"
              className="w-full sm:w-auto"
            >
              Back to home
            </Button>
            <Button
              animatedBorder
              borderWidth={5}
              borderActive
              animateOnHover={false}
              variants={cartEmptyButtonVariants}
              transition={cartEmptyButtonTransition}
              whileHover={"hover"}
              whileTap={"tap"}
              href="/all-furniture"
              variant="outline"
              className="w-full border-none px-6 py-4 uppercase sm:w-auto"
            >
              Explore furniture
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
