import React from "react";
import { RightArrow } from "../utils/Icons";
const CourseMoreInfoCard = ({ text, color, image }) => {
  return (
    <div className="w-full relative h-full">
      <img src={image} className="w-full rounded-t-xl h-full " />

      <div
        className={`absolute z-30 w-full bottom-0 pl-4 pr-4  flex flex-row items-center justify-between rounded-t-xl h-[50px] ${color} `}
      >
        <p className="  font-bold  line-clamp-1 text-white text-[15px] lg:text-[17px] leading-7 text-right ">
          {text}
        </p>
        <div className="flex flex-row items-center justify-center gap-1 hover:-translate-x-1 cursor-pointer">
          <p className="  font-bold  line-clamp-1 text-white text-[10px] lg:text-[14px] text-right ">
            اعرف المزيد
          </p>

          <span className="">{RightArrow}</span>
        </div>
      </div>
    </div>
  );
};

export default CourseMoreInfoCard;
