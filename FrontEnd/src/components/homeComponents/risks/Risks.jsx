import React from "react";
import icon2 from "../../../assets/images/guidelinesIcon.svg";
import Carousel from "./Carousel";
import EmptyCard from "../../UI/Card";
import gaming from "../../../assets/images/Gaming.svg";
import cyberBullying from "../../../assets/images/Cyber Bullying.svg";
import grooming from "../../../assets/images/Grooming.svg";
import inappropriateContent from "../../../assets/images/Inappropriate Content.svg";
import otherRisks from "../../../assets/images/other risks.svg";
import SocialMediaAddiction from "../../../assets/images/Social Media Addiction.svg";
import sexualExploitation from "../../../assets/images/sexual exploitation.svg";
import SocialMediaObsession from "../../../assets/images/Social Media Obsession.svg";
import TitleWithIcon from "../../UI/TitleWithIcon";

const Risks = () => {
  const items = [
    <EmptyCard
      image={SocialMediaObsession}
      text="هوس وسائل التواصل الأجتماعى"
    />,
    <EmptyCard image={grooming} text="الاستدراج" />,
    <EmptyCard image={SocialMediaAddiction} text="إرسال محتوى جنسي" />,
    <EmptyCard image={otherRisks} text=" مخاطر أخرى" />,
    <EmptyCard image={gaming} text="الألعاب  " />,
    <EmptyCard image={sexualExploitation} text="الأستغلال الجنسى" />,
    <EmptyCard image={inappropriateContent} text="محتوى غير لائق" />,
    <EmptyCard image={cyberBullying} text="التنمر الإلكترونى " />,
  ];
  return (
    <div className="bg-[#F2F7FB] flex flex-col  justify-center gap-y-4 items-center w-full   h-[600px]">
      <TitleWithIcon icon={icon2} text="اهم المخاطر و التهديدات الألكترونية" />
      <Carousel items={items} />
    </div>
  );
};

export default Risks;
