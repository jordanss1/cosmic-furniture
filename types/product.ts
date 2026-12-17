import { IconName } from "./icon";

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
  visual:
    | {
        type: "svg";
        name: IconName;
      }
    | {
        type: "image";
        src: string;
      };
};

export type ProductMediaItem =
  | {
      type: "image";
      src: string;
    }
  | {
      type: "video";
      src: string;
    };

export type PDPProduct = {
  name: string;
  slug: string;
  eyebrow: string;
  description: string;
  price: number;
  benefits: PDPProductBenefit[];
  images: string[];
  videos: string[];
  category: {
    name: string;
    slug: string;
  };
  badges?: ProductBadge[];
};

const imageUrlRoot = process.env.MEDIA_URL;
const videoUrlRoot = process.env.MEDIA_PUBLIC_URL;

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
  badges: [{ label: "new", variant: "new" }],
  benefits: [
    {
      title: "All-season comfort",
      description:
        "Feels cool in summer, warm in winter, and impossibly soft all year round with temperature-adaptive NeutronWeave™ upholstery.",
      visual: {
        type: "image",
        src: `${imageUrlRoot}/logos/neutron-weave/neutron-weave.webp`,
      },
    },
    {
      title: "Adaptive ergonomic support",
      description:
        "OrbitTilt Balance™ responds naturally to posture changes, keeping every position balanced and supported.",
      visual: {
        type: "image",
        src: `${imageUrlRoot}/logos/orbittilt-balance/orbittilt4.webp`,
      },
    },
    {
      title: "Reactive ambient lighting",
      description:
        "HaloPulse Frame™ creates a cinematic atmosphere around the chair, making it feel alive within the room.",
      visual: {
        type: "image",
        src: `${imageUrlRoot}/logos/halopulse/halopulse1.webp`,
      },
    },
    {
      title: "Effortless movement",
      description:
        "The chair's responsive reclining mechanism allows smooth transitions between upright sitting, reclining, and relaxed lounging positions.",
      visual: {
        type: "svg",
        name: "movement",
      },
    },
    {
      title: "Statement design",
      description:
        "A bold sculptural silhouette gives your space a distinctive futuristic presence.",
      visual: {
        type: "svg",
        name: "design",
      },
    },
  ],
  images: [
    `${imageUrlRoot}/chairs/starthrone-elite/1.webp`,
    `${imageUrlRoot}/chairs/starthrone-elite/2.webp`,
    `${imageUrlRoot}/chairs/starthrone-elite/3.webp`,
    `${imageUrlRoot}/chairs/starthrone-elite/4.webp`,
    `${imageUrlRoot}/chairs/starthrone-elite/5.webp`,
    `${imageUrlRoot}/chairs/starthrone-elite/6.webp`,
  ],
  videos: [`${videoUrlRoot}/chairs/starthrone-elite/videos/1.mp4`],
};
