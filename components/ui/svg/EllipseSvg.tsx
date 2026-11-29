import * as motion from "motion/react-client";
import type { CSSProperties } from "react";
import type { SvgProps } from "./index";

type EllipseSvgProps = SvgProps & {
  name: "ellipse";
  styles?: {
    svg?: CSSProperties;
    fill?: CSSProperties;
    border?: CSSProperties;
  };
};

const EllipseSvg = ({ className, alt = "", styles }: EllipseSvgProps) => {
  return (
    <motion.svg
      viewBox="0 0 1440 438"
      className={className}
      preserveAspectRatio="none"
      fill="none"
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      // style={{
      //   background:
      //     "linear-gradient(to bottom,rgba(10, 204, 230, 0.06) 0%,rgba(0,0,0));",
      // }}
    >
      <motion.ellipse
        cx="720"
        cy="219"
        rx="923"
        ry="219"
        fill="url(#paint0_linear_39_72)"
        fillOpacity="0.39"
      />
      <mask id="stroke0_39_72" fill="white">
        <path d="M1643 219C1643 339.95 1229.76 438 720 438C210.241 438 -203 339.95 -203 219C-203 98.0496 210.241 0 720 0C1229.76 0 1643 98.0496 1643 219Z" />
      </mask>
      <motion.ellipse
        cx="720"
        cy="219"
        rx="923"
        ry="219"
        strokeWidth="var(--ellipse-stroke-width, 128)"
        stroke="url(#paint1_linear_39_72)"
        mask="url(#stroke0_39_72)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_39_72"
          x1="720"
          y1="0"
          x2="720"
          y2="438"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.0192308" stopColor="#0A83BB" stopOpacity="0.15" />
          <stop offset="0.265955" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_39_72"
          x1="-203"
          y1="219"
          x2="1643"
          y2="219"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.168269" stopColor="#9A3AE0" stopOpacity="0.5" />
          <stop offset="0.841346" stopColor="#09C4E1" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
};

export default EllipseSvg;
