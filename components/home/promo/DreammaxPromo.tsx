import { getProductsByNames } from "@/lib/db/queries/product";
import DreammaxPromoClient from "./DreammaxPromoClient";
import { deferDatabaseToRequest } from "@/lib/db/defer";

const DreammaxPromo = async () => {
  await deferDatabaseToRequest();
  const product = await getProductsByNames(["celestia dreammax"]);

  return <DreammaxPromoClient slug={product[0].slug} />;
};

export default DreammaxPromo;
