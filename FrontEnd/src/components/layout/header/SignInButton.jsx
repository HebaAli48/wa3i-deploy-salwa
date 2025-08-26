import React, { useState } from "react";
import { User } from "../../../utils/Icons";
import AccountPopUp from "./../../loginRegisterForgetPasswordFormsComponents/AccountPopUp";
import { Navigate, useNavigate } from "react-router-dom";

const SignInButton = ({}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [index, setIndex] = useState(2);
  const Navigate = useNavigate();
  const openModal = () => {
    setIndex(2);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    // setIndex(2);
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
      <AccountPopUp
        index={index}
        isOpen={isModalOpen}
        closeModal={closeModal}
        setIsModalOpen={setIsModalOpen}
      />
      <div
        onClick={openModal}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="flex  items-center hover:scale-105 cursor-pointer transform  transition-transform relative "
      >
        {/* button */}
        <button
          className={`h-10 w-52     bg-secondary dark:bg-secondary ${
            isHovered
              ? "bg-white dark:bg-white text-primary dark:text-primary outline outline-2 outline-primary dark:outline-primary"
              : "text-white"
          }    rounded-3xl z-10 text-[17px] font-bold`}
        >
          تسجيل دخول
        </button>
        {/* svg */}
        <div className="z-30 relative left-6 ">
          <User isHovered={isHovered}></User>
        </div>
      </div>
    </>
  );
};

export default SignInButton;
