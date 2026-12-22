import CompanyLogo from "../../ui/CompanyLogo";
import CartButton from "@/components/cart/CartButton";
import HeaderClient from "./HeaderClient";
import HeaderLogo from "./HeaderLogo";
import MenuButton from "./MenuButton";
import MenuAsync from "./MenuAsync";
import MenuSkeleton from "./MenuSkeleton";
import { Suspense } from "react";
import NavLinksAsync from "./NavLinksAsync";
import NavLinksSkeleton from "./NavLinksSkeleton";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 z-150 w-full">
      <HeaderClient
        menu={
          <Suspense fallback={<MenuSkeleton />}>
            <MenuAsync />
          </Suspense>
        }
      >
        <MenuButton />
        <HeaderLogo>
          <CompanyLogo />
        </HeaderLogo>
        <Suspense fallback={<NavLinksSkeleton />}>
          <NavLinksAsync />
        </Suspense>
        <CartButton />
      </HeaderClient>
    </header>
  );
};

export default Header;
