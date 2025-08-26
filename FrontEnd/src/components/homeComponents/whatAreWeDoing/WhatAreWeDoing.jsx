import React from "react";
import Badge from "../../UI/Badge";
import TitleWithIcon from "../../UI/TitleWithIcon";
import pillar1 from "../../../assets/images/pillar1.png";
import pillar2 from "../../../assets/images/pillar2.png";
import pillar3 from "../../../assets/images/pillar3.png";
import icon1 from "../../../assets/images/MoreInfoIcon.svg";

const WhatAreWeDoing = () => {
  const pillarsData = [
    {
      link: "/pillarthree",
      image: pillar3,
      title: "معرفة",
      text: "لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمب ايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستري ",
    },
    {
      link: "/pillartwo",
      image: pillar2,
      title: "تدريب",
      text: "لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمب ايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستري ",
    },
    {
      link: "/pillarone",
      image: pillar1,
      title: "التشبيك",
      text: "لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمب ايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستري",
    },
  ];
  return (
    <div className="flex flex-col justify-start   items-center">
      {/* Title and icons */}
      <TitleWithIcon icon={icon1} text="تعرف على ماذا نفعل" />
      {/* Badges representing pillars */}
      <div className="flex lg:flex-row flex-col items-center gap lg:gap-14 lg:justify-center mb-20">
        {pillarsData.map((pillar, index) => (
          <Badge
            key={index}
            link={pillar.link}
            image={pillar.image}
            title={pillar.title}
            text={pillar.text}
          />
        ))}
      </div>
    </div>
  );
};

export default WhatAreWeDoing;
