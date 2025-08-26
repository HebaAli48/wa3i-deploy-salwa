import React from "react";
import { useNavigate } from "react-router-dom";

const NavigationArrowCircle = ({
  isOverlayVisible = false,
  color,
  navigate = "",
  width,
  height,
  className = "",
}) => {
  const navigateTo = useNavigate();
  const handleClick = () => {
    if (navigate) {
      navigateTo(navigate);
    }
  };
  return (
    <svg
      onClick={handleClick}
      className={className}
      width={width}
      height={height}
      viewBox="0 0 42 41"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21 41C32.598 41 42 31.8218 42 20.5C42 9.17816 32.598 0 21 0C9.40202 0 0 9.17816 0 20.5C0 31.8218 9.40202 41 21 41Z"
        fill={isOverlayVisible ? "#FFFFFF" : color}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M22.5195 27.7834L14.8927 20.7748C14.5713 20.4798 14.5713 20.0032 14.8927 19.7074L22.5195 12.6988C22.9834 12.272 23.7381 12.272 24.2029 12.6988C24.6668 13.1256 24.6668 13.8184 24.2029 14.2452L17.6786 20.2415L24.2029 26.2362C24.6668 26.6638 24.6668 27.3566 24.2029 27.7834C23.7381 28.2102 22.9834 28.2102 22.5195 27.7834"
        fill={isOverlayVisible ? color : "#FFFFFF"}
      />
    </svg>
  );
};

export default NavigationArrowCircle;
