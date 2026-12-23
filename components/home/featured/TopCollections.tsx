import { getProductsByNames } from "@/lib/db/queries/product";
import TopCollectionsClient from "./TopCollectionsClient";

const TopCollections = async () => {
  const products = await getProductsByNames([
    "StarThrone Nova",
    "Celestia Float",
  ]);

  return <TopCollectionsClient products={products} />;
};

export default TopCollections;
