import { getNavCategories } from "@/lib/db/queries/category";
import NavLinks from "./NavLinks";

const NavLinksAsync = async () => {
  const navLinks = await getNavCategories();

  return <NavLinks navLinks={navLinks} />;
};

export default NavLinksAsync;
