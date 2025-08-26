import React from "react";

const PrevPageCarousel = ({ currentIndex }) => {
  return (
    <svg
      width="20"
      height="33"
      viewBox="0 0 26 38"
      style={{ fill: currentIndex === 0 ? "#B8B8B8" : "#095EB2" }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20.2912 1.14994L1.23312 17.6883C0.430107 18.3845 0.430107 19.5092 1.23312 20.2072L20.2912 36.7456C21.4505 37.7528 23.3365 37.7528 24.4978 36.7456C25.657 35.7384 25.657 34.1037 24.4978 33.0965L8.19461 18.9469L24.4978 4.80081C25.657 3.7918 25.657 2.15713 24.4978 1.14993C23.3365 0.142731 21.4505 0.142731 20.2912 1.14993"
      />
    </svg>
  );
};

export default PrevPageCarousel;
