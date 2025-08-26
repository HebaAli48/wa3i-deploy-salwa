import React from "react";
import LinkWithIcon from "../../../components/LinkWithIcon";
import Ellipsee from "../../../assets/images/Ellipsee.png";

const QuickMenu = () => {
  return (
    <div className="relative  flex justify-center">
      <div className="absolute flex flex-col space-y-6 text-black w-full h-full items-center justify-center ">
        <p className=" text-primary font-extrabold text-[30px] lg:text-[35px] mb-9 ">
          القائمة السريعة
        </p>
        <div className="grid grid-cols-3 gap-8 md:gap-16">
          {/* Placeholder LinkWithIcon components */}
          <LinkWithIcon link="" text="لوريم ابسم" imageUrl="" />
          <LinkWithIcon link="" text="لوريم ابسم" imageUrl="" />
          <LinkWithIcon link="" text="لوريم ابسم" imageUrl="" />
          <LinkWithIcon link="" text="لوريم ابسم" imageUrl="" />
          <LinkWithIcon link="" text="لوريم ابسم" imageUrl="" />
          <LinkWithIcon link="" text="لوريم ابسم" imageUrl="" />
          <LinkWithIcon link="" text="لوريم ابسم" imageUrl="" />
          <LinkWithIcon link="" text="لوريم ابسم" imageUrl="" />
          <LinkWithIcon link="" text="لوريم ابسم" imageUrl="" />
        </div>
      </div>
      {/* Ellipsee background image */}
      <div className="overflow-x-hidden ">
        <img src={Ellipsee} className="w-screen h-[635px]" />
      </div>
    </div>
  );
};

export default QuickMenu;
