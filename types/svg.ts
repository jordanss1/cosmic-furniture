export type SvgName = "ellipse" | "check" | "loopergroup" | "seven";

export type LooperShape =
  | {
      type: "path";
      d: string;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
    }
  | {
      type: "ellipse";
      cx: number;
      cy: number;
      rx: number;
      ry: number;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
    };
