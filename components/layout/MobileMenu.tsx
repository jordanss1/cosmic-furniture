import { getMenuLinks } from "@/lib/db/queries/category";
import { deferDatabaseToRequest } from "@/lib/db/defer";
import MobileMenuLoader from "./MobileMenuLoader";

const MobileMenu = async () => {
  await deferDatabaseToRequest();
  const menuLinks = await getMenuLinks();

  return (
    <MobileMenuLoader
      menuLinks={menuLinks.filter(
        (link) =>
          link.categorySlug !== "all-furniture" &&
          link.category.toLowerCase() !== "all furniture",
      )}
    />
  );
};

export default MobileMenu;
