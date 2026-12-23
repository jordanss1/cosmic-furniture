import { getProductsByNames } from "@/lib/db/queries/product";
import TopCollectionsClient from "./TopCollectionsClient";
import { connection } from "next/server";

const TopCollections = async () => {
  await connection();
  const products = await getProductsByNames([
    "StarThrone Nova",
    "Celestia Float",
  ]);

  return <TopCollectionsClient products={products} />;
};

export default TopCollections;
