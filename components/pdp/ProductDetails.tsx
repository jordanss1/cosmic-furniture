"use client";

import { useState } from "react";
import type { PDPProduct } from "@/types/product";
import Badges from "../ui/Badges";
import Button from "../ui/Button";
import Price from "../ui/Price";
import QuantityStepper from "../ui/QuantityStepper";
import Separator from "../ui/Separator";
import ProductBenefits from "./ProductBenefits";

type ProductDetailsProps = Pick<
  PDPProduct,
  "name" | "eyebrow" | "longDescription" | "price" | "benefits" | "badges"
>;

const ProductDetails = ({
  name,
  eyebrow,
  longDescription,
  price,
  benefits,
  badges,
}: ProductDetailsProps) => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="w-full lg:w-[clamp(23rem,35%,29rem)] lg:max-w-116 lg:min-w-92 lg:flex-none">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col">
          <Badges badges={badges} className="mb-5" />
          <div className="mb-6">
            <span className="pre-heading-product">{eyebrow}</span>
            <h1 id="product-heading" className="h4-medium font-sans">
              {name}
            </h1>
          </div>
          <p className="body mb-4">{longDescription}</p>
          <div className="mb-5">
            <Price price={price} />
          </div>
          <div className="flex gap-4">
            <QuantityStepper
              value={quantity}
              label={name}
              onChange={(value) => setQuantity(value)}
            />
            <Button
              className="w-full"
              borderWidth={3}
              animatedBorder
              variant="primary"
              aria-label={`Add ${name} to cart`}
            >
              Add to Cart
            </Button>
          </div>
        </div>
        <Separator />
        <div className="flex flex-col gap-4">
          <h2 className="eyebrow mb-4 normal-case">The Finer Details</h2>
          <ProductBenefits benefits={benefits} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
