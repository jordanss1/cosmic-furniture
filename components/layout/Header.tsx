import Image from "next/image";
import Icon from "../ui/Icon";
import AppLink from "../AppLink";
import CircleIcon from "../ui/CircleIcon";

const Header = () => {
  return (
    <header className="h-32 flex items-center w-full bg-transparent fixed top-0 left-0 z-50 justify-center">
      <div className="container-site flex justify-between items-center">
        <CircleIcon className="md:hidden p-2 hover:scale-105 focus-visible:scale-105 duration-200 ease-in-out group">
          <Icon
            className="text-cosmic-white-1/80 group-hover:text-cosmic-white-1 group-focus-visible:text-cosmic-white-1 transition-colors  duration-300"
            name="hamburger"
            alt="Mobile menu button"
            size={22}
          />
        </CircleIcon>
        <AppLink href="/">
          <Image
            className="h-8 w-auto cursor-pointer"
            src={`${process.env.MEDIA_PUBLIC_URL}/logos/company-logo.svg`}
            alt="Cosmic Furniture - home"
            width={111}
            height={31}
            loading="eager"
          />
        </AppLink>
        <NavLinks />
        <CircleIcon className="p-2 hover:scale-105 focus-visible:scale-105 duration-200 ease-in-out group">
          <Icon
            className="text-cosmic-white-1/80 group-hover:text-cosmic-white-1 group-focus-visible:text-cosmic-white-1 transition-colors  duration-300"
            name="basket"
            alt="Open shopping cart"
            size={22}
          />
        </CircleIcon>
      </div>
    </header>
  );
};

const NavLinks = () => {
  return (
    <nav className="md:block hidden" aria-label="Primary navigation">
      <ul className="flex gap-12 font-sans  *:cursor-pointer">
        <li className="flex items-end-safe gap-0.5 group">
          <AppLink
            className="group-hover:*:text-cosmic-blue-1 group-focus-visible:text-cosmic-blue-1 flex gap-0.5 items-end"
            text="All furniture"
            href="/all-furniture"
          >
            <Icon
              className="relative bottom-0.5 link"
              name="chevron-down"
              alt=""
              size={12}
            />
          </AppLink>
        </li>
        <li>
          <AppLink href="/chairs" text="Chairs" />
        </li>
        <li>
          <AppLink href="/sofas" text="Sofas" />
        </li>
        <li>
          <AppLink href="/beds" text="Beds" />
        </li>
      </ul>
    </nav>
  );
};

export default Header;
