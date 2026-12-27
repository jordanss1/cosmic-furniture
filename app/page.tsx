import CosmicDifference from "@/components/home/cosmic-difference/CosmicDifference";
import FabricSection from "@/components/home/fabric/FabricSection";
import FeaturedSection from "@/components/home/featured/FeaturedSection";
import Hero from "@/components/home/hero";
import DreammaxPromo from "@/components/home/promo/DreammaxPromo";
import JsonLd from "@/components/seo/JsonLd";
import { Suspense } from "react";

export default function Home() {
  const JsonLdData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${process.env.SITE_URL}/#organization`,
        name: "Cosmic Furniture",
        url: `${process.env.SITE_URL}`,
        logo: `${process.env.MEDIA_URL}/logos/company-logo.svg`,
      },
      {
        "@type": "WebSite",
        "@id": `${process.env.SITE_URL}/#website`,
        name: "Cosmic Furniture",
        url: `${process.env.SITE_URL}`,
        publisher: {
          "@id": `${process.env.SITE_URL}/#organization`,
        },
        inLanguage: "en-GB",
      },
    ],
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black font-sans">
      <main className="container-site flex w-full flex-1 flex-col items-center justify-between sm:items-start">
        <JsonLd data={JsonLdData} />
        <Hero />
        <FeaturedSection />
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="min-h-250 w-full sm:min-h-300 md:min-h-350"
            />
          }
        >
          <DreammaxPromo />
        </Suspense>
        <FabricSection />
        <CosmicDifference />
      </main>
    </div>
  );
}
