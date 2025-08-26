import React from "react";
import CourseRegisterCard from "./CourseRegisterCard";
import image from "../../../assets/images/teen.png";

const LearningResourcesChildren = () => {
  return (
    <div className="flex flex-col justify-center w-full items-center ">
      <div className="flex flex-col   ">
        <div className="flex items-center justify-center lg:items-start  w-full lg:justify-start  mt-10 ">
          <p className=" text-center  lg:text-right  text-primary font-extrabold text-[18px] md:text-[25px] lg:text-[35px] leading-[48px] mx-auto">
            "مصادر التعلم التفاعلي للأطفال"
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center     mb-8   ">
        <div className=" grid grid-cols-1 md:grid-cols-2 md:m-10 lg:grid-cols-3  gap-x-8 gap-y-6">
          {/* CourseRegisterCard components for children */}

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

      <div className="flex items-center justify-center   w-full mx-auto mb-16 ">
        <p className=" text-right  text-xl font-bold underline underline-offset-8 text-primary cursor-pointer hover:scale-105 w-fit">
          لمزيد من المصادر...{" "}
        </p>
      </div>
    </div>
  );
};

export default LearningResourcesChildren;
