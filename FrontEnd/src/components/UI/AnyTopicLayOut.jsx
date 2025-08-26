import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom"; // Ensure the correct import path
import EllipseHeader from "../EllipseHeader";
import Ellipse from "../../assets/images/Ellipse.png";
import SideBar from "./SideBar";
import AnyTopic from "./AnyTopic";

const AnyTopicLayOut = ({
  rightSideBarItems,
  leftSideBarItems,
  navigateTo,
  color,
  headerTitle,
}) => {
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState(rightSideBarItems[0]); // State to store the selected item
  const handleTabNavigation = (item) => {
    setSelectedItem(item);
    navigate(`/${navigateTo}/${item.id}`);
    // console.log(item);
  };
  return (
    <>
      <EllipseHeader ellipse={Ellipse} title={headerTitle} color={color} />

      <div className=" grid grid-cols-1 lg:grid-cols-6">
        {/* right side bar */}
        <div className="w-full lg:w-[17vw] lg:col-span-1 rounded-b-2xl flex flex-col items-center h-fit  mt-14">
          <SideBar
            title="المخاطر الإلكترونيه"
            items={rightSideBarItems}
            handleTabNavigation={handleTabNavigation}
            color={color}
          />
        </div>
        {/* body */}
        <div className="lg:col-span-4">
          <AnyTopic item={selectedItem} color={color} />
        </div>
        {/* left side bar */}
        <div className="w-full lg:w-[17vw] lg:col-span-1 rounded-b-2xl flex flex-col items-center h-fit  mt-14">
          <SideBar
            title=" مصادر أخرى"
            items={leftSideBarItems}
            handleTabNavigation={handleTabNavigation}
            color={color}
          />
        </div>{" "}
      </div>
    </>
  );
};

export default AnyTopicLayOut;
