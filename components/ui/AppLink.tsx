import { cn } from "@/lib/utils";
import Link from "next/link";
import { ComponentProps } from "react";

type AppLinkProps = ComponentProps<typeof Link>;

const AppLink = ({ href, className, children, ...props }: AppLinkProps) => (
  <Link className={cn("link", className)} href={href} {...props}>
    {children}
  </Link>
);

export default AppLink;
