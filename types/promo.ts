export type PromoChairName = "starsoft" | "starthrone-elite" | "starthrone";

export type PromoRimCustom = {
  delay: number;
  duration: number;
};

export type PromoChairProduct = {
  eyebrow: string;
  name: string;
  description: string;
  price: string | number;
  href: string;
};

export type PromoChairConfig = {
  image: string;
  mobileImage?: string;
  wrapperClassName: string;
  shadowClassName: string;
  transform: string;
  imageClassName: string;
  shineClassName?: string;
  shineDelay: number;
  shineDuration: number;
  product: PromoChairProduct;
};
