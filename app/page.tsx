import FeaturedSection from "@/components/home/featured/FeaturedSection";
import Hero from "@/components/home/hero";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black font-sans">
      <main className="container-site flex w-full flex-1 flex-col items-center justify-between sm:items-start">
        <Hero />

        <FeaturedSection />
      </main>
    </div>
  );
}
