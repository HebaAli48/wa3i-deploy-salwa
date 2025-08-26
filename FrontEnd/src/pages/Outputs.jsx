import React from "react";
import ProjectOutputsSec1 from "../components/aboutUsComponents/outputsComponents/ProjectOutputsSec1";
import OutputsSec2 from "../components/aboutUsComponents/outputsComponents/OutputsSec2";
import SuccessStoriesSec3 from "../components/aboutUsComponents/outputsComponents/SuccessStoriesSec3";
import EllipseHeader from "../components/EllipseHeader";
import Ellipse from "../assets/images/Ellipse.png";

const Outputs = () => {
  return (
    <div className="flex flex-col">
      <EllipseHeader ellipse={Ellipse} title="مخرجات المشروع" />

      <ProjectOutputsSec1 />

      {/* 2nd section */}
      <OutputsSec2 />

      {/* 3rd section */}
      <SuccessStoriesSec3 />
    </div>
  );
};

export default Outputs;
