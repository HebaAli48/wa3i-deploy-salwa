import React from "react";
import { RightArrow } from "../utils/Icons";

const MoreInfo = ({ text, color, image }) => {
  return (
    <div className=" md:w-[350px] lg:w-[350px] h-auto relative">
      <img src={image} className="w-full rounded-t-xl h-full " />

      <div
        className={`absolute z-30 w-full bottom-0 px-4   rounded-t-xl h-[50px] ${color} `}
      >
        <div className="flex flex-row items-center justify-center gap-2 hover:scale-105 hover:-translate-x-3 pt-2 cursor-pointer">
          <p className="  font-semibold  line-clamp-1 text-white text-[20px]  text-center ">
            اعرف المزيد
          </p>
          <div className="pt-1">{RightArrow}</div>
        </div>
      </div>
    </div>
  );
};

export default MoreInfo;
