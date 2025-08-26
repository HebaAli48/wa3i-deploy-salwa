import React from "react";
import Ellipse from "../assets/images/Ellipse.png";
import Footer from "../components/layout/footer/Footer";
import pillarthree from "../assets/images/pillarthree.png";
import EllipseHeader from "../components/EllipseHeader";

const PillarOne = () => {
  return (
    <div className="left-0 right-0">
      {/* Header Component */}
      <EllipseHeader ellipse={Ellipse} />

      {/* Title Section */}
      <div className="flex items-center justify-center    mb-10 ">
        <p className="  font-extrabold text-center text-[35px] text-primary ">
          {/* Title wrapped in <p> tag */}
          <p>أليات تنفيذ المبادرة</p>
        </p>
      </div>

      {/* Image Section */}
      <div className="flex flex-row items-center p-5 lg:p-0 lg:gap-x-20 lg:ml-[200px] lg:mr-[200px] justify-center mb-20">
        {/* Image */}
        <img src={pillarthree} />
      </div>

      {/* Footer Component */}
    </div>
  );
};

export default PillarOne;
