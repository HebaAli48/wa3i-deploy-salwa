import React from "react";
import { RightArrow } from "../utils/Icons";
import { translations } from "../utils/localization";
const YouthSliderCard = ({
  image,
  text,
  bgcolor,
  title,
  color,
  smallBgColor,
  color2,
  date,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      dir="rtl"
      className={` grid grid-cols-1 lg:grid-cols-3 relative items-center  justify-center  `}
    >
      {/* image */}
      <div className="w-full col-span-2 ">
        <img
          src={image}
          className=" w-full  h-[400px] lg:h-[500px] object-cover rounded-t-[35px]  lg:rounded-t-none  "
        />
      </div>
      {/* title */}
      <div
        className={` h-[80px] absolute flex flex-col  sitems-center justify-between pl-10 pr-10 ${
          smallBgColor ? smallBgColor : "bg-[#F2F7FB]"
        }  rounded-tl-[35px] w-full lg:w-2/3   bottom-[300px]  lg:bottom-0 right-0`}
      >
        <p
          className={`  w-auto text-center font-medium md:font-bold text-[23px] ${color2}  text-[${color}]`}
        >
          {title}
        </p>
        <p
          className={`   w-auto text-center  font-bold mt-1 text-[30px] ${color2}  text-[${color}]`}
        >
          {date}
        </p>
      </div>

      {/* description */}
      <div
        className={` ${bgcolor} w-full   -mt-2 lg:-mt-0 h-[300px] lg:h-[500px] rounded-bl-[35px] lg:rounded-l-[35px]`}
      >
        <div className=" flex flex-col items-end justify-between  h-full p-5">
          <p className=" text-white   line-clamp-[6] lg:line-clamp-[8] font-normal text-right text-[15px] leading-[30px]">
            {text}
          </p>
          <div className="flex justify-start w-full">
            <div className=" flex flex-row    items-center gap-x-4  justify-center   text-[30px] font-bold leading-[48px] text-white hover:-translate-x-1 cursor-pointer ">
              <p className=" "> {translations.more}</p>
              <span className="mt-2">{RightArrow}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YouthSliderCard;
