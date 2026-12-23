import CosmicDifference from "@/components/home/cosmic-difference/CosmicDifference";
import FabricSection from "@/components/home/fabric/FabricSection";
import FeaturedSection from "@/components/home/featured/FeaturedSection";
import Hero from "@/components/home/hero";
import DreammaxPromo from "@/components/home/promo/DreammaxPromo";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black font-sans">
      <main className="container-site flex w-full flex-1 flex-col items-center justify-between sm:items-start">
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
