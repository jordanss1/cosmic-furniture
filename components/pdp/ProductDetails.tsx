"use client";

import { useState } from "react";
import type { PDPProduct } from "@/types/product";
import Badges from "../ui/Badges";
import Button from "../ui/Button";
import Price from "../ui/Price";
import QuantityStepper from "../ui/QuantityStepper";
import Separator from "../ui/Separator";
import Spinner from "../ui/Spinner";
import ProductBenefits from "./ProductBenefits";
import { useCart } from "../context/CartProvider";
import { useError } from "../context/ErrorProvider";

type ProductDetailsProps = Pick<
  PDPProduct,
  | "name"
  | "eyebrow"
  | "longDescription"
  | "price"
  | "benefits"
  | "badges"
  | "id"
  | "slug"
> & { image: string };

const ProductDetails = ({
  id,
  name,
  eyebrow,
  longDescription,
  price,
  benefits,
  badges,
  slug,
  image,
}: ProductDetailsProps) => {
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const { addToCart } = useCart();
  const { showError } = useError();
  const href = new URL(slug, process.env.NEXT_PUBLIC_MEDIA_URL).toString();

  const _price = String(price);

  const cartItem = { id: String(id), name, price: _price, image, href };

  const handleAddToCart = async () => {
    if (isAddingToCart) return;

    setIsAddingToCart(true);

    try {
      await addToCart(cartItem, quantity);
    } catch (error) {
      console.error("Failed to add item to cart", error);
      showError({
        title: "Couldn’t add to cart",
        details:
          "Something went wrong while adding this item. Please try again.",
      });
    } finally {
      setIsAddingToCart(false);
    }
  };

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
              pending={isAddingToCart}
            />
            <Button
              className="w-full disabled:cursor-wait disabled:opacity-70"
              borderWidth={3}
              animatedBorder
              variant="primary"
              onClick={() => {
                void handleAddToCart();
              }}
              disabled={isAddingToCart}
              aria-busy={isAddingToCart || undefined}
              aria-label={
                isAddingToCart
                  ? `Adding ${name} to cart`
                  : `Add ${name} to cart`
              }
            >
              {isAddingToCart ? (
                <>
                  <span className="invisible">Add to Cart</span>
                  <Spinner size={20} />
                </>
              ) : (
                "Add to Cart"
              )}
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
