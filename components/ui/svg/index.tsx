import type { MotionProps, SVGMotionProps } from "motion/react";
import CheckSvg from "./Check";
import EllipseSvg from "./EllipseSvg";
import LoopergroupSvg from "./LoopergroupSvg";
import ColorCrazeSvg from "./ColorCrazeSvg";

export type SvgName = "ellipse" | "check" | "loopergroup" | "seven";

export type SvgBaseProps = {
  className?: string;
  alt?: string;
};

export type EllipseSvgProps = SvgBaseProps & {
  svgProps?: SVGMotionProps<SVGSVGElement>;
  fillProps?: SVGMotionProps<SVGEllipseElement>;
  borderProps?: SVGMotionProps<SVGEllipseElement>;
};

export type CheckSvgProps = SvgBaseProps & {
  svgProps?: SVGMotionProps<SVGSVGElement>;
  pathProps?: SVGMotionProps<SVGPathElement>;
};

export type LoopergroupSvgProps = SvgBaseProps & {
  /** Color at the start of each gradient stroke. */
  startColor?: string;
  /** Color at the end of each gradient stroke. */
  endColor?: string;
  /** Stroke width for every loop layer. */
  strokeWidth?: number;
  svgProps?: SVGMotionProps<SVGSVGElement>;
  /** Motion props applied to every stroked loop layer. */
  layerProps?: MotionProps;
};

export type ColorCrazeSvgProps = SvgBaseProps & {
  svgProps?: SVGMotionProps<SVGSVGElement>;
  /** Motion props applied to every blurred artwork layer. */
  layerProps?: MotionProps;
};

export type SvgProps =
  | ({ name: "ellipse" } & EllipseSvgProps)
  | ({ name: "check" } & CheckSvgProps)
  | ({ name: "loopergroup" } & LoopergroupSvgProps)
  | ({ name: "seven" } & ColorCrazeSvgProps);

const Svg = (props: SvgProps) => {
  switch (props.name) {
    case "ellipse":
      return <EllipseSvg {...props} />;
    case "check":
      return <CheckSvg {...props} />;
    case "loopergroup":
      return <LoopergroupSvg {...props} />;
    case "seven":
      return <ColorCrazeSvg {...props} />;
    default:
      return null;
  }
};

export default Svg;
