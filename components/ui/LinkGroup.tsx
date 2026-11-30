import AppLink from "@/components/ui/AppLink";
import { cn } from "@/lib/utils";

type LinkGroupProps = {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
  className?: string;
};

const LinkGroup = ({ title, links, className }: LinkGroupProps) => {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <h3 className="eyebrow">{title}</h3>

      <ul className="flex flex-col gap-3">
        {links.map(({ label, href }) => (
          <li className="list-item" key={label}>
            <AppLink href={href}>{label}</AppLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LinkGroup;
