import { getProductsByModelName } from "@/lib/db/queries/product";
import PromoChair from "./PromoChair";
import type { PromoChairName } from "@/types/promo";
import { deferDatabaseToRequest } from "@/lib/db/defer";

const chairOrder: PromoChairName[] = [
  "starsoft",
  "starthrone-elite",
  "starthrone-nova",
];

const HeroPromo = async () => {
  await deferDatabaseToRequest();
  const chairs = await getProductsByModelName("starthrone");

  const chairsBySlug = new Map(
    chairs.map((chair) => [chair.slug.replace(/^\//, ""), chair]),
  );

  return (
    <div
      role="group"
      aria-label="Featured chairs"
      className="relative mx-auto min-h-232 w-full max-w-204 flex-1 sm:min-h-224 md:min-h-204 lg:min-h-204 lg:max-w-240 xl:min-h-204 xl:max-w-287 2xl:min-h-192"
    >
      {chairOrder.map((name) => {
        const chair = chairsBySlug.get(name);

        return chair ? (
          <PromoChair key={name} name={name} chair={chair} />
        ) : null;
      })}
    </div>
  );
};

export default HeroPromo;
