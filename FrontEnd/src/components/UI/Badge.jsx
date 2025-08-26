import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BadgeArrow } from "../../utils/Icons";
import BadgeShield from "./BadgeShield";
const Badge = ({ text, title, image, link = "" }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };
  return (
    <div onClick={() => navigate(link)} className="relative cursor-pointer ">
      <BadgeShield
        isHovered={isHovered}
        handleMouseEnter={handleMouseEnter}
        handleMouseLeave={handleMouseLeave}
      />
      <div
        className="absolute -mt-80  mr-5 sm:mr-12 flex flex-col gap-3 items-center justify-center py-5 sm:py-0"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <p className="   text-center text-primary font-bold text-3xl leading-[48px]">
          {title}
        </p>
        <p className=" text-center line-clamp-2   w-[203px] h-[66px]   text-[#666666] font-normal text-[15px] leading-[30px]">
          {text}
        </p>

        <img className="w-[99px] h-[99px]" src={image} />
      </div>
      <div
        className={`translate-x-6  -mt-56 -z-10 absolute ${
          isHovered ? "translate-x-7" : ""
        } `}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {BadgeArrow}
      </div>
    </div>
  );
};

export default Badge;
