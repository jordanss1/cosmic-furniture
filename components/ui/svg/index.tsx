import type { SVGMotionProps } from "motion/react";
import CheckSvg from "./Check";
import EllipseSvg from "./EllipseSvg";

export type SvgName = "ellipse" | "check";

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

export type SvgProps =
  | ({ name: "ellipse" } & EllipseSvgProps)
  | ({ name: "check" } & CheckSvgProps);

const Svg = (props: SvgProps) => {
  switch (props.name) {
    case "ellipse":
      return <EllipseSvg {...props} />;
    case "check":
      return <CheckSvg {...props} />;
    default:
      return null;
  }
};

export default Svg;
