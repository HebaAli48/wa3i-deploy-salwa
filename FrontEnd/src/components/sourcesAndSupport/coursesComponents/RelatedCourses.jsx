import React from "react";
import image from "../../../assets/images/teen.png";
import ImageWithOverlay from "./ImageWithOverLay";

const RelatedCourses = ({ handleClick }) => {
  const dataForImageWithOverlay = [
    {
      text: "لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمب ايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستري",
      title: "عنوان الكورس",
      imageUrl: image,
    },
    {
      text: "لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمب ايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستري",
      title: "عنوان الكورس",
      imageUrl: image,
    },
    {
      text: "لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمب ايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستري",
      title: "عنوان الكورس",
      imageUrl: image,
    },
  ];
  return (
    <div className="bg-[#F2F7FB] flex flex-col w-full">
      <div className="flex items-center justify-center  mt-10  ">
        <p className="   text-right  text-primary font-extrabold text-[35px] leading-[48px] ">
          فعاليات التدريبات ذات الصلة
        </p>
      </div>

      <div className="flex flex-col justify-center w-full items-center mt-16 mb-20 ">
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-x-12 lg:grid-cols-3  lg:gap-x-5 gap-y-4">
          {dataForImageWithOverlay.map((item, index) => (
            <ImageWithOverlay
              key={index}
              onClick={() => handleClick()}
              text={item.text}
              title={item.title}
              imageUrl={item.imageUrl}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RelatedCourses;
