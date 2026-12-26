import { getProductsByNames } from "@/lib/db/queries/product";
import TopCollectionsClient from "./TopCollectionsClient";
import { deferDatabaseToRequest } from "@/lib/db/defer";

const TopCollections = async () => {
  await deferDatabaseToRequest();
  const products = await getProductsByNames([
    "StarThrone Nova",
    "Celestia Float",
  ]);

  return <TopCollectionsClient products={products} />;
};

export default TopCollections;
