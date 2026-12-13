import CosmicDifference from "@/components/home/cosmic-difference/CosmicDifference";
import FabricSection from "@/components/home/fabric/FabricSection";
import FeaturedSection from "@/components/home/featured/FeaturedSection";
import Hero from "@/components/home/hero";
import DreammaxPromo from "@/components/home/promo/DreammaxPromo";
import HeaderSpacer from "@/components/layout/header/HeaderSpacer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black font-sans">
      <HeaderSpacer />
      <main className="container-site flex w-full flex-1 flex-col items-center justify-between sm:items-start">
        <Hero />
        <FeaturedSection />
        <DreammaxPromo />
        <FabricSection />
        <CosmicDifference />
      </main>
    </div>
  );
}
