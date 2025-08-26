import React, { useContext, useEffect, useState } from "react";
import { Disclosure } from "@headlessui/react";
import { useLocation, useNavigate } from "react-router-dom";
import { DragLeftArrow, DropDownArrow } from "../../utils/Icons";
import { RightSideBarContext } from "../../utils/RightSideBarContext";

const RightSideBar = ({
  items,
  sourceTitle = "",
  menuTitle = "",
  isClicked,
  isHovered,
  handleTabNavigation,
  handleToggleSidebar,
  handleToggleOpenDropDown,
}) => {
  const { pathname } = useLocation();

  return (
    <>
      <div className="absolute right-0 top-[3rem] lg:top-[5rem] w-full mb-10 ">
        <div className="w-full">
          <>
            <div
              className={`absolute top-4 text-lg flex   transition duration-1000 ease-in-out   w-0 h-0
               ${
                 !isHovered
                   ? " translate-x-7  hover:translate-x-4 border-2  border-primary  bg-primary w-40 h-[50px] rounded-t-xl py-2 "
                   : "-translate-x-0 transition-all duration-[800ms] ease-in-out w-full h-[50px] border-2 border-primary rounded-t-xl  bg-primary px-8 py-2 "
               }
                `}
            >
              {isHovered && (
                <>
                  <div className=" relative w-full flex justify-between items-center gap-1 z-50  ">
                    <div className="flex justify-center gap-2 items-center text-white text-xl font-bold z-50 ">
                      <span
                        // onClick={handleToggleSidebar}
                        className={` 
                      `}
                      >
                        {sourceTitle && `المصـادر`}
                        {menuTitle && `قــائمة`}
                      </span>
                      <span
                        onClick={handleToggleSidebar}
                        className={`cursor-pointer hover:text-slate-300  ${
                          isClicked ? "rotate-180" : ""
                        }`}
                      >
                        {DropDownArrow}
                      </span>
                    </div>
                    <div className=" w-full  -top-2 px-4 py-2 ">
                      <button
                        className="text-gray-400 absolute  bottom-[14px] -left-7 w-fit  text-sm cursor-pointer "
                        onClick={handleToggleOpenDropDown}
                      >
                        <span className="hover:text-gray-800 hover:text-base">
                          X
                        </span>
                      </button>
                    </div>
                  </div>
                </>
              )}
              {!isHovered && (
                <span
                  onMouseEnter={handleToggleOpenDropDown}
                  className="absolute   flex  justify-center left-1 cursor-pointer "
                >
                  <span className="text-white text-[12px] font-semibold">
                    {sourceTitle && `لـمزيد من المصادر`}
                    {menuTitle && `تعرف علينا أكثر`}
                  </span>
                  <span className="text-white  font-bold ">
                    {DragLeftArrow}
                  </span>
                </span>
              )}
            </div>
          </>
          {/* )} */}
        </div>
        {isClicked && (
          <div
            className={`absolute right-0 h-fit  top-16 w-full rounded-b-lg border-2  flex flex-col gap-5 items-start bg-white shadow-xl z-50  ${
              isClicked ? "-translate-x-0 " : "translate-x-5"
            }`}
          >
            {items.map((item) => (
              <div
                key={item.index}
                onClick={() => handleTabNavigation(item)}
                className={`w-full  py-4 px-4 text-lg text-right text-primary font-semibold cursor-pointer hover:bg-slate-50 hover:scale-y-105`}
              >
                {item.text}
                <div
                  className={` absolute right-0  mt-3 transition-all ease-in-out delay-150 ${
                    pathname === item.navigateTo
                      ? " border-[3px]  border-[#666666]  opacity-30  w-[95%] rounded-se-[20px]   "
                      : "  border-[3px] border-[#666666] opacity-30  w-[10%] lg:w-[20%] rounded-se-lg "
                  }`}
                ></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default RightSideBar;
