import HeroPromo from "./HeroPromo";
import { getProductsByModelName } from "@/lib/db/queries/product";

const HeroMainAsync = async () => {
  const chairs = await getProductsByModelName("starthrone");

  return <HeroPromo chairs={chairs} />;
};

export default HeroMainAsync;
