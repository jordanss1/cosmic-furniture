"use client";

import { useCart } from "../context/CartProvider";
import Icon from "../ui/icon";
import CircleIcon from "../ui/icon/CircleIcon";

const CartButton = () => {
  const { toggleCart } = useCart();

  return (
    <CircleIcon
      onClick={toggleCart}
      className="group p-2 duration-200 ease-in-out hover:scale-105 focus-visible:scale-105"
    >
      <Icon
        className="text-cosmic-white-1/80 transition-colors duration-300 group-hover:text-cosmic-white-1 group-focus-visible:text-cosmic-white-1"
        name="basket"
        alt="Open shopping cart"
        size={22}
      />
    </CircleIcon>
  );
};

export default CartButton;
