"use client";

import { useCart } from "../../context/CartProvider";
import { useHeaderMotion } from "../../layout/header/HeaderMotionContext";
import Icon from "../../ui/icon";
import CircleIcon from "../../ui/icon/CircleIcon";

const CartButton = () => {
  const { btnLogoSize, btnPadding } = useHeaderMotion();

  return (
    <CircleIcon
      style={{ padding: btnPadding }}
      //   aria-label={isCartOpen ? "Close menu" : "Open menu"}
      //   aria-expanded={isCartOpen}
      aria-controls="menu"
      aria-haspopup="dialog"
      className="group md:hidden"
      aria-label="Open menu"
    >
      <Icon
        className="icon"
        name="hamburger"
        style={{ width: btnLogoSize, height: btnLogoSize }}
      />
    </CircleIcon>
  );
};

export default CartButton;
