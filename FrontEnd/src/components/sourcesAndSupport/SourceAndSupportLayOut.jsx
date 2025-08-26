import React, { useContext, useEffect, useState } from "react";
import Ellipse from "../../assets/images/Ellipse.png";
import RightSideBar from "./RightSideBar";
import { RightSideBarContext } from "../../utils/RightSideBarContext";

const SourceAndSupportLayOut = ({ children, index }) => {
  // Navigation items for the header
  const items = [
    {
      index: 0,
      navigateTo: "/guidelines",
      text: "الادلة الارشادية",
      title: "الادلة الارشادية",
    },
    {
      index: 1,
      navigateTo: "/awarenessTools",
      text: "أدوات توعية تفاعلية",
      title: "مصادر التعلم التفاعلي للأطفال",
    },
    {
      index: 2,
      navigateTo: "/courses",
      text: "كورسات تدريبية",
      title: "كورسات تدريبية",
    },
    {
      index: 3,
      navigateTo: "/safetyguides",
      text: "ادلة واعي للأمان",
      title: "ادلة واعي للأمان",
    },
    {
      index: 4,
      navigateTo: "/research",
      text: "الدراسات و الأبحاث",
      title: "الدراسات و الأبحاث",
    },
  ];

  const [isClicked, setIsClicked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isNavigate, setIsNavigate] = useState(false);

  const handleToggleSidebar = () => {
    setIsClicked(!isClicked);
  };

  const handleToggleOpenDropDown = () => {
    setIsHovered(!isHovered);
    setIsClicked(false);
  };
  useEffect(() => {
    console.log("1", isNavigate);
    // if (isNavigate) {
    //   setIsHovered(true);
    //   setIsClicked(true);
    // }
    console.log("5s");
  }, []);

  return (
    // <RightSideBarContext.Provider value={{ isNavigate, setIsNavigate }}>
    <>
      {/* <Header ellipse={Ellipse} title={items[index].title} /> */}
      <div className="flex flex-col lg:grid lg:grid-cols-12">
        <div className="relative lg:col-span-3">
          <RightSideBar
            items={items}
            isClicked={isClicked}
            isHovered={isHovered}
            isNavigate={isNavigate}
            setIsNavigate={setIsNavigate}
            handleToggleSidebar={handleToggleSidebar}
            handleToggleOpenDropDown={handleToggleOpenDropDown}
          />
        </div>
        <div
          className={`${
            isClicked ? "mt-[26rem] lg:mt-0" : "mt-20 lg:mt-0"
          } lg:col-span-8`}
        >
          {/* Main content with a grid of CourseCard components */}
          {children}
        </div>
      </div>
    </>
    // </RightSideBarContext.Provider>
  );
};

export default SourceAndSupportLayOut;
