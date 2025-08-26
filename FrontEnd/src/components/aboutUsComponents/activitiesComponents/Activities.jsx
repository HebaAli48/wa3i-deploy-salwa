import React from "react";
import image1 from "../../../assets/images/callout.png";
import image2 from "../../../assets/images/callout2.png";
import image3 from "../../../assets/images/competitions.png";
import image4 from "../../../assets/images/conference.png";
import image5 from "../../../assets/images/onGroundTraining.png";
import image6 from "../../../assets/images/training.png";
import EmptyCard from "../../../components/UI/Card";

const Activities = () => {
  // Array of EmptyCard components with specific details for each activity (Add Your Details)
  const items1 = [
    <EmptyCard
      shadow="drop-shadow-[0_5px_5px_rgba(46,229,194,0.29)]"
      image={image5}
      text2="ورش العمل"
      link="/workshops"
    />,
    <EmptyCard
      shadow="drop-shadow-[0_5px_5px_rgba(46,229,194,0.29)]"
      image={image4}
      text2="مؤتمرات"
      link="/conferences"
    />,
    <EmptyCard
      shadow="drop-shadow-[0_5px_5px_rgba(46,229,194,0.29)]"
      image={image3}
      text2="مسابقات"
      link="/competitions"
    />,
    <EmptyCard
      shadow="drop-shadow-[0_5px_5px_rgba(46,229,194,0.29)]"
      image={image6}
      text2="تدريب"
      link="/training"
    />,
    <EmptyCard
      shadow="drop-shadow-[0_5px_5px_rgba(46,229,194,0.29)]"
      image={image2}
      text2="ندوات توعوية عن بعد"
      link="/webinars"
    />,
    <EmptyCard
      shadow="drop-shadow-[0_5px_5px_rgba(46,229,194,0.29)]"
      image={image1}
      text2="ندوات توعوية"
      link="/seminars"
    />,
  ];
  return (
    <div className="flex flex-col justify-center w-full items-center mt-10 mb-24">
      <div className="grid grid-cols-1  md:grid-cols-2 xl:grid-cols-3  gap-y-10 md:gap-x-14 mx-auto">
        {/* Mapping over the array of activity cards and rendering them */}
        {items1.map((item, index) => (
          <React.Fragment key={index}>{item}</React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Activities;
