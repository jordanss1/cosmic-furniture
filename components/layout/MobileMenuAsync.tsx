import { getCategoryLinks } from "@/lib/db/queries/category";
import MobileMenu from "./MobileMenu";

const MobileMenuAsync = async () => {
  const menuLinks = await getCategoryLinks();

  return (
    <MobileMenu
      menuLinks={menuLinks.filter(
        (link) =>
          link.categorySlug !== "all-furniture" &&
          link.category.toLowerCase() !== "all furniture",
      )}
    />
  );
};

export default MobileMenuAsync;
