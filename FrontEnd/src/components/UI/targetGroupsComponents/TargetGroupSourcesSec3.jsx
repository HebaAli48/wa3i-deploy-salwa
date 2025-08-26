import React from "react";
import SlidingButton from "./../../SlidingButton";

const TargetGroupSourcesSec3 = ({ color, data, image, className }) => {
  return (
    <div
      className={`flex flex-col  lg:w-full items-center justify-center  lg:items-start gap-y-9 lg:justify-end  lg:ml-[200px] lg:mr-[180px] ${className}  mt-20   `}
    >
      <p className="   text-[23px]  lg:text-[35px] text-center lg:text-right font-extrabold leadings-[48px] text-primary mt-20">
        {data.title}
      </p>
      <div className=" grid grid-cols-1 lg:grid-cols-2 items-center gap-x-5 ">
        <div className="flex flex-col  space-y-6  items-center justify-center h-full">
          <p
            className={`  text-[15px]  font-normal leading-[41px] line-clamp-[8] text-[${color}] text-center lg:text-right`}
          >
            {data.paragraph}
          </p>
        </div>

        <img
          className="w-auto md:w-[406.56px] md:h-[320.56px] lg:w-[406.56px] lg:h-[320.56px] mt-5 lg:mt-0 mx-auto"
          src={image}
        />
      </div>
      <div className="lg:mt-20">
        <SlidingButton text="اعرف المزيد" color={color} link="/safetyguides" />
      </div>
    </div>
  );
};

export default TargetGroupSourcesSec3;
