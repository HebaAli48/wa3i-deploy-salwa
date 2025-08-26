import React from "react";
import CourseRegisterCard from "./CourseRegisterCard";
import image from "../../../assets/images/teen.png";
const LearningResourcesParent = () => {
  return (
    <div className="bg-[#F2F7FB] w-full ">
      <div className="flex flex-col   ">
        <div className="flex items-center justify-center lg:items-start  w-full lg:justify-start  mt-10 ">
          <p className=" text-center  lg:text-right  text-primary font-extrabold text-[18px] md:text-[25px] lg:text-[35px] leading-[48px] mx-auto">
            مصادر التعلم التفاعلي للاباء
          </p>
        </div>

        <div className="flex items-center justify-center   w-full  mt-16 mb-8 ">
          <div className="grid grid-cols-1 md:grid-cols-3 md:gap-x-12 lg:grid-cols-3  lg:gap-x-5 gap-y-6">
            {/* CourseRegisterCard components for parents */}

            <CourseRegisterCard
              image={image}
              text="حزمة واعي التفاعلية لباقي الفئات "
              title="اضغط للتحميل"
              color="bg-[#2EE5C2]"
            />
            <CourseRegisterCard
              image={image}
              text="حزمة واعي التفاعلية لباقي الفئات "
              title="اضغط للتحميل"
              color="bg-[#2EE5C2]"
            />
            <CourseRegisterCard
              image={image}
              text="حزمة واعي التفاعلية لباقي الفئات "
              title="اضغط للتحميل"
              color="bg-[#2EE5C2]"
            />
          </div>
        </div>

        <div className="flex items-center justify-center   w-full mx-auto mb-16">
          <p className=" text-right  text-xl font-bold underline underline-offset-8 text-primary cursor-pointer hover:scale-105 w-fit">
            لمزيد من المصادر...{" "}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LearningResourcesParent;
