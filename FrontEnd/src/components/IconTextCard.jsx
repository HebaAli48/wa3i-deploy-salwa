import React, { useEffect, useState } from "react";
import NavigationArrowCircle from "./UI/NavigationArrowCircle";
const IconTextCard = ({ imageUrl, text, title, color, target }) => {
  // useEffect(() => {
  //   console.log(color);
  // }, [color]);

  return (
    <div
      className={`relative w-full    xl:w-[198px] lg:h-[192px] md:hover:scale-y-105 lg:hover:scale-105 transform origin-top-left transition-transform  outline outline-${target} p-5 shadow-${target}  shadow-md  h-full rounded-tl-3xl rounded-tr-3xl rounded-bl-3xl flex flex-col gap-y-3`}
    >
      <div className="flex flex-row justify-evenly items-center gap-x-3 ">
        <img className="w-[40px]" src={imageUrl} />

        <p className="w-96 font-bold text-[14px] text-right  text-primary">
          {title}
        </p>
      </div>

      <p className=" w-full  pl-3 pr-3 mb-10  text-right h-auto line-clamp-3 hover:line-clamp-4 font-normal text-xs text-[#666666]">
        {text}
      </p>
      <NavigationArrowCircle
        color={color}
        className=" absolute bottom-2 left-2 cursor-pointer hover:scale-105"
        width="42"
        height="41"
        navigate="/supportservice"
      />
    </div>
  );
};

export default IconTextCard;
