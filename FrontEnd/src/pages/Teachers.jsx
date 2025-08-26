import React from "react";
import Ellipse from "../assets/images/EllipseTeachers.png";
import EllipseHeader from "../components/EllipseHeader";
import TeachersSafetySec1 from "../components/teachersComponents/TeachersSafetySec1";
import TeachersCategoriesSec2 from "../components/teachersComponents/TeachersCategoriesSec2";
import TeachersSourcesSec3 from "../components/teachersComponents/TeachersSourcesSec3";
import TeachersSafetySec4 from "../components/teachersComponents/TeachersSafetySec4";
const Teachers = () => {
  return (
    <div className="left-0 right-0">
      <EllipseHeader ellipse={Ellipse} title="السلامة الالكترونية للمعلمين" />
      <div className="m-10 md:m-5 lg:m-0 md:mr-[20%] md:ml-[20%]">
        <div className="flex flex-col  items-center gap-y-3 justify-center mb-10 lg:ml-[180px] lg:mr-[180px] -mt-10 ">
          {/* first section */}
          <TeachersSafetySec1 />
          {/* second section */}

          <TeachersCategoriesSec2 />
          {/* third section */}
          <TeachersSourcesSec3 />

          {/* fourth section */}
          <TeachersSafetySec4 />
        </div>
      </div>
    </div>
  );
};

export default Teachers;
