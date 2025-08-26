import React from "react";
import { useNavigate } from "react-router-dom";
import { RightArrowHeadCircle } from "../../../utils/Icons";
const SafetyCard = ({ image, text, title }) => {
  const navigate = useNavigate();
  return (
    <div className=" flex flex-col gap-y-5 rounded-3xl w-[250px] h-[270px] p-2 bg-white shadow-lg shadow-primary">
      <div className="flex flex-row items-center justify-end gap-x-1">
        <p className="  font-bold text-[25px] leading-[48px] text-primary">
          {" "}
          {title}
        </p>
        <img className="rounded-tl-3xl h-[100px] w-[100px]" src={image} />
      </div>

      <p className="   w-full pl-7 pr-5  text-right h-[82px] line-clamp-6 font-normal text-xs text-[#666666]">
        {text}
      </p>
      <div
        onClick={() => navigate("/supportservice")}
        className="flex justify-end "
      >
        {RightArrowHeadCircle}
      </div>
    </div>
  );
};

export default SafetyCard;
