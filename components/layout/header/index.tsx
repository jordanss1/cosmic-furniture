import CompanyLogo from "../../ui/CompanyLogo";
import CartButton from "@/components/cart/CartButton";
import HeaderClient from "./HeaderClient";
import HeaderLogo from "./HeaderLogo";
import NavLinks from "./NavLinks";
import MenuButton from "./MenuButton";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 z-50 flex w-full items-center justify-center">
      <HeaderClient>
        <MenuButton />
        <HeaderLogo>
          <CompanyLogo />
        </HeaderLogo>
        <NavLinks />
        <CartButton />
      </HeaderClient>
    </header>
  );
};

export default Header;
