"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState, useTransition } from "react";
import Separator from "./Separator";
import { parseAsInteger, useQueryState } from "nuqs";

type LoadMoreProps = {
  hasMoreProducts: boolean;
};

const LOAD_MORE_DELAY = 1200;

const LoadMore = ({ hasMoreProducts }: LoadMoreProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);
  const [isTransitionPending, startTransition] = useTransition();
  const [isWaiting, setIsWaiting] = useState(false);
  const isWaitingRef = useRef(false);
  const isLoading = isWaiting || isTransitionPending;

  const [, setPage] = useQueryState(
    "p",
    parseAsInteger
      .withOptions({ shallow: false, startTransition })
      .withDefault(1),
  );

  useEffect(() => {
    if (
      !isInView ||
      !hasMoreProducts ||
      isTransitionPending ||
      isWaitingRef.current
    )
      return;

    isWaitingRef.current = true;
    setIsWaiting(true);

    const timer = setTimeout(() => {
      isWaitingRef.current = false;
      void setPage((prev) => prev + 1);
      setIsWaiting(false);
    }, LOAD_MORE_DELAY);

    return () => {
      clearTimeout(timer);
      isWaitingRef.current = false;
      setIsWaiting(false);
    };
  }, [isInView, hasMoreProducts, isTransitionPending, setPage]);

  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      aria-busy={isLoading || undefined}
      className="mt-8 flex w-full items-center gap-6 font-sans whitespace-nowrap text-cosmic-white-3"
    >
      {isLoading && (
        <>
          <Separator className="w-full animate-pulse bg-cosmic-white-3/30 delay-300" />
          <span className="animate-pulse">Loading more...</span>
          <Separator className="w-full animate-pulse bg-cosmic-white-3/30 delay-300" />
        </>
      )}
    </div>
  );
};

export default LoadMore;
