import { benefitImages } from "@/lib/benefits";
import type { FabricItem } from "@/types/fabric";

const neutronBackground = `${process.env.MEDIA_URL}/logos/neutron-weave/neutron-weave2.webp`;
const starphaseBackground = `${process.env.MEDIA_URL}/logos/starphase-cooling/starphase1.webp`;
const neutronImage = `${process.env.MEDIA_URL}/logos/neutron-weave/${benefitImages["neutron-weave"]}?hi=1`;
const starphaseImage = `${process.env.MEDIA_URL}/logos/starphase-cooling/${benefitImages["starphase-cooling"]}`;

export const fabricItems: FabricItem[] = [
  {
    id: "neutron-weave",
    title: "NeutronWeave™",
    description: [
      "Discovered beneath the crystalline surface of Kepler-186f in 2067, NeutronWeave™ is an extraordinary textile unlike anything found on Earth.",
      "Feels cool in summer, warm in winter, and impossibly soft all year round. The texture adapts to body temperature so your sofa always feels “freshly fluffed.”",
    ],
    image: neutronImage,
    imageWidth: 560,
    imageHeight: 652,
    background: neutronBackground,
  },
  {
    id: "starphase-cooling",
    title: "StarPhase™",
    description: [
      "First discovered in 2087 beneath the ice fields of Europa, StarPhase™ began as a thermal fibre developed for orbital sleep pods before being adapted for life on Earth.",
      "Its cloud-like fibres respond to body heat throughout the night, staying cool, breathable and effortlessly soft while helping prevent overheating.",
    ],
    image: starphaseImage,
    imageWidth: 766,
    imageHeight: 689,
    background: starphaseBackground,
  },
];
