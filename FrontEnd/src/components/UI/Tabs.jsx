import React, { useContext, useEffect } from "react";
import { useSelector } from "react-redux";

import { useLocation, useNavigate } from "react-router-dom";
import { CollapsedContext } from "../../utils/MenuContext";

const Tab = ({ link, title, color }) => {
  const navigate = useNavigate();
  const isCollapsed = useSelector((state) => state.menu.isCollapsed);
  const { pathname } = useLocation();

  const handleTabClick = () => {
    navigate(link);
    // console.log(color);
    // setIsCollapsed(false);
  };

  return (
    <div
      onClick={handleTabClick}
      className={` ${
        isCollapsed ? "w-full" : "w-[12.5%] rounded-b-2xl "
      } flex text-${
        pathname === link ? "white" : "primary"
      } cursor-pointer items-center justify-center hover:text-white hover:bg-${color} h-10 hover:z-50 transform origin-top-left transition-transform  bg-${
        pathname === link ? color : "white"
      } ${
        pathname === link
          ? "sm:scale-y-[135%] shadow-xl shadow-gray-600"
          : "shadow-xl sm:hover:scale-y-110"
      }`}
    >
      <p className="font-semibold ">{title}</p>
    </div>
  );
};

export default Tab;
