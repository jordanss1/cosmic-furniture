import CompanyLogo from "../../ui/CompanyLogo";
import CartButton from "@/components/cart/CartButton";
import HeaderClient from "./HeaderClient";
import HeaderLogo from "./HeaderLogo";
import MenuButton from "./MenuButton";
import Menu from "./Menu";
import MenuSkeleton from "./MenuSkeleton";
import { Suspense } from "react";
import NavLinks from "./NavLinks";
import NavLinksSkeleton from "./NavLinksSkeleton";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 z-150 w-full">
      <HeaderClient
        menu={
          <Suspense fallback={<MenuSkeleton />}>
            <Menu />
          </Suspense>
        }
      >
        <MenuButton />
        <HeaderLogo>
          <CompanyLogo />
        </HeaderLogo>
        <Suspense fallback={<NavLinksSkeleton />}>
          <NavLinks />
        </Suspense>
        <CartButton />
      </HeaderClient>
    </header>
  );
};

export default Header;
