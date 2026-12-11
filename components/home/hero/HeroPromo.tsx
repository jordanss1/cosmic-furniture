import { BenefitIconName } from "@/components/ui/BenefitIconList";
import PromoChair from "./PromoChair";

const HeroPromo = () => {
  const benefits: BenefitIconName[] = ["aeromesh", "bouncecore"];

  return (
    <div
      role="group"
      aria-label="Featured chairs"
      className="relative mx-auto min-h-232 w-full max-w-204 flex-1 sm:min-h-224 md:min-h-204 lg:min-h-204 lg:max-w-240 xl:min-h-204 xl:max-w-287 2xl:min-h-192"
    >
      <PromoChair name="starsoft" />
      <PromoChair name="starthrone-elite" />
      <PromoChair name="starthrone" />
    </div>
  );
};

export default HeroPromo;
