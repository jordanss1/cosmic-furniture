import Hero from "@/components/home/hero";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-black">
      <main className="flex flex-1 w-full flex-col items-center container-site justify-between  sm:items-start">
        <Hero />
      </main>
    </div>
  );
}
