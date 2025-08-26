import React from "react";
import SourceAndSupportLayOut from "../components/sourcesAndSupport/SourceAndSupportLayOut";
import SafetyGuidesItems from "./../components/sourcesAndSupport/safetyGuidesComponents/SafetyGuidesItems";
import EllipseHeader from "../components/EllipseHeader";
import Ellipse from "../assets/images/Ellipse.png";

const SafetyGuides = () => {
  return (
    <>
      <EllipseHeader ellipse={Ellipse} title="ادلة واعي للأمان" />

      <SafetyGuidesItems />
    </>
  );
};

export default SafetyGuides;
