// NavbarLink.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const NavbarLink = ({ to = "", text, icon = "", onClick }) => {
  const navigate = useNavigate();
  const clickHandler = () => {
    if (onClick) onClick();
    else navigate(to);
  };

  return (
    <p
      onClick={() => clickHandler()}
      className="flex items-center justify-start font-light text-[12px]  lg:text-[18px] leading-[32.4px] text-white hover:text-secondary cursor-pointer hover:scale-105"
    >
      {text}
      <span className="font-bold mt-2 hover:scale-105 "> {icon}</span>
    </p>
  );
};

export default NavbarLink;
