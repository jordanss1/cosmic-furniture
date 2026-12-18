"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import type { MotionProps } from "motion/react";
import * as motion from "motion/react-client";
import AppLink from "@/components/ui/AppLink";
import { cn } from "@/lib/utils";

type PromoCardProps = {
  image: string;
  heading: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  imageClassName?: string;
  headingClassName?: string;
} & MotionProps;

const PromoCard = ({
  image,
  heading,
  href,
  onClick,
  className,
  imageClassName,
  headingClassName,
  ...motionProps
}: PromoCardProps) => {
  const classes = cn(
    "relative isolate aspect-4/5 overflow-hidden rounded-lg",
    className,
  );

  const content = (
    <>
      <Image
        src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${image}`}
        alt=""
        fill
        sizes="(min-width: 512px) 512px, 100vw"
        className={cn("object-cover", imageClassName)}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/35"
      />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-5 sm:p-6">
        <h3
          className={cn(
            "h3 max-w-[14ch] text-balance text-cosmic-white-1",
            headingClassName,
          )}
          style={{
            textShadow:
              "0 1px 2px rgba(0, 0, 0, 0.9), 0 8px 28px rgba(0, 0, 0, 0.65)",
          }}
        >
          {heading}
        </h3>
      </div>
    </>
  );

  if (href) {
    return (
      <AppLink
        href={href}
        onClick={onClick}
        className={cn(classes, "block")}
        {...motionProps}
      >
        {content}
      </AppLink>
    );
  }

  return (
    <motion.div onClick={onClick} className={classes} {...motionProps}>
      {content}
    </motion.div>
  );
};

export default PromoCard;
