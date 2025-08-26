import React from "react";
import LeftArrow from "./LeftArrow";
const ServicesCard = ({ image, title, text, color, ArrowColor, link }) => {
  return (
    <div className="flex  items-center justify-center ">
      <img
        src={image}
        className="w-32 sm:w-40  lg:w-56 h-[225.23px] lg:h-[255.23px]"
      />
      <div
        className={` ${color} w-56 sm:w-72 lg:w-80 h-[225.23px] lg:h-[255.23px] rounded-tl-[3rem]`}
      >
        <div className="relative  flex flex-col items-start justify-start p-6 ">
          <p className="text-white text-right  font-bold text-xl lg:text-3xl leading-[48px]">
            {title}
          </p>
          <p className=" text-white  line-clamp-3 lg:line-clamp-4 font-normal text-right text-[10px] lg:text-[15px] leading-[30px]">
            {text}
          </p>
          <div className="absolute top-40 lg:top-44 left-4">
            <LeftArrow link={link} ArrowColor={ArrowColor} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesCard;
