import React from "react";
import image from "../../../assets/images/teen.png";
import { RightArrow } from "../../../utils/Icons";
const CourseDownloadCard = ({ color, image, text }) => {
  return (
    <div className="w-full relative h-full">
      <img src={image} className="w-full rounded-t-xl h-full " />

      <div className="absolute z-30 w-full bottom-0 px-2  flex items-center justify-center rounded-t-xl h-[50px] bg-primary ">
        <p className="  font-bold  line-clamp-1 text-white text-[20px] text-right  ">
          {text}
        </p>
      </div>
      <div
        className={`absolute flex  items-center  right-0 bottom-11 rounded-t-2xl w-auto px-2 h-[35px] ${color} cursor-pointer hover:scale-y-110`}
      >
        <p className="  font-bold  text-white align-middle text-[15px] text-right p-2">
          سجل الآن
        </p>
        <span className="font-bold text-white text-lg">{RightArrow}</span>
      </div>
    </div>
  );
};

export default CourseDownloadCard;
