import type { ProductImage } from "./product";

export type MenuLink = {
  label: string;
  href: string;
  image: ProductImage;
};

export type MenuGroup = {
  title: string;
  links: MenuLink[];
};

export type MenuContextValue = {
  isMenuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
};
