import React, { useContext, useEffect, useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router";
import RightSideBar from "../components/sourcesAndSupport/RightSideBar";
import Ellipse from "../assets/images/Ellipse.png";
import EllipseHeader from "../components/EllipseHeader";
import { useLocation } from "react-router-dom";
import ComponentStartTitle from "../components/UI/ComponentStartTitle";

const About = () => {
  const navigate = useNavigate();
  // Navigation items for the header
  const items = [
    {
      index: 0,
      navigateTo: "/aboutus",
      text: "نبذة عن المبادرة",
      title: " عن المبادرة",
    },
    {
      index: 1,
      navigateTo: "/pillarsmain",
      text: "أليات تنفيذ المبادرة",
    },
    {
      index: 2,
      navigateTo: "/activities",
      text: "الأنشطة",
    },
    {
      index: 3,
      navigateTo: "/partners",
      text: "الشركاء",
    },
    {
      index: 4,
      navigateTo: "/outputs",
      text: "مخرجات المشروع",
    },
  ];
  const [isClicked, setIsClicked] = useState(true);
  const [isHovered, setIsHovered] = useState(true);
  const [selectedItem, setSelectedItem] = useState(items[0].title); // State to store the selected item
  const handleTabNavigation = (item) => {
    setSelectedItem(item.title ? item.title : item.text);
    navigate(`${item.navigateTo}`);
    // console.log(item);
  };
  const handleToggleSidebar = () => {
    setIsClicked(!isClicked);
  };

  const handleToggleOpenDropDown = () => {
    setIsHovered(!isHovered);
    setIsClicked(false);
  };
  return (
    <>
      <div className=" ">
        {/* Rendering the header with the dynamically set title */}
        <EllipseHeader ellipse={Ellipse} title={selectedItem} />

        <div className="lg:relative">
          <div
            className={`  absolute top-[25rem] sm:top-[22.7rem] lg:-top-16  lg:-right-0  w-[100%] lg:w-[25%] z-50 `}
          >
            <RightSideBar
              items={items}
              menuTitle={true}
              isClicked={isClicked}
              isHovered={isHovered}
              handleTabNavigation={handleTabNavigation}
              handleToggleSidebar={handleToggleSidebar}
              handleToggleOpenDropDown={handleToggleOpenDropDown}
            />
          </div>
          <div
            className={` w-full ${
              isClicked ? "mt-[28rem]  lg:mt-16 " : "mt-24 sm:mt-16"
            } `}
          >
            {/* Main content with a grid of CourseCard components */}
            <Outlet />{" "}
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
