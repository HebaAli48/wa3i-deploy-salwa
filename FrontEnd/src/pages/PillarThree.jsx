import React from "react";
import Ellipse from "../assets/images/Ellipse.png";
import pillarone from "../assets/images/pillarone.png";
import EllipseHeader from "../components/EllipseHeader";
const PillarThree = () => {
  const items = [
    {
      index: 0,
      navigateTo: "/aboutUs",
      text: "نبذة عن المبادرة",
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
  return (
    <div className="left-0 right-0">
      <EllipseHeader ellipse={Ellipse} />
      <div className="flex items-center justify-center    mb-10 ">
        <p className="  font-extrabold text-center text-[35px] text-primary ">
          أليات تنفيذ المبادرة
        </p>
      </div>

      <div className="flex flex-row items-center p-5 lg:p-0 lg:gap-x-20 lg:ml-[200px] lg:mr-[200px] justify-center mb-20">
        <img src={pillarone} />
      </div>
    </div>
  );
};

export default PillarThree;
