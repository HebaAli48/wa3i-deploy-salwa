import React from "react";
import Ellipse from "../assets/images/EllipseYouth.png";
import EllipseHeader from "../components/EllipseHeader";
import TeensRisksSec1 from "../components/teensComponents/TeensRisksSec1";
import TeensRelatedEventsSec2 from "../components/teensComponents/TeensRelatedEventsSec2";
import TeensShareWithWa3iSec3 from "../components/teensComponents/TeensShareWithWa3iSec3";
import ReportDangerSec4 from "../components/teensComponents/ReportDangerSec4";
const Youth = () => {
  return (
    <div className="left-0 right-0">
      <EllipseHeader ellipse={Ellipse} title="الشباب – الخطر" />

      <div className="m-7 lg:m-0">
        <div className="flex flex-col items-center gap-y-3 justify-center mb-10  md:ml-[10%] md:mr-[10%]  ">
          <TeensRisksSec1 />

          <TeensRelatedEventsSec2 />

          <TeensShareWithWa3iSec3 />
        </div>
      </div>
      <ReportDangerSec4 />
    </div>
  );
};

export default Youth;
