import Link from "next/link";
import { Url } from "node:url";
import { ReactNode } from "react";
import Icon from "./ui/Icon";

type AppLinkProps = {
  text?: string;
  href?: string;
  className?: string;
  children?: ReactNode;
};

const AppLink = ({ text, href, className = "", children }: AppLinkProps) => {
  let classes = `link${className ? ` ${className}` : ""}`;

  return (
    <Link className={classes} href={href || ""}>
      {text}
      {children}
    </Link>
  );
};

export default AppLink;
