"use client";

import { cn } from "@/lib/utils";
import * as motion from "motion/react-client";
import type { ColorCrazeSvgProps } from "./index";

const ColorCrazeSvg = ({
  className,
  alt = "",
  svgProps,
  layerProps,
}: ColorCrazeSvgProps) => {
  const {
    className: svgClassName,
    style: svgStyle,
    ...restSvgProps
  } = svgProps ?? {};

  return (
    <motion.svg
      viewBox="0 0 1934 1217"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      {...restSvgProps}
      className={cn(className, svgClassName)}
      style={svgStyle}
    >
      <g clipPath="url(#clip0_410_228)">
        <rect
          width="1217"
          height="1934"
          transform="matrix(-5.98511e-08 -1 -1 3.1924e-08 1934 1217)"
          fill="black"
        />
        <g filter="url(#filter0_f_410_228)">
          <motion.path
            {...layerProps}
            d="M2426.92 1010.58C2585.32 929.226 2631.08 744.918 2529.14 598.916L1782.36 -470.574C1680.41 -616.575 1469.36 -668.981 1310.96 -587.627L24.9514 72.8616C-133.449 154.216 -179.215 338.524 -77.2688 484.525L669.511 1554.02C771.457 1700.02 982.51 1752.42 1140.91 1671.07L2426.92 1010.58Z"
            fill="url(#paint0_radial_410_228)"
          />
          <motion.path
            {...layerProps}
            d="M2529.14 598.916L2516.53 605.393L1769.75 -464.098L1782.36 -470.574L1794.97 -477.05L2541.75 592.44L2529.14 598.916ZM1310.96 -587.627L1319.07 -576.004L33.0671 84.4845L24.9514 72.8616L16.8356 61.2387L1302.84 -599.25L1310.96 -587.627ZM-77.2688 484.525L-64.6587 478.048L682.121 1547.54L669.511 1554.02L656.901 1560.49L-89.8787 491.001L-77.2688 484.525ZM1140.91 1671.07L1132.8 1659.45L2418.8 998.957L2426.92 1010.58L2435.03 1022.2L1149.03 1682.69L1140.91 1671.07ZM669.511 1554.02L682.121 1547.54C779.585 1687.12 981.359 1737.22 1132.8 1659.45L1140.91 1671.07L1149.03 1682.69C983.662 1767.62 763.33 1712.91 656.901 1560.49L669.511 1554.02ZM24.9514 72.8616L33.0671 84.4845C-118.369 162.262 -162.123 338.467 -64.6587 478.048L-77.2688 484.525L-89.8787 491.001C-196.307 338.581 -148.53 146.17 16.8356 61.2387L24.9514 72.8616ZM1782.36 -470.574L1769.75 -464.098C1672.28 -603.679 1470.51 -653.782 1319.07 -576.004L1310.96 -587.627L1302.84 -599.25C1468.21 -684.181 1688.54 -629.471 1794.97 -477.05L1782.36 -470.574ZM2529.14 598.916L2541.75 592.44C2648.18 744.86 2600.4 937.272 2435.03 1022.2L2426.92 1010.58L2418.8 998.957C2570.24 921.179 2613.99 744.975 2516.53 605.393L2529.14 598.916Z"
            fill="#054CE9"
          />
        </g>
        <g filter="url(#filter1_f_410_228)">
          <motion.path
            {...layerProps}
            d="M777.424 966.233C935.825 884.879 981.59 700.571 879.644 554.57L707.35 307.822C605.404 161.821 394.351 109.415 235.95 190.769L-92.7365 359.581C-251.137 440.936 -296.903 625.244 -194.957 771.245L-22.6633 1017.99C79.283 1163.99 290.336 1216.4 448.737 1135.05L777.424 966.233Z"
            fill="url(#paint1_radial_410_228)"
          />
          <motion.path
            {...layerProps}
            d="M879.644 554.57L867.034 561.047L694.74 314.299L707.35 307.822L719.96 301.346L892.254 548.094L879.644 554.57ZM235.95 190.769L244.066 202.392L-84.6208 371.204L-92.7365 359.581L-100.852 347.958L227.834 179.146L235.95 190.769ZM-194.957 771.245L-182.347 764.768L-10.0533 1011.52L-22.6633 1017.99L-35.2733 1024.47L-207.567 777.721L-194.957 771.245ZM448.737 1135.05L440.621 1123.42L769.308 954.611L777.424 966.233L785.539 977.856L456.853 1146.67L448.737 1135.05ZM-22.6633 1017.99L-10.0533 1011.52C87.4108 1151.1 289.185 1201.2 440.621 1123.42L448.737 1135.05L456.853 1146.67C291.488 1231.6 71.1552 1176.89 -35.2733 1024.47L-22.6633 1017.99ZM-92.7365 359.581L-84.6208 371.204C-236.057 448.982 -279.811 625.186 -182.347 764.768L-194.957 771.245L-207.567 777.721C-313.995 625.301 -266.217 432.889 -100.852 347.958L-92.7365 359.581ZM707.35 307.822L694.74 314.299C597.276 174.717 395.502 124.614 244.066 202.392L235.95 190.769L227.834 179.146C393.199 94.2148 613.532 148.925 719.96 301.346L707.35 307.822ZM879.644 554.57L892.254 548.094C998.683 700.514 950.905 892.925 785.539 977.856L777.424 966.233L769.308 954.611C920.744 876.833 964.498 700.628 867.034 561.047L879.644 554.57Z"
            fill="#09C4E1"
          />
        </g>
        <g
          filter="url(#filter2_f_410_228)"
          style={{ mixBlendMode: "color-dodge" }}
        >
          <motion.path
            {...layerProps}
            d="M2518.44 1221.96C2718.43 1286.18 2948.69 1182.18 3032.73 989.667L3312.09 349.739C3396.13 157.229 3302.13 -50.8904 3102.13 -115.109L2270.61 -382.112C2070.62 -446.331 1840.36 -342.331 1756.32 -149.821L1476.96 490.107C1392.92 682.617 1486.92 890.737 1686.92 954.956L2518.44 1221.96Z"
            fill="url(#paint2_radial_410_228)"
          />
        </g>
        <g filter="url(#filter3_f_410_228)" style={{ mixBlendMode: "screen" }}>
          <motion.path
            {...layerProps}
            d="M562.201 477.035C333.656 719.908 272.978 994.274 271.207 1101.1C282.947 1317.77 316.994 1653.58 359.265 1263.46C412.104 775.799 635.438 697.562 1030.19 264.212C1345.98 -82.4673 1181 -170.521 1059.03 -171.212L848.362 -44.4716C848.202 28.1669 790.745 234.162 562.201 477.035Z"
            fill="url(#paint3_radial_410_228)"
          />
        </g>
        <g filter="url(#filter4_f_410_228)" style={{ mixBlendMode: "screen" }}>
          <motion.path
            {...layerProps}
            d="M1084.38 248.123C855.836 490.996 795.158 765.363 793.387 872.187C805.127 1088.86 839.173 1424.67 881.444 1034.55C934.283 546.887 1157.62 468.65 1552.36 35.3008C1868.16 -311.379 1703.18 -399.432 1581.21 -400.124L1370.54 -273.383C1370.38 -200.745 1312.92 5.25051 1084.38 248.123Z"
            fill="url(#paint4_radial_410_228)"
          />
        </g>
        <g filter="url(#filter5_f_410_228)" style={{ mixBlendMode: "screen" }}>
          <motion.path
            {...layerProps}
            d="M-170.302 1441.94C-398.846 1684.82 -459.524 1959.18 -461.295 2066.01C-449.556 2282.68 -415.509 2618.49 -373.238 2228.36C-320.399 1740.71 -97.0649 1662.47 297.682 1229.12C613.48 882.44 448.494 794.387 326.527 793.695L115.859 920.436C115.699 993.075 58.2423 1199.07 -170.302 1441.94Z"
            fill="url(#paint5_radial_410_228)"
          />
        </g>
        <g filter="url(#filter6_f_410_228)" style={{ mixBlendMode: "screen" }}>
          <motion.path
            {...layerProps}
            d="M1680.49 75.8678C1996.29 -270.812 1831.3 -358.865 1709.34 -359.557L1498.67 -232.817C1498.51 -160.178 1441.05 45.8173 1212.51 288.69C1091.24 417.563 1017.23 555.304 974.214 672.175L787.924 784.248C787.764 856.886 730.308 1062.88 501.763 1305.75C273.219 1548.63 212.541 1822.99 210.77 1929.82C222.51 2146.49 256.556 2482.3 298.827 2092.18C350.269 1617.41 563.315 1530.7 938.81 1126.56C955.521 1268.96 980.616 1342.35 1009.57 1075.11C1010.75 1064.24 1012.01 1053.58 1013.36 1043.1C1176.25 848.691 1172.74 745.806 1118.77 696.533C1229.77 496.242 1416.92 365.211 1680.49 75.8678Z"
            fill="url(#paint6_radial_410_228)"
          />
        </g>
        <g filter="url(#filter7_f_410_228)" style={{ mixBlendMode: "screen" }}>
          <motion.path
            {...layerProps}
            d="M1628.32 123.526C1399.77 366.398 1339.1 640.765 1337.32 747.589C1349.06 964.262 1383.11 1300.07 1425.38 909.948C1478.22 422.29 1701.56 344.053 2096.3 -89.2969C2412.1 -435.977 2247.11 -524.03 2125.15 -524.722L1914.48 -397.981C1914.32 -325.342 1856.86 -119.347 1628.32 123.526Z"
            fill="url(#paint7_radial_410_228)"
          />
        </g>
        <g filter="url(#filter8_f_410_228)" style={{ mixBlendMode: "screen" }}>
          <motion.path
            {...layerProps}
            d="M1556.44 598.358C1138.69 731.649 916.605 1032.52 857.779 1166.29C757.856 1449.29 623.04 1899.97 883.163 1438.67C1208.32 862.042 1532.26 933.033 2261.14 685.287C2844.24 487.09 2682.19 250.161 2528.27 156.471L2194.66 156.471C2155.98 248.229 1974.18 465.068 1556.44 598.358Z"
            fill="url(#paint8_radial_410_228)"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_f_410_228"
          x="-281.698"
          y="-774.384"
          width="3015.26"
          height="2632.21"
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
          <feGaussianBlur
            stdDeviation="67.5618"
            result="effect1_foregroundBlur_410_228"
          />
        </filter>
        <filter
          id="filter1_f_410_228"
          x="-399.386"
          y="4.01233"
          width="1483.46"
          height="1317.79"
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
          <feGaussianBlur
            stdDeviation="67.5618"
            result="effect1_foregroundBlur_410_228"
          />
        </filter>
        <filter
          id="filter2_f_410_228"
          x="1325.54"
          y="-521.741"
          width="2137.97"
          height="1883.33"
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
          <feGaussianBlur
            stdDeviation="60.323"
            result="effect1_foregroundBlur_410_228"
          />
        </filter>
        <filter
          id="filter3_f_410_228"
          x="222.207"
          y="-220.212"
          width="1039.31"
          height="1712.12"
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
          <feGaussianBlur
            stdDeviation="24.5"
            result="effect1_foregroundBlur_410_228"
          />
        </filter>
        <filter
          id="filter4_f_410_228"
          x="744.387"
          y="-449.124"
          width="1039.31"
          height="1712.12"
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
          <feGaussianBlur
            stdDeviation="24.5"
            result="effect1_foregroundBlur_410_228"
          />
        </filter>
        <filter
          id="filter5_f_410_228"
          x="-510.295"
          y="744.695"
          width="1039.31"
          height="1712.12"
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
          <feGaussianBlur
            stdDeviation="24.5"
            result="effect1_foregroundBlur_410_228"
          />
        </filter>
        <filter
          id="filter6_f_410_228"
          x="161.77"
          y="-408.557"
          width="1750.06"
          height="2729.18"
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
          <feGaussianBlur
            stdDeviation="24.5"
            result="effect1_foregroundBlur_410_228"
          />
        </filter>
        <filter
          id="filter7_f_410_228"
          x="1288.32"
          y="-573.722"
          width="1039.31"
          height="1712.12"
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
          <feGaussianBlur
            stdDeviation="24.5"
            result="effect1_foregroundBlur_410_228"
          />
        </filter>
        <filter
          id="filter8_f_410_228"
          x="683.502"
          y="107.471"
          width="2038.02"
          height="1578.45"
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
          <feGaussianBlur
            stdDeviation="24.5"
            result="effect1_foregroundBlur_410_228"
          />
        </filter>
        <radialGradient
          id="paint0_radial_410_228"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(-936.498 -546.092 -638.067 804.849 1104.82 712.628)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#4E1E73" />
          <stop offset="1" stopColor="#2C32FE" stopOpacity="0.31" />
        </radialGradient>
        <radialGradient
          id="paint1_radial_410_228"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(-454.397 -264.969 -309.596 390.52 283.578 745.833)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#09C4E1" />
          <stop offset="1" stopColor="#2C32FE" stopOpacity="0.31" />
        </radialGradient>
        <radialGradient
          id="paint2_radial_410_228"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(-553.151 -479.721 -560.517 475.391 2169.79 649.864)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#5BDCC6" />
          <stop offset="1" stopColor="#F257A0" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="paint3_radial_410_228"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(-293.967 546.064 -520.414 -87.4161 841.835 283.058)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DC4897" />
          <stop offset="1" stopColor="#484EB7" stopOpacity="0" />
          <stop offset="1" stopColor="#9FA7FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="paint4_radial_410_228"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(-293.967 546.064 -520.414 -87.4161 1364.02 54.1464)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DC4897" />
          <stop offset="1" stopColor="#484EB7" stopOpacity="0" />
          <stop offset="1" stopColor="#9FA7FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="paint5_radial_410_228"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(-293.967 546.064 -520.414 -87.4161 109.333 1247.97)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DC4897" />
          <stop offset="1" stopColor="#484EB7" stopOpacity="0" />
          <stop offset="1" stopColor="#9FA7FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="paint6_radial_410_228"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(-293.967 546.064 -520.414 -87.4161 781.398 1111.78)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#5DAAAE" />
          <stop offset="1" stopColor="#484EB7" stopOpacity="0" />
          <stop offset="1" stopColor="#9FA7FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="paint7_radial_410_228"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(-293.967 546.064 -520.414 -87.4161 1907.95 -70.4513)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DC4897" />
          <stop offset="1" stopColor="#484EB7" stopOpacity="0" />
          <stop offset="1" stopColor="#9FA7FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="paint8_radial_410_228"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(-661.102 467.009 -611.983 -506.596 2012.91 565.794)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DC4897" />
          <stop offset="1" stopColor="#484EB7" stopOpacity="0" />
          <stop offset="1" stopColor="#9FA7FF" stopOpacity="0" />
        </radialGradient>
        <clipPath id="clip0_410_228">
          <rect
            width="1217"
            height="1934"
            fill="white"
            transform="matrix(-5.98511e-08 -1 -1 3.1924e-08 1934 1217)"
          />
        </clipPath>
      </defs>
    </motion.svg>
  );
};

export default ColorCrazeSvg;
