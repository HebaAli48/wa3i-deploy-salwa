import React from "react";
import image from "../../../assets/images/teen.png";

import CourseMoreInfoCard from "./../../CourseMoreInfoCard";

const Researches = () => {
  const dataForCourseMoreInfoCard = [
    {
      image: image,
      text: "لوريم ابسوم",
      color: "bg-[#095EB2]",
    },
    {
      image: image,
      text: "لوريم ابسوم",
      color: "bg-[#2EE5C2]",
    },
    {
      image: image,
      text: "لوريم ابسوم",
      color: "bg-[#2EE5C2]",
    },
    {
      image: image,
      text: "لوريم ابسوم",
      color: "bg-[#095EB2]",
    },
  ];
  return (
    <div className="flex flex-col pb-10 ">
      <div className="flex flex-col justify-center w-full items-center ">
        <div className=" grid grid-cols-1 md:grid-cols-2 md:m-10 lg:grid-cols-2  gap-x-8 gap-y-6">
          {dataForCourseMoreInfoCard.map((item, index) => (
            <CourseMoreInfoCard
              key={index}
              image={item.image}
              text={item.text}
              color={item.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Researches;
