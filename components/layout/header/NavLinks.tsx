import { getCategories } from "@/lib/db/queries/category";
import NavLinksClient from "./NavLinksClient";
import { deferDatabaseToRequest } from "@/lib/db/defer";

const NavLinks = async () => {
  await deferDatabaseToRequest();
  const navLinks = await getCategories();

  return <NavLinksClient navLinks={navLinks} />;
};

export default NavLinks;
