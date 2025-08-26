import React from "react";
import { useNavigate } from "react-router-dom";
import { Shield } from "../utils/Icons";
const LinkWithIcon = ({ imageUrl, text, link }) => {
  const navigate = useNavigate();
  return (
    <div className=" flex flex-col md:flex-row  items-center justify-center gap-1 md:gap-2 lg:gap-3 w-">
      <div className=" w-[60px] ">
        <div className=" w-[60px] h-[75px] shadow-2xl shadow-black flex gap-x-1 items-center justify-center relative overflow-hidden bg-white custom-shape">
          <img className="" src={imageUrl} />
        </div>
      </div>
      <div className="hidden sm:block">{Shield}</div>{" "}
      <p
        onClick={() => navigate(link)}
        className=" text-[18px]  lg:text-[26px] font-normal text-right w-fit lg:w-auto leading-10 lg:leading-[48px] text-primary underline underline-offset-8 "
      >
        {text}
      </p>
    </div>
  );
};

export default LinkWithIcon;
