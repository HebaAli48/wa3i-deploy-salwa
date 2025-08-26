import React from "react";

const NextPageCarousel = ({ currentIndex, items }) => {
  return (
    <svg
      width="20"
      height="33"
      viewBox="0 0 26 38"
      style={{
        fill: currentIndex >= items.length - 4 ? "#B8B8B8" : "#095EB2",
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.70879 1.14994L24.767 17.6882C25.57 18.3844 25.57 19.5091 24.767 20.2071L5.70879 36.7453C4.54957 37.7525 2.66351 37.7525 1.50223 36.7453C0.343008 35.7381 0.343008 34.1034 1.50223 33.0963L17.8055 18.9467L1.50223 4.80078C0.343008 3.79178 0.343008 2.15712 1.50223 1.14993C2.66351 0.142731 4.54957 0.142731 5.70879 1.14993"
      />
    </svg>
  );
};

export default NextPageCarousel;
