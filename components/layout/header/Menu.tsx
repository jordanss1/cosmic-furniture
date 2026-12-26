import { getMenuLinks } from "@/lib/db/queries/category";
import { deferDatabaseToRequest } from "@/lib/db/defer";
import MenuLoader from "./MenuLoader";

const Menu = async () => {
  await deferDatabaseToRequest();
  const menuLinks = await getMenuLinks();

  return (
    <MenuLoader
      menuLinks={menuLinks.filter(
        (link) =>
          link.categorySlug !== "all-furniture" &&
          link.category.toLowerCase() !== "all furniture",
      )}
    />
  );
};

export default Menu;
