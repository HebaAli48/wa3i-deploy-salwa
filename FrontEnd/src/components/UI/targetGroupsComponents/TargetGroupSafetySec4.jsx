import React from "react";
import CustomizedVideo from "./../../CustomizedVideo";

const TargetGroupSafetySec4 = ({ color, shadow, video, videoShadow, data }) => {
  return (
    <div
      className={`flex flex-col  lg:w-full items-center justify-center  lg:items-start gap-y-9 lg:justify-start   ${shadow}  pb-16`}
    >
      <p className=" text-center lg:text-right   text-[23px]  lg:text-[35px] font-extrabold leadings-[48px] text-primary mt-20">
        {data.title}{" "}
      </p>
      <div className=" grid grid-cols-1 lg:grid-cols-2 items-center gap-x-5 ">
        <div className="flex flex-col  space-y-6  items-center justify-center h-full">
          <p
            className={` text-[15px]  font-normal leading-[41px] mb-5 lg:mb-0  line-clamp-[8] text-[${color}] text-center lg:text-right`}
          >
            {data.paragraph}
          </p>
        </div>
        <div>
          <CustomizedVideo
            shadow={videoShadow}
            video={video}
            width=" w-auto md:w-[400px] lg:w-[400px]"
            color={color}
          />
        </div>
      </div>
    </div>
  );
};

export default TargetGroupSafetySec4;
