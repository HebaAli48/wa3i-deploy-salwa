import React, { useState } from "react";
import { User } from "../../../utils/Icons";
import useLogout from "../../../utils/useLogout";
import AccountPopUp from "./../../loginRegisterForgetPasswordFormsComponents/AccountPopUp";
import { Navigate, useNavigate } from "react-router-dom";

const LogoutButton = ({}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const logout = useLogout();

  const handleLogout = () => {
    logout();
    // handleMenuClose();
    // setDrawerOpen(false);
    navigate("/");
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };
  return (
    <>
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="flex  items-center hover:scale-105 cursor-pointer transform  transition-transform relative "
      >
        {/* button */}
        <button
          onClick={handleLogout}
          className={`h-10 w-52     bg-secondary dark:bg-secondary ${
            isHovered
              ? "bg-white dark:bg-white text-primary dark:text-primary outline outline-2 outline-primary dark:outline-primary"
              : "text-white"
          }    rounded-3xl z-10 text-[17px] font-bold`}
        >
          تسجيل خروج
        </button>
        {/* svg */}
        <div className="z-30 relative left-6 ">
          <User isHovered={isHovered}></User>
        </div>
      </div>
    </>
  );
};

export default LogoutButton;
