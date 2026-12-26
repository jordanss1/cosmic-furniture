import { benefitImages } from "@/lib/benefits";
import Image from "next/image";
import ScrollReveal, { ScrollRevealItem } from "@/components/ui/ScrollReveal";
import CosmicDifferenceCards from "./CosmicDifferenceCards";

const CosmicDifference = () => {
  const bgSrc = "/sets/sky photo set background3.webp";
  const cardSrc = "/chairs/starsoft/4.webp";
  const neutronImage = `/logos/neutron-weave/${benefitImages["neutron-weave"]}?hi=1`;
  const starphaseImage = `/logos/starphase-cooling/${benefitImages["starphase-cooling"]}`;

  return (
    <section
      aria-labelledby="cosmic-difference-heading"
      className="relative flex w-full flex-col items-center py-20 sm:min-h-[90vh] sm:py-36"
    >
      <ScrollReveal className="z-40 flex w-full flex-1 flex-col items-center gap-16 sm:gap-36">
        <ScrollRevealItem className="flex max-w-6xl flex-col items-center gap-12 text-center">
          <h2
            id="cosmic-difference-heading"
            className="h1-heavy text-cosmic-blue-1"
          >
            The Cosmic Difference
          </h2>
          <p className="sub-heading-expletus max-w-3xl">
            Next-generation materials, bold designs, exceptional comfort — we’re
            redefining how furniture feels.
          </p>
        </ScrollRevealItem>
        <ScrollRevealItem delay={0.12} className="flex w-full justify-center">
          <CosmicDifferenceCards
            cardSrc={cardSrc}
            neutronImage={neutronImage}
            starphaseImage={starphaseImage}
          />
        </ScrollRevealItem>
      </ScrollReveal>
      <div aria-hidden="true" className="full-bleed-bg pointer-events-none">
        <div className="from-black/40w relative z-20 h-full w-full bg-linear-to-b from-10% to-black/60 to-35%" />
        <Image
          alt=""
          fill
          sizes="100vw"
          className="z-10 w-full object-cover"
          src={`${process.env.MEDIA_URL}${bgSrc}`}
        />
      </div>
    </section>
  );
};

export default CosmicDifference;
