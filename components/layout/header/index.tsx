import CompanyLogo from "../../ui/CompanyLogo";
import CartButton from "@/components/cart/CartButton";
import HeaderClient from "./HeaderClient";
import HeaderLogo from "./HeaderLogo";
import NavLinks from "./NavLinks";
import MenuButton from "./MenuButton";
import Menu from "./Menu";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 z-150 w-full">
      <div className="flex w-full flex-col justify-center">
        <div className="w-full">
          <HeaderClient menu={<Menu />}>
            <MenuButton />
            <HeaderLogo>
              <CompanyLogo />
            </HeaderLogo>
            <NavLinks />
            <CartButton />
          </HeaderClient>
        </div>
      </div>
    </header>
  );
};

export default Header;
