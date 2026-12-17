import { cn } from "@/lib/utils";
import type { ProductBadge } from "@/types/product";
import BenefitIconFrame from "./BenefitIconFrame";

type BadgesProps = {
  badges?: ProductBadge[];
  label?: string;
  className?: string;
};

const Badges = ({
  badges,
  label = "Product badges",
  className,
}: BadgesProps) => {
  if (!badges?.length) return null;

  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {badges.map((badge) => (
        <li key={`${badge.variant}-${badge.label}`}>
          <BenefitIconFrame
            borderWidth={3}
            className="rounded-lg bg-cosmic-black-2/85 px-3 py-2 font-expletus text-[10px] font-semibold tracking-wider text-cosmic-white-1 uppercase"
          >
            {badge.label}
          </BenefitIconFrame>
        </li>
      ))}
    </ul>
  );
};

export default Badges;
