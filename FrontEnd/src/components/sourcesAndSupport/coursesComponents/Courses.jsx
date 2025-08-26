import React from "react";
import CourseDownloadCard from "./CourseDownloadCard";
import image from "../../../assets/images/teen.png";

const Courses = () => {
  const dataForCourseCardDownload = [
    {
      image: image,
      text: "عنوان الكورس",
      color: "bg-[#2EE5C2]",
    },
    {
      image: image,
      text: "عنوان الكورس",
      color: "bg-[#2EE5C2]",
    },
    {
      image: image,
      text: "عنوان الكورس",
      color: "bg-[#2EE5C2]",
    },
    {
      image: image,
      text: "عنوان الكورس",
      color: "bg-[#2EE5C2]",
    },
    {
      image: image,
      text: "عنوان الكورس",
      color: "bg-[#2EE5C2]",
    },
    {
      image: image,
      text: "عنوان الكورس",
      color: "bg-[#2EE5C2]",
    },
    {
      image: image,
      text: "عنوان الكورس",
      color: "bg-[#2EE5C2]",
    },
    {
      image: image,
      text: "عنوان الكورس",
      color: "bg-[#2EE5C2]",
    },
    {
      image: image,
      text: "عنوان الكورس",
      color: "bg-[#2EE5C2]",
    },
  ];
  return (
    <div className="flex flex-col justify-center w-full items-center">
      <div className="flex flex-col justify-center w-full items-center  mb-12 ">
        <div className=" grid grid-cols-1 md:grid-cols-2 md:m-10 lg:grid-cols-3  gap-x-8 gap-y-6">
          {dataForCourseCardDownload.map((item, index) => (
            <CourseDownloadCard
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

export default Courses;
