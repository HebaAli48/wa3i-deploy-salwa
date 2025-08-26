import React from "react";

const BadgeShield = ({ handleMouseEnter, handleMouseLeave, isHovered }) => {
  return (
    <svg
      height="377"
      viewBox="0 0 355 403"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="w-64 sm:w-72 "
    >
      <g filter="url(#filter0_d_576_6779)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M56.954 24.6187L175.566 10.248L294.175 24.6187C319.948 24.6187 340.838 45.5123 340.838 71.2821V222.95C340.838 314.228 266.845 388.225 175.566 388.225C84.2878 388.225 10.2913 314.228 10.2913 222.95V71.2821C10.2913 45.5123 31.1813 24.6187 56.954 24.6187Z"
          fill="#FFFFFF"
          stroke={isHovered ? "#095EB2" : "transparent"} // Dynamic outline on hover
          strokeWidth={isHovered ? "4" : "0"} // Adjust the outline width as needed
        />
      </g>
      <defs>
        <filter
          id="filter0_d_576_6779"
          x="0.29126"
          y="0.248047"
          width="354.546"
          height="401.977"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dx="2" dy="2" />
          <feGaussianBlur stdDeviation="6" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.14902 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_576_6779"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_576_6779"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};

export default BadgeShield;
