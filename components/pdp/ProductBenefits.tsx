import Image from "next/image";
import Icon from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { PDPProductBenefit } from "@/types/product";

type ProductBenefitsProps = {
  benefits: PDPProductBenefit[];
  className?: string;
};

const BenefitVisual = ({ visual }: { visual: PDPProductBenefit["visual"] }) => (
  <span
    aria-hidden="true"
    className="flex size-8 shrink-0 items-center justify-center text-cosmic-white-1"
  >
    {visual.type === "svg" ? (
      <Icon name={visual.name} size={28} />
    ) : (
      <Image
        src={visual.src}
        alt=""
        width={36}
        height={36}
        className="size-full object-contain"
      />
    )}
  </span>
);

const ProductBenefits = ({ benefits, className }: ProductBenefitsProps) => {
  if (benefits.length === 0) return null;

  return (
    <ul
      role="list"
      aria-label="Product benefits"
      className={cn("flex flex-col gap-6", className)}
    >
      {benefits.map((benefit) => (
        <li key={benefit.title} className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <BenefitVisual visual={benefit.visual} />
            <h3 className="body font-semibold">{benefit.title}</h3>
          </div>
          <p className="body text-cosmic-white-2">{benefit.description}</p>
        </li>
      ))}
    </ul>
  );
};

export default ProductBenefits;
