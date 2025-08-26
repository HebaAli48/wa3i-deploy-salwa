import React, { useState } from "react";
import image from "../assets/images/teen.png";
import SourceAndSupportLayOut from "../components/sourcesAndSupport/SourceAndSupportLayOut";
import GuideLines from "../components/sourcesAndSupport/guidelinesComponents/GuideLines";
import EllipseHeader from "../components/EllipseHeader";
import Ellipse from "../assets/images/Ellipse.png";

const Guidelines = () => {
  return (
    <>
      {/* Main content with a grid of CourseCard components */}
      <>
        <EllipseHeader ellipse={Ellipse} title="الادلة الارشادية" />

        <GuideLines />
      </>
    </>
  );
};

export default Guidelines;
