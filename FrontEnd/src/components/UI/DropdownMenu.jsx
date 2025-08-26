import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import NavbarLink from "../NavbarLink";

const DropdownMenu = ({ title, items, isOpen, close, onToggle, onClick }) => {
  const { pathname } = useLocation();
  const [isHovered, setIsHovered] = useState(false);

  // Handle link click and close the dropdown
  const handleLinkClick = (linkTo) => {
    if (onClick) {
      onClick(); // Call any additional logic
    }
    close(); // Close dropdown
  };
  // useEffect(() => {
  //   console.log(isHovered);
  // }, [isHovered]);

  // Handle hover events for the icon
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div className="relative">
      {/* Dropdown Toggle */}
      <div
        className="flex"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <NavbarLink
          text={title}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill={isHovered ? "#2EE5C2" : "white"}
              stroke={isHovered ? "#2EE5C2" : "white"}
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              // stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m19.5 8.25-7.5 7.5-7.5-7.5"
              />
            </svg>
          }
          onClick={onToggle} // Toggle dropdown
        />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full bg-white shadow-md rounded-md z-50 min-w-[200px] border-2 border-slate-200">
          {items.map((item) => (
            <NavLink
              key={item.id}
              to={item.linkTo}
              onClick={() => handleLinkClick(item.linkTo)} // Handle navigation and close dropdown
              className={`block text-black hover:bg-gray-200 px-4 py-3 ${
                pathname === item.linkTo ? "font-bold bg-gray-50" : ""
              }`}
            >
              {item.name}
              <div
                className={`absolute right-0 mt-3 transition-all ease-in-out delay-150 ${
                  pathname === item.linkTo
                    ? "border-[2px] border-[#666666] opacity-30 w-[95%] rounded-se-[20px]"
                    : "border-[2px] border-[#666666] opacity-30 w-[10%] lg:w-[20%] rounded-se-lg"
                }`}
              ></div>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

export default DropdownMenu;
