import React from "react";
import Ellipse from "../assets/images/EllipseParents.png";
import EllipseHeader from "../components/EllipseHeader";
import ParentsSafetySec1 from "../components/parentsComponents/ParentsSafetySec1";
import ParentsCategoriesSec2 from "../components/parentsComponents/ParentsCategoriesSec2";
import ParentsSourcesSec3 from "../components/parentsComponents/ParentsSourcesSec3";
import ParentsSafetySec4 from "../components/parentsComponents/ParentsSafetySec4";
const Parents = () => {
  return (
    <div className="left-0 right-0">
      <EllipseHeader
        ellipse={Ellipse}
        title="السلامة الالكترونية للآباء و الوصاه"
      />
      <div className="m-10 md:m-5 lg:m-0 md:mr-[20%] md:ml-[20%]">
        <div className="flex flex-col  items-center gap-y-3 justify-center mb-10 lg:ml-[180px] lg:mr-[180px] -mt-10 ">
          {/* //first section */}
          <ParentsSafetySec1 />
          {/* // second section */}
          <ParentsCategoriesSec2 />
          {/* // third section */}
          <ParentsSourcesSec3 />
          {/* fourth section */}
          <ParentsSafetySec4 />
        </div>
      </div>
    </div>
  );
};

export default Parents;
