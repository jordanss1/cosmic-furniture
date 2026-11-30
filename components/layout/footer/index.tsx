import Separator from "@/components/ui/Separator";
import CompanyLogo from "../../ui/CompanyLogo";
import NewsLetterForm from "./NewsLetterForm";
import Socials from "./Socials";
import LinkGroup from "@/components/ui/LinkGroup";

const Footer = () => {
  return (
    <footer className="bg-linear-to-r from-black to-[#0b0b0b] w-full">
      <div className="container-site mx-auto md:py-14 py-10 grid lg:gap-20 gap-14 xl:gap-32 grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] w-full">
        <div className="">
          <div className="lg:max-w-md w-full flex-col flex gap-8">
            <CompanyLogo className="h-12" loading="lazy" />
            <p className="body">
              Cosmic Furniture is a fictional brand created for demonstration
              and design purposes. All products, names, trademarks and company
              information shown are fictional.
            </p>
            <div className="lg:max-w-sm flex flex-col gap-8 w-full justify-center">
              <NewsLetterForm />
              <Separator />
            </div>
            <div className="lg:flex flex-col gap-3 w-full justify-center hidden">
              <span className="eyebrow">Follow us:</span>
              <Socials />
            </div>
          </div>
        </div>

        {/* 2nd col */}
        <nav
          aria-label="Footer navigation"
          className="grid xl:grid-cols-4 lg:grid-cols-2 md:grid-cols-4 grid-cols-2 md:gap-14 sm:gap-10 gap-14  lg:justify-self-center lg:justify-items-end w-full "
        >
          {footerLinks.slice(0, 2).map(({ title, links }) => (
            <LinkGroup
              className="w-full lg:max-w-40 md:max-w-none sm:max-w-40 max-w-28 xs:even:justify-self-auto even:justify-self-end"
              key={title}
              title={title}
              links={links}
            />
          ))}

          {footerLinks.slice(2, 4).map(({ title, links }) => (
            <LinkGroup
              className="w-full lg:max-w-40 md:max-w-none sm:max-w-40 max-w-28 xs:even:justify-self-auto even:justify-self-end"
              key={title}
              title={title}
              links={links}
            />
          ))}
        </nav>
        <div className="lg:hidden flex-col gap-3 w-full justify-center flex">
          <span className="eyebrow">Follow us:</span>
          <Socials />
        </div>
      </div>
    </footer>
  );
};

export default Footer;

const footerLinks = [
  {
    title: "Shop",
    links: [
      { label: "Chairs", href: "/chairs" },
      { label: "Sofas", href: "/sofas" },
      { label: "Beds", href: "/beds" },
      {
        label: "NovaFloat II Collection",
        href: "/beds?collection=novafloat-ii",
      },
      { label: "StarThrone Nova", href: "/starthrone-nova" },
      { label: "Celestia Float", href: "/celestia-float" },
      { label: "Celestia Dreammax", href: "/celestia-dreammax" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Returns & Refunds", href: "/" },
      { label: "About Us", href: "/" },
      { label: "Delivery", href: "/" },
      { label: "Contact Us", href: "/" },
      { label: "Warranty", href: "/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Discounts", href: "/" },
      { label: "Referrals", href: "/" },
      { label: "NeutronWeave Upholstery", href: "/" },
      { label: "StarPhase Fabric", href: "/" },
      { label: "Reviews", href: "/" },
    ],
  },
  {
    title: "Info",
    links: [
      { label: "+44-555-5555", href: "/" },
      {
        label: "Email us",
        href: "/",
      },
    ],
  },
];
