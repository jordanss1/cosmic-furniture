import type {
  PDPPromo,
  Product,
  ProductImage,
  ProductImages,
} from "@/types/product";

const starthroneImages: ProductImage[] = [
  {
    wide: "/chairs/starthrone-elite/1.webp",
    tall: "/chairs/starthrone-elite/1-tall.webp",
  },
  {
    wide: "/chairs/starthrone-elite/2.webp",
    tall: "/chairs/starthrone-elite/2-tall.webp",
  },
  {
    wide: "/chairs/starthrone-elite/3.webp",
    tall: "/chairs/starthrone-elite/3-tall.webp",
  },
  {
    wide: "/chairs/starthrone-elite/4.webp",
    tall: "/chairs/starthrone-elite/4-tall.webp",
  },
  {
    wide: "/chairs/starthrone-elite/5.webp",
    tall: "/chairs/starthrone-elite/5-tall.webp",
  },
  {
    wide: "/chairs/starthrone-elite/6.webp",
    tall: "/chairs/starthrone-elite/6-tall.webp",
  },
];

const starthroneProductImages: ProductImages = {
  defaultImage: starthroneImages[0],
  images: starthroneImages,
};

export const mockProduct: Product = {
  id: 1,
  name: "StarThrone Elite",
  slug: "/starthrone-elite",
  model: { id: 1, name: "starthrone", label: "StarThrone" },
  features: [
    {
      id: 2,
      name: "cloudcore-suspension",
      label: "CloudCore Suspension",
      image: "/logos/cloudcore-suspension/cloudcore-suspension1.webp",
    },
    {
      id: 1,
      name: "aeromesh",
      label: "AeroMesh",
      image: "/logos/aeromesh/aeromesh.webp",
    },
    {
      id: 11,
      name: "neutron-weave",
      label: "NeutronWeave",
      image: "/logos/neutron-weave/neutron-weave.webp",
    },
  ],
  eyebrow: "COMMAND SEATING",
  shortDescription:
    "Adaptive upholstery and a responsive balancing core create a weightless recline.",
  longDescription:
    "Adaptive upholstery and a responsive balancing core create a weightless recline, delivering an immersive seating experience inspired by luxury spacecraft lounges. A reactive frame responds to movement and ambient light, giving this sculptural statement piece a commanding presence in any interior.",
  price: 9800,
  promo: {
    model: "starthrone",
    heading: "Distinctive design, exceptional comfort and effortless movement",
    eyebrow: "Meet StarThrone",
    image: "/chairs/promo.webp",
  },
  categories: [
    {
      id: 1,
      name: "chairs",
      slug: "chairs",
    },
  ],
  badges: [{ label: "new", variant: "new" }],
  benefits: [
    {
      title: "All-season comfort",
      description:
        "Feels cool in summer, warm in winter, and impossibly soft all year round with temperature-adaptive NeutronWeave™ upholstery.",
      visual: {
        type: "image",
        src: "/logos/neutron-weave/neutron-weave.webp",
      },
    },
    {
      title: "Adaptive ergonomic support",
      description:
        "OrbitTilt Balance™ responds naturally to posture changes, keeping every position balanced and supported.",
      visual: {
        type: "image",
        src: "/logos/orbittilt-balance/orbittilt4.webp",
      },
    },
    {
      title: "Reactive ambient lighting",
      description:
        "HaloPulse Frame™ creates a cinematic atmosphere around the chair, making it feel alive within the room.",
      visual: {
        type: "image",
        src: "/logos/halopulse/halopulse1.webp",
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
  images: starthroneProductImages,
  videos: [{ src: "/chairs/starthrone-elite/videos/1.mp4" }],
  metaTitle: "StarThrone Elite | Designer Premium Chair",
  metaDescription:
    "Discover StarThrone Elite, a statement chair featuring adaptive NeutronWeave upholstery, OrbitTilt Balance support and reactive HaloPulse lighting.",
  ogImage: "/chairs/starthrone-elite/1.webp",
  unitsSold: 17596,
};

export const pdpPromos: PDPPromo[] = [
  {
    model: "starthrone",
    heading: "Distinctive design, exceptional comfort and effortless movement",
    eyebrow: "Meet StarThrone",
    image: "/chairs/promo.webp",
  },
];
