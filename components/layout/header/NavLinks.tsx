import { getCategories } from "@/lib/db/queries/category";
import NavLinksClient from "./NavLinksClient";
import { connection } from "next/server";

const NavLinks = async () => {
  await connection();
  const navLinks = await getCategories();

  return <NavLinksClient navLinks={navLinks} />;
};

export default NavLinks;
