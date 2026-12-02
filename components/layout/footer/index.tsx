import Separator from "@/components/ui/Separator";
import CompanyLogo from "../../ui/CompanyLogo";
import NewsLetterForm from "./NewsLetterForm";
import Socials from "./Socials";
import LinkGroup from "@/components/ui/LinkGroup";

const Footer = () => {
  return (
    <footer className="black-gradient-1 w-full">
      <div className="container-site mx-auto grid w-full grid-cols-1 gap-14 py-10 md:py-14 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-20 xl:gap-32 ">
        <div className="">
          <div className="flex w-full flex-col gap-8 lg:max-w-md">
            <CompanyLogo className="h-12" loading="lazy" />
            <p className="body">
              Cosmic Furniture is a fictional brand created for demonstration
              and design purposes. All products, names, trademarks and company
              information shown are fictional.
            </p>
            <div className="flex w-full flex-col justify-center gap-8 lg:max-w-sm">
              <NewsLetterForm />
              <Separator />
            </div>
            <div className="hidden w-full flex-col justify-center gap-3 lg:flex">
              <span className="eyebrow">Follow us:</span>
              <Socials />
            </div>
          </div>
        </div>

        {/* 2nd col */}
        <nav
          aria-label="Footer navigation"
          className="grid w-full grid-cols-2 gap-14 sm:gap-10 md:grid-cols-4 md:gap-14 lg:grid-cols-2 lg:justify-items-end lg:justify-self-center xl:grid-cols-4"
        >
          {footerLinks.slice(0, 2).map(({ title, links }) => (
            <LinkGroup
              className="w-full max-w-28 even:justify-self-end xs:even:justify-self-auto sm:max-w-40 md:max-w-none lg:max-w-40"
              key={title}
              title={title}
              links={links}
            />
          ))}

          {footerLinks.slice(2, 4).map(({ title, links }) => (
            <LinkGroup
              className="w-full max-w-28 even:justify-self-end xs:even:justify-self-auto sm:max-w-40 md:max-w-none lg:max-w-40"
              key={title}
              title={title}
              links={links}
            />
          ))}
        </nav>
        <div className="flex w-full flex-col justify-center gap-3 lg:hidden">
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
