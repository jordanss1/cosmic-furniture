import { getCategoryLinks } from "@/lib/db/queries/category";
import Menu from "./Menu";

const MenuAsync = async () => {
  const menuLinks = await getCategoryLinks();

  return (
    <Menu
      menuLinks={menuLinks.filter(
        (link) =>
          link.categorySlug !== "all-furniture" &&
          link.category.toLowerCase() !== "all furniture",
      )}
    />
  );
};

export default MenuAsync;
