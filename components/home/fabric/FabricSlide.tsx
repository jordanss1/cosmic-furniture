"use client";

import { useId } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { FabricItem } from "@/types/fabric";

type FabricSlideProps = Pick<
  FabricItem,
  "title" | "description" | "image" | "imageWidth" | "imageHeight"
> & {
  isStarphase?: boolean;
};

const imageWidths = {
  default: "max-w-75 sm:max-w-85 md:max-w-100 lg:max-w-145 ",
  starphase: "max-w-90 sm:max-w-105 md:max-w-125 lg:max-w-180",
} as const;

const FabricSlide = ({
  title,
  description,
  image,
  imageWidth,
  imageHeight,
  isStarphase = false,
}: FabricSlideProps) => {
  const headingId = useId();

  return (
    <div className="relative mx-auto flex h-full w-full max-w-5xl -translate-y-10 flex-col items-center justify-center gap-12">
      <Image
        src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${image}`}
        alt=""
        width={imageWidth}
        height={imageHeight}
        className={cn(
          "pointer-events-none h-auto w-full p-3 sm:p-0 lg:absolute lg:top-1/2 lg:left-1/2 lg:translate-x-[-85%] lg:-translate-y-1/2",
          isStarphase ? imageWidths.starphase : imageWidths.default,
        )}
      />

      <article
        aria-labelledby={headingId}
        className="z-10 flex w-full flex-col gap-10 rounded-2xl border-black/50 from-black/20 from-30% to-[#0F0F0F20] to-55% text-center lg:max-w-180 lg:translate-x-1/5 lg:border lg:bg-linear-to-b lg:px-10 lg:py-8 lg:text-left lg:shadow-md lg:shadow-black lg:backdrop-blur-2xl"
      >
        <h3 id={headingId} className="h2-semibold font-bold tracking-wider">
          {title}
        </h3>
        <div className="sub-heading-expletus flex flex-col gap-6 font-semibold">
          {description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
};

export default FabricSlide;
