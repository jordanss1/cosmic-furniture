import type { IconName } from "../icon";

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
