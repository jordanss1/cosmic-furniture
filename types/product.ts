export type ProductCategory = "bed" | "sofa" | "chair";

export type ProductCategoryFilter = ProductCategory | "all";

export type ProductBadge = {
  label: string;
  variant: "new" | "bestseller" | "sale";
};

export type PLPProduct = {
  image: string;
  name: string;
  description: string;
  price: string | number;
  category: ProductCategory;
  href: string;
  badges?: ProductBadge[];
};

export type PDPProductBenefit = {
  title: string;
  description: string;
};

export type PDPProduct = {
  name: string;
  slug: string;
  eyebrow: string;
  description: string;
  price: number;
  benefits: PDPProductBenefit[];
  images: string[];
  category: {
    name: string;
    slug: string;
  };
};

export const mockProduct: PDPProduct = {
  name: "StarThrone Elite",
  slug: "starthrone-elite",
  eyebrow: "COMMAND SEATING",
  description:
    "Adaptive upholstery and a responsive balancing core create a weightless recline, delivering an immersive seating experience inspired by luxury spacecraft lounges. A reactive frame responds to movement and ambient light, giving this sculptural statement piece a commanding presence in any interior.",
  price: 9800,
  category: {
    name: "Chairs",
    slug: "chairs",
  },
  benefits: [
    {
      title: "All-season comfort",
      description:
        "Feels cool in summer, warm in winter, and impossibly soft all year round with temperature-adaptive NeutronWeave™ upholstery.",
    },
    {
      title: "Adaptive ergonomic support",
      description:
        "OrbitTilt Balance™ responds naturally to posture changes, keeping every position balanced and supported.",
    },
    {
      title: "Reactive ambient lighting",
      description:
        "HaloPulse Frame™ creates a cinematic atmosphere around the chair, making it feel alive within the room.",
    },
    {
      title: "Effortless movement",
      description:
        "The chair's responsive reclining mechanism allows smooth transitions between upright sitting, reclining, and relaxed lounging positions.",
    },
    {
      title: "Statement design",
      description:
        "A bold sculptural silhouette gives your space a distinctive futuristic presence.",
    },
  ],
  images: [
    "https://example.com/products/starthrone-elite-1.webp",
    "https://example.com/products/starthrone-elite-2.webp",
    "https://example.com/products/starthrone-elite-3.webp",
    "https://example.com/products/starthrone-elite-4.webp",
    "https://example.com/products/starthrone-elite-5.webp",
    "https://example.com/products/starthrone-elite-6.webp",
  ],
};
