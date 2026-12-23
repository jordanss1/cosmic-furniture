import { getCategoryLinks } from "@/lib/db/queries/category";
import MenuClient from "./MenuClient";

const Menu = async () => {
  const menuLinks = await getCategoryLinks();

  return (
    <MenuClient
      menuLinks={menuLinks.filter(
        (link) =>
          link.categorySlug !== "all-furniture" &&
          link.category.toLowerCase() !== "all furniture",
      )}
    />
  );
};

export default Menu;
