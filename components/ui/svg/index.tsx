import EllipseSvg from "./EllipseSvg";

export type SvgName = "ellipse";

export type SvgProps = {
  name: SvgName;
  className?: string;
  alt?: string;
};

const Svg = (props: SvgProps) => {
  switch (props.name) {
    case "ellipse":
      return <EllipseSvg {...props} />;

    default:
      return null;
  }
};

export default Svg;
