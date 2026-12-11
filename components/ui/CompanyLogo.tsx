import Image from "next/image";
import AppLink from "@/components/ui/AppLink";
import { cn } from "@/lib/utils";

type CompanyLogoProps = {
  className?: string;
  loading?: "eager" | "lazy" | undefined;
};

const CompanyLogo = ({ className, loading }: CompanyLogoProps) => {
  const _loading = loading || "eager";

  return (
    <AppLink className="w-fit" href="/">
      <Image
        className={cn(`h-10 w-auto cursor-pointer`, className)}
        src={`${process.env.NEXT_PUBLIC_MEDIA_PUBLIC_URL}/logos/company-logo.svg`}
        alt="Cosmic Furniture - home"
        width={111}
        height={31}
        loading={_loading}
      />
    </AppLink>
  );
};

export default CompanyLogo;
