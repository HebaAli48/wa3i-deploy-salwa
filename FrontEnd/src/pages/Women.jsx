import React from "react";
import Ellipse from "../assets/images/EllipseWomen.png";
import EllipseHeader from "../components/EllipseHeader";
import WomenSafetySec1 from "../components/womenComponents/WomenSafetySec1";
import Map from "../components/womenComponents/Map";
import Map2 from "../components/womenComponents/Map2";
import WomenCategoriesSec2 from "../components/womenComponents/WomenCategoriesSec2";
import WomenSourcesSec3 from "../components/womenComponents/WomenSourcesSec3";
import WomenSafetySec4 from "../components/womenComponents/WomenSafetySec4";
const Women = () => {
  return (
    <div className="left-0 right-0 ">
      <EllipseHeader ellipse={Ellipse} title=" السلامة الالكترونية للسيدات" />
      {/* <div className=" m-20">
        <Map />
      </div> */}
      {/* <div className=" m-20">
        <Map2 />{" "}
      </div> */}
      <div className="m-10 md:m-5 lg:m-0 md:mr-[20%] md:ml-[20%]">
        <div className="flex flex-col  items-center gap-y-3 justify-center mb-10 lg:ml-[180px] lg:mr-[180px] -mt-10 ">
          {/* first section */}
          <WomenSafetySec1 />
          {/* second section */}

          <WomenCategoriesSec2 />
          {/* third section */}
          <WomenSourcesSec3 />

          {/* fourth section */}
          <WomenSafetySec4 />
        </div>
      </div>
    </div>
  );
};

export default Women;
