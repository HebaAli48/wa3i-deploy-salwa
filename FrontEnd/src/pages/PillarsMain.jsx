import React from "react";
import PillarsMainSec1 from "../components/aboutUsComponents/pillarsMain/PillarsMainSec1";
import ModelsFromCommunitySec2 from "../components/aboutUsComponents/pillarsMain/ModelsFromCommunitySec2";
import RelatedEventsSec3 from "../components/aboutUsComponents/pillarsMain/RelatedEventsSec3";
import EllipseHeader from "../components/EllipseHeader";
import Ellipse from "../assets/images/Ellipse.png";

const PillarsMain = () => {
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
    <div className="flex flex-col">
      <EllipseHeader ellipse={Ellipse} title="أليات تنفيذ المبادرة" />

      <PillarsMainSec1 />

      <ModelsFromCommunitySec2 />

      {/* <RelatedEventsSec3 /> */}
    </div>
  );
};

export default PillarsMain;
