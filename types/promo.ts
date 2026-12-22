export type PromoChairName =
  "starsoft" | "starthrone-elite" | "starthrone-nova";

export type PromoRimCustom = {
  delay: number;
  duration: number;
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
  description: string;
};
