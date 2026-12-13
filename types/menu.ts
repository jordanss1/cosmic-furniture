export type MenuLink = {
  label: string;
  href: string;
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
