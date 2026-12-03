"use client";

import { useCart } from "../context/CartProvider";
import { useHeaderMotion } from "../layout/header/HeaderMotionContext";
import Icon from "../ui/icon";
import CircleIcon from "../ui/icon/CircleIcon";

const CartButton = () => {
  const { isCartOpen, toggleCart } = useCart();
  const { btnLogoSize, btnPadding } = useHeaderMotion();

  return (
    <CircleIcon
      onClick={toggleCart}
      style={{ padding: btnPadding }}

      aria-label={isCartOpen ? "Close cart" : "Open cart"}
      aria-expanded={isCartOpen}
      aria-controls="cart-drawer"
      aria-haspopup="dialog"
      className="group"
    >
      <Icon
        style={{ width: btnLogoSize, height: btnLogoSize }}
        className="icon"
        name="basket"
      />
    </CircleIcon>
  );
};

export default CartButton;
