import { benefitImages } from "@/lib/benefits";
import Image from "next/image";
import CosmicDifferenceCards from "./CosmicDifferenceCards";

const CosmicDifference = () => {
  const bgSrc = `${process.env.MEDIA_URL}/sets/sky photo set background3.webp`;
  const cardSrc = `${process.env.MEDIA_URL}/chairs/starsoft/4.webp`;
  const neutronImage = `${process.env.MEDIA_URL}/logos/neutron-weave/${benefitImages["neutron-weave"]}?hi=1`;
  const starphaseImage = `${process.env.MEDIA_URL}/logos/starphase-cooling/${benefitImages["starphase-cooling"]}`;

  return (
    <section
      aria-labelledby="cosmic-difference-heading"
      className="relative flex w-full flex-col items-center gap-16 py-20 sm:min-h-[90vh] sm:gap-36 sm:py-36 sm:py-40"
    >
      <div className="z-40 flex max-w-6xl flex-col items-center gap-12 text-center">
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
      </div>
      <CosmicDifferenceCards
        cardSrc={cardSrc}
        neutronImage={neutronImage}
        starphaseImage={starphaseImage}
      />
      <div aria-hidden="true" className="full-bleed-bg pointer-events-none">
        <div className="from-black/40w relative z-20 h-full w-full bg-linear-to-b from-10% to-black/60 to-35%" />
        <Image alt="" fill className="z-10 w-full object-cover" src={bgSrc} />
      </div>
    </section>
  );
};

export default CosmicDifference;
