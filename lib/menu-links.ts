export type MenuLink = {
  label: string;
  href: string;
  image: string;
};

export type MenuGroup = {
  title: string;
  links: MenuLink[];
};

export const menuLinks: MenuGroup[] = [
  {
    title: "Sofas",
    links: [
      {
        label: "NovaFloat II Lux",
        href: "/novafloat-ii-lux",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-ii-lux/1-tall.webp`,
      },
      {
        label: "NovaFloat II",
        href: "/novafloat-ii",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-ii/1-tall.webp`,
      },
      {
        label: "NovaFloat II Soft",
        href: "/novafloat-ii-soft",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-ii-soft/1-tall.webp`,
      },
      {
        label: "NovaFloat Lux",
        href: "/novafloat-lux",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-lux/1-tall.webp`,
      },
      {
        label: "NovaFloat Plus",
        href: "/novafloat-plus",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-plus/1-tall.webp`,
      },
      {
        label: "NovaFloat Edge",
        href: "/novafloat-edge",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-edge/1-tall.webp`,
      },
      {
        label: "NovaFloat Air",
        href: "/novafloat-air",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novafloat-air/1-tall.webp`,
      },
      {
        label: "NovaSoft Core",
        href: "/novasoft-core",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novasoft-core/1-tall.webp`,
      },
      {
        label: "NovaSoft One",
        href: "/novasoft-one",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/sofas/novasoft-one/1-tall.webp`,
      },
    ],
  },
  {
    title: "Chairs",
    links: [
      {
        label: "StarThrone Elite",
        href: "/starthrone-elite",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/chairs/starthrone-elite/1-tall.webp`,
      },
      {
        label: "StarThrone",
        href: "/starthrone",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/chairs/starthrone/1-tall.webp`,
      },
      {
        label: "StarSoft",
        href: "/starsoft",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/chairs/starsoft/1-tall.webp`,
      },
    ],
  },
  {
    title: "Beds",
    links: [
      {
        label: "Celestia Dreammax",
        href: "/celestia-dreammax",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/beds/celestia-dreammax/1-tall.webp`,
      },
      {
        label: "Celestia Float",
        href: "/celestia-float",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/beds/celestia-float/1-tall.webp`,
      },
      {
        label: "Celestia Soft",
        href: "/celestia-soft",
        image: `${process.env.NEXT_PUBLIC_MEDIA_URL}/beds/celestia-soft/1-tall.webp`,
      },
    ],
  },
];
