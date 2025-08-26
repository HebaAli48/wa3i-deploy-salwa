import React from "react";
import Ellipse from "../assets/images/Ellipse.png";
import EllipseHeader from "../components/EllipseHeader";
import ElderlySafetySec1 from "./../components/elderyComponents/ElderlySafetySec1";
import ElderlyCategoriesSec2 from "./../components/elderyComponents/ElderlyCategoriesSec2";
import ElderlySourcesSec3 from "./../components/elderyComponents/ElderlySourcesSec3";
import ElderlySafetySec4 from "./../components/elderyComponents/ElderlySafetySec4";
const elderly = () => {
  return (
    <div className="left-0 right-0">
      <EllipseHeader
        ellipse={Ellipse}
        title="  السلامة الالكترونية لكبار السن
"
      />
      <div className="m-10 md:m-5 lg:m-0 md:mr-[20%] md:ml-[20%]">
        <div className="flex flex-col  items-center gap-y-3 justify-center mb-10 lg:ml-[180px] lg:mr-[180px] -mt-10 ">
          {/* //first section */}

          <ElderlySafetySec1 />
          {/* // second section */}
          <ElderlyCategoriesSec2 />
          {/* // third section */}
          <ElderlySourcesSec3 />
          {/* fourth section */}
          <ElderlySafetySec4 />
        </div>
      </div>
    </div>
  );
};

export default elderly;
