"use client";

import { useId } from "react";
import type { SVGMotionProps } from "motion/react";
import * as motion from "motion/react-client";
import type { IconName } from "@/types/icon";

export type IconProps = SVGMotionProps<SVGSVGElement> & {
  name: IconName;
  alt?: string;
  size?: number;
  className?: string;
  fill?: string;
};

const getIconDimensions = (viewBox: string, size: number) => {
  const [, , viewBoxWidth, viewBoxHeight] = viewBox
    .trim()
    .split(/[\s,]+/)
    .map(Number);

  if (!viewBoxWidth || !viewBoxHeight) {
    return { width: size, height: size };
  }

  const aspectRatio = viewBoxWidth / viewBoxHeight;

  return aspectRatio >= 1
    ? { width: size, height: size / aspectRatio }
    : { width: size * aspectRatio, height: size };
};

const Icon = ({
  name,
  alt = "",
  size = 24,
  className,
  fill = "none",
  strokeWidth,
  ...motionProps
}: IconProps) => {
  const iconId = useId().replace(/:/g, "");

  const svgProps = (
    defaultAlt: string,
    viewBox: string,
    defaultStrokeWidth?: number,
  ) => {
    const label = alt ?? defaultAlt;
    const { width, height } = getIconDimensions(viewBox, size);

    return {
      ...motionProps,
      strokeWidth: strokeWidth ?? defaultStrokeWidth,
      width,
      height,
      viewBox,
      className: className,
      xmlns: "http://www.w3.org/2000/svg",
      fill,

      ...(label
        ? { role: "img" as const, "aria-label": label }
        : { "aria-hidden": true }),
    };
  };

  switch (name) {
    case "arrow-normal":
      return (
        <motion.svg {...svgProps("Arrow pointing right", "0 0 14 8")}>
          <path
            d="M0 3.68188L-8.40604e-08 4.18188L13 4.18189L13 3.68189L13 3.18189L8.40604e-08 3.18188L0 3.68188ZM13.3536 4.03544C13.5488 3.84018 13.5488 3.5236 13.3536 3.32833L10.1716 0.146353C9.97631 -0.0489097 9.65973 -0.0489097 9.46447 0.146352C9.2692 0.341615 9.2692 0.658197 9.46447 0.853459L12.2929 3.68189L9.46447 6.51031C9.2692 6.70558 9.2692 7.02216 9.46447 7.21742C9.65973 7.41268 9.97631 7.41268 10.1716 7.21742L13.3536 4.03544Z"
            fill="currentColor"
          />
        </motion.svg>
      );

    case "arrow-right":
      return (
        <motion.svg {...svgProps("Long arrow pointing right", "0 0 57 15")}>
          <g filter="url(#filter0_iii_65_92)">
            <path
              d="M1 6.36401H0V8.36401H1V7.36401V6.36401ZM1 7.36401V8.36401H56V7.36401V6.36401H1V7.36401ZM56.7071 8.07112C57.0976 7.6806 57.0976 7.04743 56.7071 6.65691L50.3431 0.292946C49.9526 -0.0975785 49.3195 -0.0975785 48.9289 0.292946C48.5384 0.68347 48.5384 1.31664 48.9289 1.70716L54.5858 7.36401L48.9289 13.0209C48.5384 13.4114 48.5384 14.0446 48.9289 14.4351C49.3195 14.8256 49.9526 14.8256 50.3431 14.4351L56.7071 8.07112Z"
              fill="currentColor"
            />
          </g>
          <defs>
            <filter
              id="filter0_iii_65_92"
              x="0"
              y="0"
              width="71.3494"
              height="29.0774"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="23.0615" />
              <feGaussianBlur stdDeviation="7.17468" />
              <feComposite
                in2="hardAlpha"
                operator="arithmetic"
                k2="-1"
                k3="1"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.612257 0 0 0 0 0.639015 0 0 0 0 0.954167 0 0 0 1 0"
              />
              <feBlend
                mode="normal"
                in2="shape"
                result="effect1_innerShadow_65_92"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dx="20.4991" dy="15.3743" />
              <feGaussianBlur stdDeviation="7.17468" />
              <feComposite
                in2="hardAlpha"
                operator="arithmetic"
                k2="-1"
                k3="1"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.469219 0 0 0 0 0.9625 0 0 0 0 0.9625 0 0 0 1 0"
              />
              <feBlend
                mode="normal"
                in2="effect1_innerShadow_65_92"
                result="effect2_innerShadow_65_92"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="8" />
              <feGaussianBlur stdDeviation="17.2" />
              <feComposite
                in2="hardAlpha"
                operator="arithmetic"
                k2="-1"
                k3="1"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.933333 0 0 0 0 0.827451 0 0 0 0 0.635294 0 0 0 1 0"
              />
              <feBlend
                mode="overlay"
                in2="effect2_innerShadow_65_92"
                result="effect3_innerShadow_65_92"
              />
            </filter>
          </defs>
        </motion.svg>
      );

    case "breadcrumb-separator":
      return (
        <motion.svg {...svgProps("Breadcrumb separator", "0 0 6 13")}>
          <line
            x1="5.11591"
            y1="0.50016"
            x2="0.500526"
            y2="11.5771"
            strokeLinecap="round"
            stroke="currentColor"
          />
        </motion.svg>
      );

    case "camera":
      return (
        <motion.svg {...svgProps("Camera", "0 0 36 30")}>
          <path
            d="M32.6667 4.61539H27L25.65 0.873627C25.5567 0.617588 25.3858 0.396271 25.1606 0.239908C24.9354 0.0835442 24.6668 -0.00024009 24.3917 5.1677e-07H11.6083C11.0458 5.1677e-07 10.5417 0.350275 10.3542 0.873627L9 4.61539H3.33333C1.49167 4.61539 0 6.09066 0 7.91209V26.7033C0 28.5247 1.49167 30 3.33333 30H32.6667C34.5083 30 36 28.5247 36 26.7033V7.91209C36 6.09066 34.5083 4.61539 32.6667 4.61539ZM18 23.4066C14.3167 23.4066 11.3333 20.456 11.3333 16.8132C11.3333 13.1703 14.3167 10.2198 18 10.2198C21.6833 10.2198 24.6667 13.1703 24.6667 16.8132C24.6667 20.456 21.6833 23.4066 18 23.4066ZM14 16.8132C14 17.8624 14.4214 18.8686 15.1716 19.6105C15.9217 20.3524 16.9391 20.7692 18 20.7692C19.0609 20.7692 20.0783 20.3524 20.8284 19.6105C21.5786 18.8686 22 17.8624 22 16.8132C22 15.764 21.5786 14.7577 20.8284 14.0158C20.0783 13.2739 19.0609 12.8571 18 12.8571C16.9391 12.8571 15.9217 13.2739 15.1716 14.0158C14.4214 14.7577 14 15.764 14 16.8132Z"
            fill="currentColor"
          />
        </motion.svg>
      );

    case "basket":
      return (
        <motion.svg {...svgProps("Shopping cart", "0 0 26 26")}>
          <path
            d="M8.12501 6.5V7.3125H5.97243C4.93243 7.3125 4.06143 8.09683 3.95201 9.13142L2.58376 22.1314C2.554 22.4145 2.58409 22.7008 2.67207 22.9715C2.76005 23.2423 2.90396 23.4915 3.09446 23.703C3.28497 23.9146 3.51781 24.0837 3.7779 24.1995C4.03798 24.3152 4.31949 24.375 4.60418 24.375H21.3958C21.6805 24.375 21.962 24.3152 22.2221 24.1995C22.4822 24.0837 22.7151 23.9146 22.9056 23.703C23.0961 23.4915 23.24 23.2423 23.328 22.9715C23.4159 22.7008 23.446 22.4145 23.4163 22.1314L22.048 9.13142C21.9955 8.63216 21.76 8.17002 21.3869 7.83414C21.0139 7.49825 20.5296 7.31243 20.0276 7.3125H17.875V6.5C17.875 5.20707 17.3614 3.96709 16.4472 3.05285C15.5329 2.13861 14.2929 1.625 13 1.625C11.7071 1.625 10.4671 2.13861 9.55287 3.05285C8.63863 3.96709 8.12501 5.20707 8.12501 6.5ZM13 3.25C12.1381 3.25 11.3114 3.59241 10.7019 4.2019C10.0924 4.8114 9.75001 5.63805 9.75001 6.5V7.3125H16.25V6.5C16.25 5.63805 15.9076 4.8114 15.2981 4.2019C14.6886 3.59241 13.862 3.25 13 3.25ZM9.75001 12.1875C9.75001 13.0495 10.0924 13.8761 10.7019 14.4856C11.3114 15.0951 12.1381 15.4375 13 15.4375C13.862 15.4375 14.6886 15.0951 15.2981 14.4856C15.9076 13.8761 16.25 13.0495 16.25 12.1875V11.375C16.25 11.1595 16.3356 10.9528 16.488 10.8005C16.6404 10.6481 16.847 10.5625 17.0625 10.5625C17.278 10.5625 17.4847 10.6481 17.637 10.8005C17.7894 10.9528 17.875 11.1595 17.875 11.375V12.1875C17.875 13.4804 17.3614 14.7204 16.4472 15.6346C15.5329 16.5489 14.2929 17.0625 13 17.0625C11.7071 17.0625 10.4671 16.5489 9.55287 15.6346C8.63863 14.7204 8.12501 13.4804 8.12501 12.1875V11.375C8.12501 11.1595 8.21061 10.9528 8.36299 10.8005C8.51536 10.6481 8.72202 10.5625 8.93751 10.5625C9.153 10.5625 9.35966 10.6481 9.51203 10.8005C9.66441 10.9528 9.75001 11.1595 9.75001 11.375V12.1875Z"
            fillRule="evenodd"
            clipRule="evenodd"
            fill="currentColor"
          />
        </motion.svg>
      );

    case "chevron-down":
      return (
        <motion.svg {...svgProps("Chevron pointing down", "0 0 11 11", 2)}>
          <path
            d="M3.20834 4.58333L5.43539 6.81037C5.45256 6.82745 5.47579 6.83703 5.50001 6.83703C5.52423 6.83703 5.54746 6.82745 5.56464 6.81037L7.79168 4.58333"
            strokeLinecap="round"
            stroke="currentColor"
          />
        </motion.svg>
      );

    case "chevron-left":
      return (
        <motion.svg {...svgProps("Chevron pointing left", "0 0 49 49", 2)}>
          <path
            d="M28.5834 14.2917L18.6629 24.2122C18.5869 24.2887 18.5442 24.3922 18.5442 24.5001C18.5442 24.608 18.5869 24.7115 18.6629 24.788L28.5834 34.7084"
            strokeLinecap="round"
            stroke="currentColor"
          />
        </motion.svg>
      );

    case "chevron-right":
      return (
        <motion.svg {...svgProps("Chevron pointing right", "0 0 29 29", 2)}>
          <path
            d="M12.0834 20.5417L17.9547 14.6705C17.9997 14.6252 18.0249 14.5639 18.0249 14.5001C18.0249 14.4362 17.9997 14.375 17.9547 14.3297L12.0834 8.45841"
            strokeLinecap="round"
            stroke="currentColor"
          />
        </motion.svg>
      );

    case "chevron-up":
      return (
        <motion.svg {...svgProps("Chevron pointing up", "0 0 11 11", 2)}>
          <path
            d="M3.2085 6.41667L5.43554 4.18963C5.45271 4.17256 5.47595 4.16297 5.50016 4.16297C5.52438 4.16297 5.54761 4.17256 5.56479 4.18963L7.79183 6.41667"
            strokeLinecap="round"
            stroke="currentColor"
          />
        </motion.svg>
      );

    case "cloud":
      return (
        <motion.svg {...svgProps("Cloud", "0 0 23 15", 1.5)}>
          <path
            opacity="0.2"
            d="M1.96994 12.2747L2.46994 12.7647C3.21821 13.4964 4.22341 13.9056 5.26994 13.9047H16.8299C17.4738 13.9058 18.1085 13.7514 18.6799 13.4547L19.1899 13.1947C19.8388 12.8563 20.3823 12.3463 20.7614 11.7204C21.1405 11.0944 21.3406 10.3765 21.3399 9.64471V9.35471C21.3408 8.54437 21.0956 7.75286 20.6366 7.085C20.1777 6.41714 19.5267 5.90441 18.7699 5.61471L18.1799 5.39471C17.9399 5.30138 17.6866 5.25471 17.4199 5.25471C16.4999 5.25471 15.6799 4.66471 15.3899 3.79471L15.2799 3.46471C15.1656 3.11434 14.9781 2.79227 14.7298 2.51987C14.4816 2.24747 14.1782 2.03097 13.8399 1.88471L12.2599 1.18471C11.5596 0.876787 10.7857 0.776143 10.0299 0.894713L9.37994 0.994713C8.38845 1.15236 7.49249 1.67709 6.86994 2.46471L6.09994 3.43471C5.70805 3.92007 5.20806 4.30705 4.63994 4.56471L3.33994 5.16471C2.37934 5.60423 1.63161 6.40588 1.25994 7.39471L1.02994 8.01471C0.759557 8.73825 0.704439 9.52459 0.871245 10.2788C1.03805 11.0329 1.41965 11.7227 1.96994 12.2647"
            fill="#EBEBEB"
          />
          <path
            d="M8.50003 6.38472C8.11505 5.82494 7.60002 5.36691 6.99913 5.04992C6.39823 4.73293 5.72941 4.56643 5.05003 4.56472M2.02003 5.88472C1.20011 6.75993 0.745769 7.91545 0.75003 9.11472M1.97003 12.3047C2.36467 12.7288 2.84091 13.0687 3.37018 13.3041C3.89945 13.5395 4.47083 13.6656 5.05003 13.6747M11.59 13.6647H8.49003M17.86 13.6647H15.06M15.73 7.33472C15.9 6.45472 15.95 5.18472 15.37 3.88472M13.29 1.50472C12.1425 0.808256 10.7702 0.582513 9.46003 0.874719M6.81003 2.36472C6.21163 2.97875 5.78118 3.73634 5.56003 4.56472M20.92 11.5347C21.6 10.3647 21.67 9.00472 21.23 7.83472M18.98 5.39472C18.4915 5.17311 17.9596 5.0635 17.4232 5.07388C16.8869 5.08426 16.3596 5.21438 15.88 5.45472"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#EBEBEB"
          />
        </motion.svg>
      );

    case "design":
      return (
        <motion.svg {...svgProps("Design", "0 0 14 14")}>
          <path
            d="M6.5 10C8.98528 10 11 7.98528 11 5.5C11 3.01472 8.98528 1 6.5 1C4.01472 1 2 3.01472 2 5.5C2 7.98528 4.01472 10 6.5 10Z"
            fill="url(#paint0_radial_234_26)"
          />
          <path
            d="M6.5 10C8.98528 10 11 7.98528 11 5.5C11 3.01472 8.98528 1 6.5 1C4.01472 1 2 3.01472 2 5.5C2 7.98528 4.01472 10 6.5 10Z"
            fill="url(#paint1_radial_234_26)"
            fillOpacity="0.6"
          />
          <path
            d="M6.5 10C8.98528 10 11 7.98528 11 5.5C11 3.01472 8.98528 1 6.5 1C4.01472 1 2 3.01472 2 5.5C2 7.98528 4.01472 10 6.5 10Z"
            fill="url(#paint2_radial_234_26)"
            fillOpacity="0.6"
          />
          <path
            d="M12 5H8C6.89543 5 6 5.89543 6 7V11C6 12.1046 6.89543 13 8 13H12C13.1046 13 14 12.1046 14 11V7C14 5.89543 13.1046 5 12 5Z"
            fill="url(#paint3_radial_234_26)"
          />
          <path
            d="M6.5 10C7.13321 10.0001 7.75931 9.86661 8.33739 9.60818C8.91546 9.34976 9.43249 8.97225 9.85468 8.50032C10.2769 8.0284 10.5947 7.47268 10.7874 6.86951C10.9801 6.26634 11.0434 5.62929 10.973 5H8C7.46957 5 6.96086 5.21071 6.58579 5.58579C6.21071 5.96086 6 6.46957 6 7V9.973C6.164 9.991 6.33067 10 6.5 10Z"
            fillRule="evenodd"
            clipRule="evenodd"
            fill="url(#paint4_linear_234_26)"
          />
          <path
            d="M6.5 10C7.13321 10.0001 7.75931 9.86661 8.33739 9.60818C8.91546 9.34976 9.43249 8.97225 9.85468 8.50032C10.2769 8.0284 10.5947 7.47268 10.7874 6.86951C10.9801 6.26634 11.0434 5.62929 10.973 5H8C7.46957 5 6.96086 5.21071 6.58579 5.58579C6.21071 5.96086 6 6.46957 6 7V9.973C6.164 9.991 6.33067 10 6.5 10Z"
            fillRule="evenodd"
            clipRule="evenodd"
            fill="url(#paint5_linear_234_26)"
          />
          <path
            d="M4 8.718C4 12.168 2.938 13.968 2 13.968C1.188 13.968 0 12.474 0 8.718C0 5.51 0.895 5 2 5C2.984 5 4 5.268 4 8.718Z"
            fill="url(#paint6_linear_234_26)"
          />
          <path
            d="M4 8.718C4 12.168 2.938 13.968 2 13.968C1.188 13.968 0 12.474 0 8.718C0 5.51 0.895 5 2 5C2.984 5 4 5.268 4 8.718Z"
            fill="url(#paint7_radial_234_26)"
            fillOpacity="0.5"
          />
          <path
            d="M4 8.718C4 12.168 2.938 13.968 2 13.968C1.188 13.968 0 12.474 0 8.718C0 5.51 0.895 5 2 5C2.984 5 4 5.268 4 8.718Z"
            fill="url(#paint8_linear_234_26)"
          />
          <path
            d="M4 8.718C4 12.168 2.938 13.968 2 13.968C1.188 13.968 0 12.474 0 8.718C0 5.51 0.895 5 2 5C2.984 5 4 5.268 4 8.718Z"
            fill="url(#paint9_radial_234_26)"
            fillOpacity="0.7"
          />
          <path
            d="M0.0458984 7.577C0.241898 5.384 1.0419 5 1.9999 5C2.8629 5 3.7499 5.206 3.9549 7.577C3.358 7.91065 2.6847 8.08363 2.0009 8.079C1.31675 8.0838 0.643094 7.91082 0.0458984 7.577Z"
            fill="white"
            fillOpacity="0.15"
          />
          <path
            d="M2.58 0.12496C2.66095 0.196088 2.71675 0.291464 2.73909 0.396879C2.76144 0.502295 2.74913 0.612108 2.704 0.70996C2.69236 0.743036 2.6866 0.777897 2.687 0.81296C2.687 0.87596 2.703 0.99596 2.854 1.14596C2.986 1.27896 3.063 1.34096 3.214 1.48796C3.344 1.61196 3.481 1.75796 3.604 1.94096C3.859 2.32396 4 2.80296 4 3.49996C4 4.96996 3.023 5.99996 2 5.99996C0.977 5.99996 0 4.96996 0 3.49996C0 2.77996 0.302 1.99296 0.689 1.39396C0.92 1.00396 1.245 0.67696 1.497 0.45696C1.64833 0.32296 1.807 0.198627 1.973 0.0839599C2.0647 0.0228365 2.17402 -0.00628107 2.28397 0.00113339C2.39392 0.00854786 2.49834 0.052079 2.581 0.12496"
            fill="url(#paint10_radial_234_26)"
          />
          <defs>
            <radialGradient
              id="paint0_radial_234_26"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(2.83636 12.2013) rotate(-78.382) scale(12.1752 12.1751)"
            >
              <stop offset="0.222" stopColor="#4E46E2" />
              <stop offset="0.578" stopColor="#625DF6" />
              <stop offset="0.955" stopColor="#E37DFF" />
            </radialGradient>
            <radialGradient
              id="paint1_radial_234_26"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(0.817567 7.86292) rotate(-17.281) scale(4.91501 6.43369)"
            >
              <stop offset="0.566" stopColor="#251FBA" />
              <stop offset="1" stopColor="#5E51E4" stopOpacity="0" />
            </radialGradient>
            <radialGradient
              id="paint2_radial_234_26"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(0.481272 4.52582) rotate(8.26) scale(4.52116 4.62151)"
            >
              <stop offset="0.566" stopColor="#251FBA" />
              <stop offset="1" stopColor="#5E51E4" stopOpacity="0" />
            </radialGradient>
            <radialGradient
              id="paint3_radial_234_26"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(7.02205 5.57106) rotate(42.462) scale(9.45903 12.8479)"
            >
              <stop stopColor="#C354FF" />
              <stop offset="0.158" stopColor="#B339F0" />
              <stop offset="0.429" stopColor="#F24A9D" />
              <stop offset="0.749" stopColor="#FF835C" />
              <stop offset="1" stopColor="#FFC470" />
            </radialGradient>
            <linearGradient
              id="paint4_linear_234_26"
              x1="10.592"
              y1="10.031"
              x2="6.523"
              y2="4.051"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.195" stopColor="#6D37CD" />
              <stop offset="0.765" stopColor="#EA71EF" />
            </linearGradient>
            <linearGradient
              id="paint5_linear_234_26"
              x1="11.453"
              y1="11.438"
              x2="4.964"
              y2="2.367"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.195" stopColor="#7631FF" />
              <stop offset="0.886" stopColor="#E63080" />
            </linearGradient>
            <linearGradient
              id="paint6_linear_234_26"
              x1="-0.937"
              y1="8.807"
              x2="3.05"
              y2="13.499"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#0FAFFF" />
              <stop offset="1" stopColor="#2764E7" />
            </linearGradient>
            <radialGradient
              id="paint7_radial_234_26"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(1.83262 4.44026) rotate(80.269) scale(8.93568 24.4811)"
            >
              <stop offset="0.5" stopColor="#DD3CE2" stopOpacity="0" />
              <stop offset="1" stopColor="#DD3CE2" />
            </radialGradient>
            <linearGradient
              id="paint8_linear_234_26"
              x1="5.5"
              y1="9.108"
              x2="-1.5"
              y2="9.108"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.307" stopColor="#0D91E1" />
              <stop offset="0.761" stopColor="#52B471" />
            </linearGradient>
            <radialGradient
              id="paint9_radial_234_26"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(0.837 5) rotate(-73.064) scale(4.61959 8.15887)"
            >
              <stop offset="0.169" stopColor="#02888D" />
              <stop offset="0.26" stopColor="#02888D" stopOpacity="0" />
            </radialGradient>
            <radialGradient
              id="paint10_radial_234_26"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(2.84877 1.96072) rotate(106.553) scale(4.56577 4.56847)"
            >
              <stop stopColor="#FF9532" />
              <stop offset="0.251" stopColor="#FF835C" />
              <stop offset="1" stopColor="#F24A9D" />
            </radialGradient>
          </defs>
        </motion.svg>
      );

    case "distinct":
      return (
        <motion.svg {...svgProps("Distinct", "0 0 22 10", 1.5)}>
          <path
            d="M0.75 4.75C0.75 5.28043 0.960714 5.78914 1.33579 6.16421C1.71086 6.53929 2.21957 6.75 2.75 6.75C3.28043 6.75 3.78914 6.53929 4.16421 6.16421C4.53929 5.78914 4.75 5.28043 4.75 4.75C4.75 4.21957 4.53929 3.71086 4.16421 3.33579C3.78914 2.96071 3.28043 2.75 2.75 2.75C2.21957 2.75 1.71086 2.96071 1.33579 3.33579C0.960714 3.71086 0.75 4.21957 0.75 4.75Z"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#EBEBEB"
          />
          <path
            d="M10.75 0.75L14.75 4.75L10.75 8.75L6.75 4.75L10.75 0.75Z"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#EBEBEB"
          />
          <path
            d="M16.75 4.75C16.75 5.28043 16.9607 5.78914 17.3358 6.16421C17.7109 6.53929 18.2196 6.75 18.75 6.75C19.2804 6.75 19.7891 6.53929 20.1642 6.16421C20.5393 5.78914 20.75 5.28043 20.75 4.75C20.75 4.21957 20.5393 3.71086 20.1642 3.33579C19.7891 2.96071 19.2804 2.75 18.75 2.75C18.2196 2.75 17.7109 2.96071 17.3358 3.33579C16.9607 3.71086 16.75 4.21957 16.75 4.75Z"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#EBEBEB"
          />
        </motion.svg>
      );

    case "facebook":
      return (
        <motion.svg {...svgProps("Facebook", "5 6 15 15")}>
          <path
            d="M5 13.5419C5 17.2712 7.70813 20.3713 11.25 21V15.5831H9.375V13.5H11.25V11.8331C11.25 9.95813 12.4581 8.91687 14.1669 8.91687C14.7081 8.91687 15.2919 9 15.8331 9.08313V11H14.875C13.9581 11 13.75 11.4581 13.75 12.0419V13.5H15.75L15.4169 15.5831H13.75V21C17.2919 20.3713 20 17.2712 20 13.5419C20 9.39375 16.625 6 12.5 6C8.375 6 5 9.39375 5 13.5419Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </motion.svg>
      );

    case "filter": {
      const clipId = `filter-clip-${iconId}`;
      const maskIds = Array.from(
        { length: 6 },
        (_, index) => `filter-mask-${index}-${iconId}`,
      );
      const maskRect = "M29.25 -3.25H-3.25V29.25H29.25V-3.25Z";
      const topKnob =
        "M11.375 7.3125C11.375 6.23506 11.803 5.20175 12.5649 4.43988C13.3267 3.67801 14.3601 3.25 15.4375 3.25C16.5149 3.25 17.5483 3.67801 18.3101 4.43988C19.072 5.20175 19.5 6.23506 19.5 7.3125C19.5 8.38994 19.072 9.42325 18.3101 10.1851C17.5483 10.947 16.5149 11.375 15.4375 11.375C14.3601 11.375 13.3267 10.947 12.5649 10.1851C11.803 9.42325 11.375 8.38994 11.375 7.3125Z";
      const bottomKnob =
        "M6.5 18.6875C6.5 17.6101 6.92801 16.5767 7.68988 15.8149C8.45175 15.053 9.48506 14.625 10.5625 14.625C11.6399 14.625 12.6733 15.053 13.4351 15.8149C14.197 16.5767 14.625 17.6101 14.625 18.6875C14.625 19.7649 14.197 20.7983 13.4351 21.5601C12.6733 22.322 11.6399 22.75 10.5625 22.75C9.48506 22.75 8.45175 22.322 7.68988 21.5601C6.92801 20.7983 6.5 19.7649 6.5 18.6875Z";
      const lines = "M2.84375 7.3125H23.1562M2.84375 18.6875H23.1562";

      return (
        <motion.svg {...svgProps("Filter", "0 0 26 26", 2)}>
          <g clipPath={`url(#${clipId})`}>
            <mask
              id={maskIds[0]}
              style={{ maskType: "luminance" }}
              maskUnits="userSpaceOnUse"
              x={-4}
              y={-4}
              width={34}
              height={34}
            >
              <path d={maskRect} fill="white" />
              <path d={bottomKnob} fill="black" />
            </mask>
            <g mask={`url(#${maskIds[0]})`}>
              <mask
                id={maskIds[1]}
                style={{ maskType: "luminance" }}
                maskUnits="userSpaceOnUse"
                x={-4}
                y={-4}
                width={34}
                height={34}
              >
                <path d={maskRect} fill="white" />
                <path
                  d={bottomKnob}
                  fill="black"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  stroke="black"
                />
              </mask>
              <g mask={`url(#${maskIds[1]})`}>
                <mask
                  id={maskIds[2]}
                  style={{ maskType: "luminance" }}
                  maskUnits="userSpaceOnUse"
                  x={-4}
                  y={-4}
                  width={34}
                  height={34}
                >
                  <path d={maskRect} fill="white" />
                  <path d={topKnob} fill="black" />
                </mask>
                <g mask={`url(#${maskIds[2]})`}>
                  <mask
                    id={maskIds[3]}
                    style={{ maskType: "luminance" }}
                    maskUnits="userSpaceOnUse"
                    x={-4}
                    y={-4}
                    width={34}
                    height={34}
                  >
                    <path d={maskRect} fill="white" />
                    <path
                      d={topKnob}
                      fill="black"
                      strokeWidth={2}
                      strokeLinejoin="round"
                      stroke="black"
                    />
                  </mask>
                  <g mask={`url(#${maskIds[3]})`}>
                    <path
                      d={lines}
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              </g>
            </g>
            <mask
              id={maskIds[4]}
              style={{ maskType: "luminance" }}
              maskUnits="userSpaceOnUse"
              x={-4}
              y={-4}
              width={34}
              height={34}
            >
              <path d={maskRect} fill="white" />
              <path d={bottomKnob} fill="black" />
            </mask>
            <g mask={`url(#${maskIds[4]})`}>
              <mask
                id={maskIds[5]}
                style={{ maskType: "luminance" }}
                maskUnits="userSpaceOnUse"
                x={-4}
                y={-4}
                width={34}
                height={34}
              >
                <path d={maskRect} fill="white" />
                <path
                  d={bottomKnob}
                  fill="black"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  stroke="black"
                />
              </mask>
              <g mask={`url(#${maskIds[5]})`}>
                <path d={topKnob} opacity={0.4} fill="currentColor" />
              </g>
            </g>
            <path d={bottomKnob} opacity={0.4} fill="currentColor" />
          </g>
          <defs>
            <clipPath id={clipId}>
              <rect width={26} height={26} fill="white" />
            </clipPath>
          </defs>
        </motion.svg>
      );
    }

    case "hamburger":
      return (
        <motion.svg {...svgProps("Menu", "0 0 15 10")}>
          <path
            d="M0 10H15V8.3332H0V10ZM0 5.8332H15V4.1668H0V5.8332ZM0 0V1.6668H15V0H0Z"
            fill="currentColor"
          />
        </motion.svg>
      );
    case "home":
      return (
        <motion.svg
          {...svgProps("Home", "0 0 1024 1024")}
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M512 92L992 400L944 480L864 432V920H160V432L80 480L32 400Z M432 920V672A80 80 0 0 1 592 672V920Z M320 512A64 64 0 1 0 320 640A64 64 0 1 0 320 512Z M736 512L756 560L804 580L756 600L736 648L716 600L668 580L716 560Z"
            fill="currentColor"
            fillOpacity="0.22"
            fillRule="evenodd"
            clipRule="evenodd"
          />

          <path
            d="M512 92L992 400L944 480L864 432V920H160V432L80 480L32 400Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="22"
          />

          <path
            d="M512 116V432M160 432H864"
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            opacity="0.4"
          />

          <path
            d="M432 920V672A80 80 0 0 1 592 672V920"
            fill="none"
            stroke="currentColor"
            strokeWidth="18"
          />
          <path
            d="M448 920V680A64 64 0 0 1 576 680V920"
            fill="none"
            stroke="currentColor"
            strokeWidth="11"
            opacity="0.55"
          />
          <path
            d="M552 791A11 11 0 1 0 552 813A11 11 0 1 0 552 791Z"
            fill="currentColor"
          />

          <path
            d="M320 512A64 64 0 1 0 320 640A64 64 0 1 0 320 512Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="18"
          />
          <path
            d="M320 528A48 48 0 1 0 320 624A48 48 0 1 0 320 528Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            opacity="0.5"
          />
          <path
            d="M320 512V640M256 576H384"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            opacity="0.6"
          />

          <path
            d="M736 512L756 560L804 580L756 600L736 648L716 600L668 580L716 560Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            opacity="0.85"
          />

          <path
            d="M128 920H896V960H128Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="10"
          />
        </motion.svg>
      );
    case "insta":
      return (
        <motion.svg {...svgProps("Instagram", "0 0 16 16")}>
          <rect
            x="2.25"
            y="2.25"
            width="13.5"
            height="13.5"
            rx="3.75"
            stroke="currentColor"
            strokeWidth="1"
          />

          {/* Camera lens */}
          <circle
            cx="9"
            cy="9"
            r="2.25"
            stroke="currentColor"
            strokeWidth="1"
          />

          {/* Flash */}
          <circle cx="12.375" cy="5.625" r="1.125" fill="currentColor" />
        </motion.svg>
      );

    case "linkedin":
      return (
        <motion.svg {...svgProps("LinkedIn", "0 0 16 16")}>
          <path
            d="M0 1.33673C0.000385013 0.982325 0.141342 0.642547 0.391944 0.391945C0.642545 0.141344 0.982323 0.000386795 1.33673 1.78205e-06H14.6618C14.8375 -0.000285165 15.0115 0.0340839 15.1739 0.101141C15.3363 0.168198 15.4839 0.266627 15.6082 0.390792C15.7325 0.514956 15.8311 0.662419 15.8983 0.824736C15.9655 0.987054 16.0001 1.16104 16 1.33673V14.6618C16 15.0166 15.8591 15.3569 15.6083 15.6078C15.3575 15.8587 15.0173 15.9998 14.6625 16H1.33673C0.982198 15.9996 0.642309 15.8586 0.391687 15.6078C0.141064 15.357 0.00019247 15.0171 0 14.6625V1.33673ZM6.33309 6.10037H8.49964V7.18836C8.81236 6.56291 9.61236 6 10.8145 6C13.1193 6 13.6655 7.24582 13.6655 9.53164V13.7658H11.3331V10.0524C11.3331 8.75055 11.0204 8.016 10.2262 8.016C9.12436 8.016 8.66618 8.808 8.66618 10.0524V13.7658H6.33309V6.10037ZM2.33309 13.6662H4.66618V6H2.33309V13.6662ZM5 3.49964C5.0044 3.6994 4.96885 3.89803 4.89545 4.08387C4.82204 4.2697 4.71226 4.43901 4.57253 4.58184C4.43281 4.72468 4.26596 4.83816 4.08179 4.91564C3.89761 4.99312 3.69981 5.03303 3.5 5.03303C3.30019 5.03303 3.10239 4.99312 2.91821 4.91564C2.73404 4.83816 2.56719 4.72468 2.42747 4.58184C2.28774 4.43901 2.17796 4.2697 2.10455 4.08387C2.03115 3.89803 1.9956 3.6994 2 3.49964C2.00863 3.10753 2.17046 2.7344 2.45083 2.46014C2.73119 2.18588 3.1078 2.03231 3.5 2.03231C3.8922 2.03231 4.26881 2.18588 4.54917 2.46014C4.82954 2.7344 4.99137 3.10753 5 3.49964Z"
            fillRule="evenodd"
            clipRule="evenodd"
            fill="currentColor"
          />
        </motion.svg>
      );

    case "minus":
      return (
        <motion.svg {...svgProps("Minus", "0 0 9 9")}>
          <path d="M7.5 4.5H1.5" strokeLinecap="round" stroke="currentColor" />
        </motion.svg>
      );

    case "movement":
      return (
        <motion.svg {...svgProps("Movement", "0 0 22 22")}>
          <path
            d="M10.721 1.58598e-05C7.01968 -0.00636305 3.4169 1.91171 1.43342 5.3472C-0.575711 8.82716 -0.404694 12.9671 1.52048 16.1874C0.333283 13.1818 0.606273 9.37364 2.55647 5.99574C4.50787 2.61582 7.67271 0.474391 10.8712 0.00145334C10.8211 0.000689669 10.7711 0.000105654 10.721 0.000105654V1.58598e-05ZM10.714 2.40064C7.84373 2.39556 5.05062 3.88329 3.51245 6.54738C1.95465 9.24575 2.086 12.4548 3.57848 14.952C2.65862 12.6215 2.87096 9.66878 4.38285 7.05001C5.89564 4.42972 8.3482 2.7694 10.8278 2.40194C10.7899 2.40136 10.7519 2.4006 10.7141 2.4006L10.714 2.40064ZM10.655 4.3533C8.48144 4.37011 6.37173 5.50375 5.20825 7.51886C3.46142 10.5446 4.50163 14.4251 7.52739 16.1719C10.5531 17.9189 14.4336 16.88 16.1805 13.8543C17.9275 10.8286 16.8871 6.94669 13.8614 5.19981C12.9159 4.65401 11.8871 4.3808 10.8657 4.35483C10.7955 4.35304 10.7252 4.35281 10.655 4.35339V4.3533ZM10.6354 5.18854L10.6074 6.51104C9.92042 6.51831 9.24381 6.69445 8.64203 7.02476L7.96955 5.9116C8.78228 5.44796 9.69978 5.19912 10.6354 5.18858L10.6354 5.18854ZM19.8641 5.1942C21.0531 8.20046 20.7806 12.0106 18.8295 15.3901C16.8804 18.766 13.7206 20.9066 10.526 21.3829C14.2754 21.4379 17.9431 19.5153 19.9512 16.0372C21.9608 12.5564 21.7907 8.41501 19.864 5.19424L19.8641 5.1942ZM12.1853 5.39635C12.6147 5.51808 13.037 5.69337 13.4418 5.92701C13.8529 6.16423 14.2317 6.45344 14.5689 6.78749L13.5891 7.72662C13.3321 7.47068 13.0428 7.24937 12.7286 7.06829C12.4568 6.91094 12.1681 6.78473 11.868 6.69207L12.1853 5.39635ZM17.8033 6.4282C18.7257 8.75951 18.5149 11.715 17.0017 14.3358C15.491 16.9524 13.0428 18.6119 10.5667 18.9824C13.4732 19.0239 16.3155 17.5332 17.8721 14.837C19.4308 12.1372 19.298 8.9259 17.8034 6.42811L17.8033 6.4282ZM6.73707 6.87037L7.63264 7.80384C7.40627 8.04228 7.20883 8.3066 7.04443 8.59132C6.86712 8.89875 6.72983 9.22757 6.63591 9.56981L5.38515 9.26241C5.51021 8.79907 5.69521 8.35403 5.93544 7.93856C6.15845 7.55138 6.4276 7.19269 6.73699 6.87032L6.73707 6.87037ZM15.5081 8.03128C15.9558 8.84356 16.1931 9.7588 16.1931 10.6873L14.809 10.6578C14.8062 9.99033 14.6435 9.33327 14.3345 8.74163L15.5081 8.03128ZM5.19706 10.8024L6.48991 10.8305C6.5166 11.5065 6.70688 12.1659 7.04443 12.7522L5.92839 13.4275C5.46873 12.6275 5.21727 11.7248 5.19706 10.8024ZM14.6278 11.8904L15.9726 12.2202C15.8513 12.6353 15.6793 13.043 15.4532 13.4345C15.2102 13.8554 14.9204 14.2323 14.5941 14.5618L13.6381 13.5651C13.8751 13.3198 14.0811 13.0463 14.2516 12.7509C14.4121 12.4728 14.5373 12.1849 14.6278 11.8903L14.6278 11.8904ZM7.82773 13.7322C8.04906 13.9357 8.29627 14.1174 8.5676 14.2739C8.87492 14.4517 9.20372 14.5895 9.54599 14.6839L9.22732 15.9824C8.77965 15.8578 8.3495 15.6771 7.94705 15.4448C7.55101 15.2161 7.19398 14.9462 6.8788 14.6432L7.82773 13.7322ZM12.654 14.3175L13.3644 15.4925C12.5645 15.9363 11.6666 16.1737 10.7519 16.1832L10.78 14.8299C11.4362 14.8086 12.0782 14.6331 12.654 14.3176L12.654 14.3175Z"
            fill="var(--cosmic-blue-1)"
          />
        </motion.svg>
      );

    case "person-like":
      return (
        <motion.svg {...svgProps("Person with a heart", "0 0 101 101")}>
          <g clipPath="url(#clip0_138_42)">
            <path
              d="M37.8747 50.4995C32.8807 50.4995 27.9989 49.0186 23.8466 46.2441C19.6942 43.4696 16.4579 39.5261 14.5468 34.9123C12.6357 30.2984 12.1356 25.2215 13.1099 20.3235C14.0842 15.4255 16.489 10.9264 20.0203 7.39508C23.5516 3.8638 28.0507 1.45897 32.9487 0.484695C37.8467 -0.489582 42.9236 0.0104522 47.5375 1.92156C52.1513 3.83268 56.0948 7.06903 58.8693 11.2214C61.6438 15.3737 63.1247 20.2555 63.1247 25.2495C63.118 31.9442 60.4556 38.3627 55.7218 43.0966C50.9879 47.8304 44.5694 50.4928 37.8747 50.4995V50.4995ZM37.8747 8.41619C34.5454 8.41619 31.2909 9.40345 28.5226 11.2531C25.7544 13.1028 23.5968 15.7318 22.3228 18.8077C21.0487 21.8836 20.7153 25.2682 21.3648 28.5335C22.0144 31.7989 23.6176 34.7983 25.9718 37.1525C28.3259 39.5067 31.3254 41.1099 34.5907 41.7594C37.8561 42.4089 41.2407 42.0756 44.3166 40.8015C47.3925 39.5274 50.0215 37.3699 51.8711 34.6016C53.7208 31.8334 54.7081 28.5788 54.7081 25.2495C54.7081 20.785 52.9346 16.5034 49.7777 13.3466C46.6208 10.1897 42.3392 8.41619 37.8747 8.41619Z"
              fill="currentColor"
            />
            <path
              d="M75.75 100.999H67.3333V79.7762C67.3288 76.4772 66.0164 73.3146 63.6836 70.9819C61.3509 68.6491 58.1883 67.3366 54.8893 67.3322H20.8607C17.5617 67.3366 14.3991 68.6491 12.0663 70.9819C9.73358 73.3146 8.42109 76.4772 8.41664 79.7762V100.999H-3.05176e-05V79.7762C0.00665159 74.2456 2.20662 68.9435 6.11731 65.0329C10.028 61.1222 15.3301 58.9222 20.8607 58.9155H54.8893C60.4198 58.9222 65.7219 61.1222 69.6326 65.0329C73.5433 68.9435 75.7433 74.2456 75.75 79.7762V100.999Z"
              fill="currentColor"
            />
            <path
              d="M92.5828 33.1406C90.2407 33.2573 88.0403 34.2969 86.4629 36.032C84.8855 37.7672 84.0597 40.0564 84.1661 42.399C84.2725 40.0564 83.4467 37.7672 81.8693 36.032C80.2919 34.2969 78.0915 33.2573 75.7495 33.1406C73.4075 33.2573 71.207 34.2969 69.6296 36.032C68.0523 37.7672 67.2264 40.0564 67.3328 42.399C67.3328 52.0781 84.1661 64.0003 84.1661 64.0003C84.1661 64.0003 100.999 52.095 100.999 42.399C101.106 40.0564 100.28 37.7672 98.7026 36.032C97.1252 34.2969 94.9248 33.2573 92.5828 33.1406V33.1406Z"
              fill="currentColor"
            />
          </g>
          <defs>
            <clipPath id="clip0_138_42">
              <rect width="101" height="101" fill="white" />
            </clipPath>
          </defs>
        </motion.svg>
      );

    case "plus":
      return (
        <motion.svg {...svgProps("Plus", "0 0 9 9")}>
          <path
            d="M4.5 7.5V4.5M4.5 4.5V1.5M4.5 4.5H7.5M4.5 4.5H1.5"
            strokeLinecap="round"
            stroke="currentColor"
          />
        </motion.svg>
      );
    case "star":
      return (
        <motion.svg {...svgProps("Arrow pointing right", "0 0 14 14")}>
          <motion.path
            d="M7 0C7.13667 3.80794 10.1921 6.86333 14 7C10.1921 7.13667 7.13667 10.1921 7 14C6.86333 10.1921 3.80794 7.13667 0 7C3.80794 6.86333 6.86333 3.80794 7 0Z"
            fill="white"
          />
        </motion.svg>
      );

    case "trash":
      return (
        <motion.svg {...svgProps("Trash", "0 0 13 13")}>
          <path
            d="M7.98417 4.875L7.79675 9.75M5.20325 9.75L5.01583 4.875M8.53125 2.92121C9.16163 2.96996 9.79002 3.04168 10.4152 3.13625C10.6001 3.16441 10.7846 3.19439 10.9688 3.22616M10.4152 3.13625L9.83667 10.6562C9.81306 10.9624 9.67474 11.2483 9.44939 11.4569C9.22403 11.6655 8.92824 11.7813 8.62117 11.7812H4.37883C4.07176 11.7813 3.77597 11.6655 3.55061 11.4569C3.32526 11.2483 3.18694 10.9624 3.16333 10.6562L2.58483 3.13625M2.58483 3.13625C2.39994 3.16405 2.21542 3.19384 2.03125 3.22562M2.58483 3.13625C3.20998 3.04168 3.83837 2.96996 4.46875 2.92121M8.53125 2.92121V2.42504C8.53125 1.78587 8.03833 1.25287 7.39917 1.23283C6.79988 1.21369 6.20013 1.21369 5.60083 1.23283C4.96167 1.25287 4.46875 1.78641 4.46875 2.42504V2.92121M8.53125 2.92121C7.17907 2.81742 5.82093 2.81742 4.46875 2.92121"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
          />
        </motion.svg>
      );

    case "verified":
      return (
        <motion.svg {...svgProps("Verified", "0 0 39 39")}>
          <path
            d="M18.1837 2.21L6.80875 7.26375C5.63875 7.78375 4.875 8.95375 4.875 10.2375V17.875C4.875 26.8938 11.115 35.3275 19.5 37.375C27.885 35.3275 34.125 26.8938 34.125 17.875V10.2375C34.125 8.95375 33.3612 7.78375 32.1912 7.26375L20.8163 2.21C19.9875 1.83625 19.0125 1.83625 18.1837 2.21ZM15.0962 26.4713L10.8875 22.2625C10.7371 22.1121 10.6177 21.9334 10.5363 21.7369C10.4549 21.5403 10.413 21.3296 10.413 21.1169C10.413 20.9041 10.4549 20.6934 10.5363 20.4969C10.6177 20.3003 10.7371 20.1217 10.8875 19.9713C11.0379 19.8208 11.2166 19.7015 11.4131 19.62C11.6097 19.5386 11.8204 19.4967 12.0331 19.4967C12.2459 19.4967 12.4566 19.5386 12.6531 19.62C12.8497 19.7015 13.0283 19.8208 13.1787 19.9713L16.25 23.0263L25.805 13.4712C25.9554 13.3208 26.1341 13.2015 26.3306 13.12C26.5272 13.0386 26.7379 12.9967 26.9506 12.9967C27.1634 12.9967 27.3741 13.0386 27.5706 13.12C27.7672 13.2015 27.9458 13.3208 28.0963 13.4712C28.2467 13.6217 28.366 13.8003 28.4475 13.9969C28.5289 14.1934 28.5708 14.4041 28.5708 14.6169C28.5708 14.8296 28.5289 15.0403 28.4475 15.2369C28.366 15.4334 28.2467 15.6121 28.0963 15.7625L17.3875 26.4713C17.2372 26.6219 17.0586 26.7414 16.862 26.823C16.6654 26.9045 16.4547 26.9465 16.2419 26.9465C16.0291 26.9465 15.8183 26.9045 15.6217 26.823C15.4252 26.7414 15.2466 26.6219 15.0962 26.4713Z"
            fill="currentColor"
          />
        </motion.svg>
      );

    case "x":
      return (
        <motion.svg {...svgProps("Close", "0 0 8 8")}>
          <path
            d="M0.5 7.5L4 4L7.5 7.5M7.5 0.5L3.99933 4L0.5 0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
          />
        </motion.svg>
      );

    default:
      return null;
  }
};

export default Icon;
