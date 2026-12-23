import { getCategoryLinks } from "@/lib/db/queries/category";
import MobileMenuClient from "./MobileMenuClient";
import { connection } from "next/server";

const MobileMenu = async () => {
  await connection();
  const menuLinks = await getCategoryLinks();

  return (
    <MobileMenuClient
      menuLinks={menuLinks.filter(
        (link) =>
          link.categorySlug !== "all-furniture" &&
          link.category.toLowerCase() !== "all furniture",
      )}
    />
  );
};

export default MobileMenu;
