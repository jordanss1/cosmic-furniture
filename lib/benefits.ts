import type { BenefitValueName } from "@/types/benefit";

export const benefitImages = {
  aeromesh: "aeromesh.webp",
  "cloudcore-suspension": "cloudcore-suspension1.webp",
  halopulse: "halopulse1.webp",
  "mood-glow": "moodglow-frame1.webp",
  "orbittilt-balance": "orbittilt4.webp",
  bouncecore: "bouncecore.webp",
  gravitynest: "gravitynest.webp",
  lunasync: "lunasync.webp",
  "neutron-weave": "neutron-weave.webp",
  "starphase-cooling": "starphase2.webp",
} as const satisfies Record<BenefitValueName, string>;

export const benefitNames = Object.keys(benefitImages) as BenefitValueName[];
