import { getProductsByNames } from "@/lib/db/queries/product";
import DreammaxPromoClient from "./DreammaxPromoClient";

const DreammaxPromo = async () => {
  const product = await getProductsByNames(["celestia dreammax"]);

  return <DreammaxPromoClient slug={product[0].slug} />;
};

export default DreammaxPromo;
