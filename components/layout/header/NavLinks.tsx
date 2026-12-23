import { getCategories } from "@/lib/db/queries/category";
import NavLinksClient from "./NavLinksClient";

const NavLinks = async () => {
  const navLinks = await getCategories();

  return <NavLinksClient navLinks={navLinks} />;
};

export default NavLinks;
