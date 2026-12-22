import type { ProductImage } from "./product";

export type MenuLink = {
  name: string;
  slug: string;
  image: string;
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
