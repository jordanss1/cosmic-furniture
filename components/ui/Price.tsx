import Image from "next/image";
import { formatPrice } from "@/lib/price";

type PriceSize = "sm" | "lg";

type PriceProps = {
  price: string | number;
  size?: PriceSize;
};

const Price = ({ price = "lg", size }: PriceProps) => {
  const isSmall = size === "sm";

  const formattedPrice = formatPrice(price);
  return (
    <div role="group" className="flex items-center gap-1">
      <Image
        className={isSmall ? "size-4" : "size-5"}
        width={408}
        height={406}
        alt="Galactic currency"
        aria-label="Galactic currency"
        src={`${process.env.NEXT_PUBLIC_MEDIA_URL}/logos/currency.webp`}
      />
      <span
        aria-label={`${formattedPrice} in galactic currency`}
        className={isSmall ? "price" : "price-lg"}
      >
        {formattedPrice}
      </span>
    </div>
  );
};

export default Price;
