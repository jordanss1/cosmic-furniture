import { getProductsByNames } from "@/lib/db/queries/product";
import DreammaxPromoClient from "./DreammaxPromoClient";
import { connection } from "next/server";

const DreammaxPromo = async () => {
  await connection();
  const product = await getProductsByNames(["celestia dreammax"]);

  return <DreammaxPromoClient slug={product[0].slug} />;
};

export default DreammaxPromo;
