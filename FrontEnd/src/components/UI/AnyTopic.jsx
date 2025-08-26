import React from "react";
import { Primary } from "../../utils/Colors";

const AnyTopic = ({ item, color = Primary }) => {
  return (
    <div className="flex flex-col items-center lg:items-start gap-y-3 justify-start mb-10 lg:ml-[10%] lg:mr-[10%] mt-10 lg:mt-0  ">
      <div className="flex flex-row items-center justify-center lg:items-start lg:justify-start">
        <p
          className={`   text-[35px] font-extrabold leadings-[48px] text-[${color}]`}
        >
          {item.definationTitle}
          {item.id}{" "}
        </p>
      </div>
      <p className=" p-5 lg:p-0 text-right text-[15px] font-normal leadings-[41px] text-[#666666] ">
        {item.definationDescribtion}{" "}
      </p>
      <p
        className={` p-5 lg:p-0  text-right text-[35px] font-extrabold leadings-[48px] text-[${color}]`}
      >
        {item.title}
        {item.id}{" "}
      </p>
      <p className=" p-5 lg:p-0 text-right text-[15px] font-normal leadings-[41px] text-[#666666] ">
        {item.describtion}{" "}
      </p>
      <p className=" p-5 lg:p-0  text-right text-[15px] mt-10 font-normal leadings-[41px] text-[#666666] ">
        {item.describtion}{" "}
      </p>
    </div>
  );
};

export default AnyTopic;
