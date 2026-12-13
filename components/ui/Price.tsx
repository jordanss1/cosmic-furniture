import Image from "next/image";
import { formatPrice } from "@/lib/price";
import type { PriceSize } from "@/types/price";

type PriceProps = {
  price: string | number;
  size?: PriceSize;
};

const Price = ({ price, size = "lg" }: PriceProps) => {
  const isSmall = size === "sm";

  const formattedPrice = formatPrice(price);
  return (
    <div
      role="group"
      aria-label={`Price: ${formattedPrice} in galactic currency`}
      className="flex items-center gap-1"
    >
      <Image
        className={isSmall ? "size-4" : "size-5"}
        width={408}
        height={406}
        alt=""
        aria-hidden="true"
        src={`${process.env.NEXT_PUBLIC_MEDIA_URL}/logos/currency.webp`}
      />
      <span aria-hidden="true" className={isSmall ? "price" : "price-lg"}>
        {formattedPrice}
      </span>
    </div>
  );
};

export default Price;
