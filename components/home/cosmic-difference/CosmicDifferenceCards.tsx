"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import { BorderRing } from "@/components/ui/AnimatedBorder";
import CarouselPillControls from "@/components/ui/CarouselPillControls";
import ContentCarousel from "@/components/ui/ContentCarousel";
import Icon from "@/components/ui/icon";
import {
  carouselSlideTransition,
  carouselSlideVariants,
} from "@/lib/animations/carousel";
import { cn } from "@/lib/utils";
import { CardHeading, CardShell, IconCard } from "./CosmicDifferenceCard";
import type { CosmicDifferenceCardItem } from "@/types/cosmic-difference";

type CosmicDifferenceCardsProps = {
  cardSrc: string;
  neutronImage: string;
  starphaseImage: string;
};

const MaterialTag = ({
  image,
  name,
  align,
}: {
  image: string;
  name: string;
  align: "left" | "right";
}) => {
  const isLeft = align === "left";

  return (
    <div
      className={cn(
        "absolute -inset-x-(--card-padding-x) mt-2 flex items-end",
        isLeft ? "-bottom-7" : "bottom-14",
      )}
    >
      <div
        className={cn(
          "relative flex items-center gap-4 bg-cosmic-blue-3 py-2 pr-5 pl-7 shadow-[inset_0_0_7px_#ADADAD]",
          isLeft ? "mr-auto rounded-r-full" : "ml-auto rounded-l-full",
        )}
      >
        <BorderRing
          className={isLeft ? "-left-2" : "-right-2"}
          active
          visible
        />
        <Image
          className="h-13 w-auto"
          src={image}
          alt=""
          width={52}
          height={52}
          style={{ width: "auto", height: "auto" }}
        />
        <span className="h4-medium">{name}</span>
      </div>
    </div>
  );
};

const CosmicDifferenceCards = ({
  cardSrc,
  neutronImage,
  starphaseImage,
}: CosmicDifferenceCardsProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const cardSrcUrl = `${process.env.NEXT_PUBLIC_MEDIA_URL}${cardSrc}`;
  const neutronImageUrl = `${process.env.NEXT_PUBLIC_MEDIA_URL}${neutronImage}`;
  const starphaseImageUrl = `${process.env.NEXT_PUBLIC_MEDIA_URL}${starphaseImage}`;

  const cards: CosmicDifferenceCardItem[] = [
    {
      id: "customers",
      label: "200,000+ customers",
      mobileClassName: "mx-auto w-full max-w-80",
      content: (
        <CardShell className="relative col-span-6 flex h-100 max-w-103 flex-col bg-black sm:h-125 xl:col-span-4">
          <CardHeading className="max-w-57 sm:max-w-none">
            200,000+ customers — countless ways to transform your space
          </CardHeading>
          <div className="flex-1" />
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 sm:-bottom-12">
            <Icon
              name="person-like"
              size={220}
              className="size-45 sm:size-55"
            />
          </div>
        </CardShell>
      ),
    },
    {
      id: "materials",
      label: "Next-generation materials",
      mobileClassName: "mx-auto w-full max-w-80",
      content: (
        <CardShell className="col-span-6 flex h-100 max-w-103 flex-col gap-6 bg-black sm:h-125 xl:col-span-4">
          <CardHeading className="px-0.5">
            Next-generation material that make comfort feel effortless
          </CardHeading>
          <div className="relative flex-1">
            <MaterialTag
              image={neutronImageUrl}
              name="NeutronWeave™"
              align="right"
            />
            <MaterialTag
              image={starphaseImageUrl}
              name="StarPhase™"
              align="left"
            />
          </div>
        </CardShell>
      ),
    },
    {
      id: "statement-pieces",
      label: "Statement pieces",
      mobileClassName: "mx-auto w-full max-w-80 ",
      content: (
        <IconCard
          icon="camera"
          iconSize={36}
          title="Statement pieces made to turn heads from every angle"
          heightClassName="h-100 sm:h-125"
        />
      ),
    },
    {
      id: "innovation",
      label: "Design innovation",
      mobileClassName: "mx-auto w-full max-w-80",
      content: (
        <IconCard
          icon="verified"
          iconSize={40}
          title="10+ years of design innovation & furniture made for the future"
          heightClassName="h-100 sm:h-125"
        />
      ),
    },
    {
      id: "signature-designs",
      label: "Signature designs",
      mobileClassName: "w-full",
      content: (
        <CardShell className="xl relative col-span-12 flex h-fit items-center overflow-visible border-none sm:h-95 xl:col-span-8 xl:h-full">
          <CardHeading className="relative z-40 max-w-56 px-0.5 sm:max-w-xs">
            50+ signature designs & something extraordinary for every space
          </CardHeading>
          <BorderRing
            visible
            animateOnHover
            scaleOnHover={false}
            className="z-100"
            borderWidth={1}
          />
          <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
            <div className="relative z-20 h-full w-full bg-linear-to-l from-[#66666600] from-40% to-black/50 to-70%" />
            <Image
              fill
              sizes="(min-width: 1280px) 900px, 100vw"
              className="z-10 object-cover"
              src={cardSrcUrl}
              alt=""
            />
          </div>
        </CardShell>
      ),
    },
  ];

  return (
    <div className="z-40 w-full max-w-3xl [--card-padding-x:3rem] [--card-padding-y:3.5rem] xl:max-w-7xl xl:[--card-padding-x:4rem] xl:[--card-padding-y:5rem]">
      <div className="sm:hidden">
        <ContentCarousel
          items={cards}
          activeIndex={activeIndex}
          onIndexChange={setActiveIndex}
          getKey={(card) => card.id}
          getSlideLabel={(card, index) =>
            `${card.label}, ${index + 1} of ${cards.length}`
          }
          variants={carouselSlideVariants}
          transition={carouselSlideTransition}
          align="center"
          label="Cosmic difference highlights"
          className="gap-8"
          renderItem={(card) => (
            <div className={card.mobileClassName}>{card.content}</div>
          )}
          renderControls={({ items, activeIndex, goTo }) => (
            <CarouselPillControls
              items={items.map((item) => ({
                id: item.id,
                label: item.label,
              }))}
              activeIndex={activeIndex}
              onSelect={goTo}
              label="Select cosmic difference highlight"
            />
          )}
        />
      </div>

      <div
        role="group"
        aria-label="Cosmic difference highlights"
        className="hidden grid-cols-12 items-end justify-center gap-4 sm:grid"
      >
        {cards.map((card) => (
          <Fragment key={card.id}>{card.content}</Fragment>
        ))}
      </div>
    </div>
  );
};

export default CosmicDifferenceCards;
