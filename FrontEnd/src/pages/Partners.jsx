import React from "react";
import MainContentSec1 from "../components/aboutUsComponents/partnersComponents/MainContentSec1";
import PartnersSec2 from "../components/aboutUsComponents/partnersComponents/PartnersSec2";
import LatestEventsSec3 from "../components/aboutUsComponents/partnersComponents/LatestEventsSec3";
import EllipseHeader from "../components/EllipseHeader";
import Ellipse from "../assets/images/Ellipse.png";

const Partners = () => {
  return (
    <div className="flex flex-col ">
      <EllipseHeader ellipse={Ellipse} title="الشركاء" />

      {/* Partners Section */}
      <PartnersSec2 />

      {/* Latest Events Section */}

      <LatestEventsSec3 />
    </div>
  );
};

export default Partners;
