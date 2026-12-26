"use client";

import Image from "next/image";
import { Fragment, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Icon from "@/components/ui/icon";
import useViewportWidth, { BREAKPOINTS } from "@/hooks/useViewportWidth";
import { cn } from "@/lib/utils";
import type { ProductMediaItem } from "@/types/product";
import Button from "../ui/Button";
import Separator from "../ui/Separator";

type ProductThumbnailsProps = {
  media: ProductMediaItem[];
  selectedIndex: number;
  onSelect: (index: number) => void;
};

type ThumbnailProps = {
  item: ProductMediaItem;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
};

const Thumbnail = ({ item, index, isSelected, onSelect }: ThumbnailProps) => {
  const isVideo = item.type === "video";

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={
        isVideo
          ? `View product video ${index + 1}`
          : `View product image ${index + 1}`
      }
      aria-pressed={isSelected}
      className="group relative block w-24 shrink-0 cursor-pointer overflow-hidden rounded-md"
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-10 transition-colors duration-500 ease-out",
          !isSelected && "bg-black/40 group-hover:bg-black/0",
        )}
      />
      {item.type === "image" ? (
        <Image
          className="pointer-events-none h-auto w-24 rounded-md object-cover transition-transform duration-500 ease-out group-hover:scale-120"
          alt=""
          src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${item.src.wide}`}
          width={73}
          height={54}
          sizes="96px"
          draggable={false}
        />
      ) : (
        <>
          <video
            className="pointer-events-none aspect-73/54 h-auto w-24 rounded-md bg-black object-cover"
            src={`${process.env.NEXT_PUBLIC_MEDIA_PUBLIC_URL}${item.src}`}
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            loop
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-black/60">
              <span className="border-l-8px ml-0.5 block h-0 w-0 border-y-[5px] border-y-transparent border-l-cosmic-white-1" />
            </span>
          </span>
        </>
      )}
      {isSelected && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] border border-cosmic-white-1/40"
        />
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] border-2 border-cosmic-blue-1 opacity-0 group-focus-visible:opacity-100"
      />
    </button>
  );
};

const DesktopThumbnails = ({
  media,
  selectedIndex,
  onSelect,
}: ProductThumbnailsProps) => {
  return (
    <div
      role="group"
      aria-label="Product media thumbnails"
      className="flex h-full w-24 flex-col gap-1.5"
    >
      {media.map((item, index) => (
        <Fragment
          key={`${item.type}-${item.type === "image" ? item.src.wide : item.src}`}
        >
          {index > 0 &&
            item.type === "video" &&
            media[index - 1].type === "image" && <Separator className="my-1" />}

          <Thumbnail
            item={item}
            index={index}
            isSelected={selectedIndex === index}
            onSelect={() => onSelect(index)}
          />
        </Fragment>
      ))}
    </div>
  );
};

const MobileThumbnails = ({
  media,
  selectedIndex,
  onSelect,
}: ProductThumbnailsProps) => {
  const [viewportRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });

  const [prevExists, setPrevExists] = useState(false);
  const [nextExists, setNextExists] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;

    const updateScrollState = () => {
      setPrevExists(emblaApi.canScrollPrev());
      setNextExists(emblaApi.canScrollNext());
    };

    updateScrollState();

    emblaApi.on("select", updateScrollState);
    emblaApi.on("reInit", updateScrollState);

    return () => {
      emblaApi.off("select", updateScrollState);
      emblaApi.off("reInit", updateScrollState);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.scrollTo(selectedIndex);
  }, [emblaApi, selectedIndex]);
  return (
    <div
      role="group"
      aria-label="Product media thumbnails"
      className="relative w-full"
    >
      <div ref={viewportRef} className="overflow-x-hidden">
        <div className="flex touch-pan-y gap-1.5">
          {media.map((item, index) => (
            <Fragment
              key={`${item.type}-${item.type === "image" ? item.src.wide : item.src}`}
            >
              {index > 0 &&
                item.type === "video" &&
                media[index - 1].type === "image" && (
                  <Separator vertical className="mx-1" />
                )}

              <Thumbnail
                item={item}
                index={index}
                isSelected={selectedIndex === index}
                onSelect={() => onSelect(index)}
              />
            </Fragment>
          ))}
        </div>
      </div>

      <Button
        type="button"
        aria-label="Previous media"
        disabled={!prevExists}
        onClick={() => emblaApi?.scrollPrev()}
        className="group pointer-events-auto absolute top-1/2 left-2.5 z-20 size-8 h-full w-1 -translate-x-1/2 -translate-y-1/2 rounded-l-none rounded-r-md bg-white/0 opacity-100 transition-all hover:bg-white/20 disabled:pointer-events-none disabled:opacity-0"
      >
        <Icon name="chevron-left" strokeWidth={4} size={28} className="icon" />
      </Button>

      <Button
        type="button"
        disabled={!nextExists}
        aria-label="Next media"
        onClick={() => emblaApi?.scrollNext()}
        className="absolute top-1/2 right-2.5 z-20 size-8 h-full w-1 translate-x-1/2 -translate-y-1/2 rounded-none rounded-l-md rounded-r-none bg-white/0 transition-colors hover:bg-white/20 disabled:pointer-events-none disabled:opacity-0"
      >
        <Icon name="chevron-right" size={28} className="icon" />
      </Button>
    </div>
  );
};

const ProductThumbnails = (props: ProductThumbnailsProps) => {
  const viewportWidth = useViewportWidth();
  const isDesktop = viewportWidth >= BREAKPOINTS.lg;

  return isDesktop ? (
    <DesktopThumbnails {...props} />
  ) : (
    <MobileThumbnails {...props} />
  );
};

export default ProductThumbnails;
