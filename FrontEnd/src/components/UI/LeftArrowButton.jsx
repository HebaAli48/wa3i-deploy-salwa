import React from "react";
import { arrowButton } from "../../utils/Icons";

const LeftArrowButton = ({
  children,
  className = "",
  onClick,
  type = "button",
}) => {
  const clickHandler = () => {
    if (onClick) onClick();
  };
  return (
    <button
      type={type}
      onClick={() => clickHandler()}
      className={`bg-transparent ring-1 text-right px-3 ring-primary py-1 w-fit rounded-xl text-primary text-[18px]   font-normal  hover:translate-x-[-2px]  hover:text-blue-500 flex  gap-2 justify-center items-start transition-all ${className}`}
    >
      <span>{children}</span>
      <span className="w-7 h-7 ">{arrowButton}</span>
    </button>
  );
};

export default LeftArrowButton;
