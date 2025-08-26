import React from "react";
import { useState } from "react";

const CourseRegisterCard = ({ color, title, text, image }) => {
  const [isHovered, setIsHovered] = useState(false);
  const handleHoverOnTextToggle = () => {
    setIsHovered(!isHovered);
  };

  return (
    <div className="w-full relative h-full">
      <img src={image} className="w-full rounded-t-xl h-full " />

      <div
        className={` ${
          isHovered ? "bg-slate-200" : "bg-primary "
        } absolute z-30 w-full bottom-0 px-2  flex items-center justify-center rounded-t-xl h-[50px] `}
      >
        <p
          onMouseEnter={handleHoverOnTextToggle}
          onMouseLeave={handleHoverOnTextToggle}
          className={`${
            isHovered
              ? "  line-clamp-2   text-primary"
              : " line-clamp-1  text-white "
          }    text-right font-medium text-[14px] lg:text-[16px] `}
        >
          {text}
        </p>
        {/* {isHovered && (
          <div className="bg-slate-200 w-full absolute top-14"> {text} </div>
        )} */}
      </div>
      <div
        className={`absolute  right-0 bottom-11 rounded-t-2xl w-auto px-2 h-[35px] ${color} cursor-pointer hover:scale-y-110`}
      >
        <p className="  font-bold -mt-1 text-white align-middle text-[15px] text-right p-2">
          {title}
        </p>
      </div>
    </div>
  );
};

export default CourseRegisterCard;
