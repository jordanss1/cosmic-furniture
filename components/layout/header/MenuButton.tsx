"use client";

import { useHeader } from "../../context/HeaderContext";
import { useMenu } from "../../context/MenuProvider";
import Icon from "../../ui/icon";
import CircleIcon from "../../ui/icon/CircleIcon";

const MenuButton = () => {
  const { btnLogoSize, btnPadding } = useHeader();
  const { isMenuOpen, toggleMenu } = useMenu();

  return (
    <CircleIcon
      onClick={toggleMenu}
      style={{ padding: btnPadding }}
      aria-label={isMenuOpen ? "Close furniture menu" : "Open furniture menu"}
      aria-expanded={isMenuOpen}
      aria-controls="mobile-menu"
      aria-haspopup="dialog"
      className="group lg:hidden"
    >
      <Icon
        alt={isMenuOpen ? "Close furniture menu" : "Open furniture menu"}
        className="icon"
        name="hamburger"
        style={{ width: btnLogoSize, height: btnLogoSize }}
      />
    </CircleIcon>
  );
};

export default MenuButton;
