import React from "react";
import Researches from "../components/sourcesAndSupport/researchsComponents/Researches";
import EllipseHeader from "../components/EllipseHeader";
import Ellipse from "../assets/images/Ellipse.png";

const Research = () => {
  return (
    <>
      <EllipseHeader ellipse={Ellipse} title="الدراسات و الأبحاث" />
      <Researches />;
    </>
  );
};

export default Research;
