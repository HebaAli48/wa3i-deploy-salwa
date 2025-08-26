// Importing necessary dependencies and components
import React, { useState, useEffect } from "react";
import { Outlet, useNavigate, useParams } from "react-router";

import PageStartTitle from "../components/UI/PageStartTitle";
import AboutIntiativeSec1 from "../components/aboutUsComponents/aboutUs/AboutIntiativeSec1";
import GoalsSec2 from "../components/aboutUsComponents/aboutUs/GoalsSec2";
import Wa3iDefinitionSec3 from "../components/aboutUsComponents/aboutUs/Wa3iDefinitionSec3";

import BasicPillarsGraphSec4 from "../components/aboutUsComponents/aboutUs/BasicPillarsGraphSec4";
import Ellipse from "../assets/images/Ellipse.png";
import EllipseHeader from "../components/EllipseHeader";

const AboutUs = () => {
  // JSX structure for the About Us component
  return (
    <>
      <div className="flex flex-col">
        <EllipseHeader ellipse={Ellipse} title=" عن المبادرة" />

        <AboutIntiativeSec1 />

        {/* Second section */}
        <GoalsSec2 className="  " />
        {/* Third section */}
        <Wa3iDefinitionSec3 className="" />
        {/* Fourth section */}
        <BasicPillarsGraphSec4 className="" />
      </div>
    </>
  );
};

// Exporting the component
export default AboutUs;
