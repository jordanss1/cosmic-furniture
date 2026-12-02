import Icon from "../../ui/icon";
import AppLink from "@/components/ui/AppLink";
import CircleIcon from "../../ui/icon/CircleIcon";
import CompanyLogo from "../../ui/CompanyLogo";
import CartButton from "@/components/cart/CartButton";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 z-50 flex h-32 w-full items-center justify-center bg-transparent">
      <div className="container-site flex items-center justify-between">
        <CircleIcon className="group p-2 duration-200 ease-in-out hover:scale-105 focus-visible:scale-105 md:hidden">
          <Icon
            className="text-cosmic-white-1/80 transition-colors duration-300 group-hover:text-cosmic-white-1 group-focus-visible:text-cosmic-white-1"
            name="hamburger"
            alt="Mobile menu button"
            size={22}
          />
        </CircleIcon>
        <CompanyLogo />
        <NavLinks />
        <CartButton />
      </div>
    </header>
  );
};

const NavLinks = () => {
  return (
    <nav className="hidden md:block" aria-label="Primary navigation">
      <ul className="flex gap-12 font-sans *:cursor-pointer">
        <li className="group flex items-end-safe gap-0.5">
          <AppLink
            className="flex items-end gap-0.5 group-hover:*:text-cosmic-blue-1 group-focus-visible:text-cosmic-blue-1"
            href="/all-furniture"
          >
            All furniture
            <Icon
              className="link relative bottom-0.5"
              name="chevron-down"
              alt=""
              size={12}
            />
          </AppLink>
        </li>
        <li>
          <AppLink href="/chairs">Chairs</AppLink>
        </li>
        <li>
          <AppLink href="/sofas">Sofas</AppLink>
        </li>
        <li>
          <AppLink href="/beds">Beds</AppLink>
        </li>
      </ul>
    </nav>
  );
};

export default Header;
