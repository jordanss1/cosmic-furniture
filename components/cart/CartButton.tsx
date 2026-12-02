"use client";

import { useCart } from "../context/CartProvider";
import Icon from "../ui/icon";
import CircleIcon from "../ui/icon/CircleIcon";

const CartButton = () => {
  const { toggleCart } = useCart();

  return (
    <CircleIcon onClick={toggleCart} className="group p-2">
      <Icon className="icon" name="basket" alt="Open shopping cart" size={22} />
    </CircleIcon>
  );
};

export default CartButton;
