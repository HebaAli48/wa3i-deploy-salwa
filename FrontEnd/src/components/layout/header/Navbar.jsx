import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { MenuBar } from "../../../utils/Icons";
import { toggleCollapse } from "../../../store/slices/menuSlice";
import DropdownMenu from "../../UI/DropdownMenu";
import NavbarLink from "../../NavbarLink";
import { useNavigate } from "react-router-dom";
import AvatarDropdown from "./AvatarDropdown";
import useAuthenticate from "../../../utils/useAuthenticate";

const Navbar = () => {
  const isCollapsed = useSelector((state) => state.menu.isCollapsed);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [activeDropdown, setActiveDropdown] = useState(null);
  const navbarRef = useRef(null);
  const { token } = useAuthenticate();

  const dropdownData = {
    aboutUs: [
      { id: 1, name: "نبذة عن المبادرة", linkTo: "/aboutus" },
      { id: 2, name: "أليات تنفيذ المبادرة", linkTo: "/pillarsmain" },
      { id: 3, name: "الأنشطة", linkTo: "/activities" },
      { id: 4, name: "الشركاء", linkTo: "/partners" },
      { id: 5, name: "مخرجات المشروع", linkTo: "/outputs" },
    ],
    resources: [
      { id: 1, name: "الادلة الارشادية", linkTo: "/guidelines" },
      { id: 2, name: "أدوات توعية تفاعلية", linkTo: "/awarenessTools" },
      { id: 3, name: "كورسات تدريبية", linkTo: "/courses" },
      { id: 4, name: "ادلة واعي للأمان", linkTo: "/safetyguides" },
      { id: 5, name: "الدراسات و الأبحاث", linkTo: "/research" },
    ],
  };

  const handleToggleDropdown = (key) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navbarRef.current && !navbarRef.current.contains(e.target)) {
        closeDropdown();
      }
    };

    const handleEscKey = (e) => {
      if (e.key === "Escape") {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscKey);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscKey);
    };
  }, []);

  return (
    <div
      className="flex justify-between bg-primary rounded-b-[28px] px-5 py-2 h-[55px] z-50"
      ref={navbarRef}
    >
      {/* Main Navigation - Hidden when collapsed */}
      <div className="hidden sm:flex items-start gap-2 sm:gap-3 lg:gap-5 relative    ">
        {/* {token && ( */}
        <DropdownMenu
          title="من نحن"
          items={dropdownData.aboutUs}
          close={closeDropdown}
          isOpen={activeDropdown === "aboutUs"}
          onToggle={() => handleToggleDropdown("aboutUs")}
        />
        {/* )} */}
        <NavbarLink
          onClick={() => {
            closeDropdown();
            navigate("/events");
          }}
          text="فعاليات"
        />
        <NavbarLink
          onClick={() => {
            closeDropdown();
            navigate("/important-topics");
          }}
          text="مواضيع هامة"
        />

        <DropdownMenu
          title="مصادر المعرفة والدعم"
          items={dropdownData.resources}
          close={closeDropdown}
          isOpen={activeDropdown === "resources"}
          onToggle={() => handleToggleDropdown("resources")}
        />
      </div>
      {token && <AvatarDropdown />}
      <button
        onClick={() => dispatch(toggleCollapse())}
        className="block sm:hidden p-1 border rounded border-white text-white hover:bg-white hover:text-primary transition-colors"
      >
        {MenuBar}
      </button>
    </div>
  );
};

export default Navbar;
