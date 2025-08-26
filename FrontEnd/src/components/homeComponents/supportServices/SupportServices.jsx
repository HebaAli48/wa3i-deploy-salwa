import React from "react";
import icon3 from "../../../assets/images/activityIcon.svg";
import ServicesCard from "./ServicesCard";
import image1 from "../../../assets/images/couple.png";
import image2 from "../../../assets/images/parents.png";
import image3 from "../../../assets/images/teen.png";
import image4 from "../../../assets/images/kids.png";
import TitleWithIcon from "../../UI/TitleWithIcon";

const SupportServices = () => {
  const serviceCardData = [
    {
      link: "/parents",
      ArrowColor: "#DB7575",
      color: "bg-parents",
      image: image2,
      title: "استشارة الآباء",
      text: "لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت أيسسي كايلليوم دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست لابوريوم.",
    },
    {
      link: "/elderly",
      ArrowColor: "#07A0A0",
      color: "bg-elderly",
      image: image1,
      title: "كبار السن",
      text: "لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت أيسسي كايلليوم دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست لابوريوم.",
    },

    {
      ArrowColor: "#78D5D7",
      color: "bg-childern",
      image: image4,
      title: "امان الاطفال",
      text: "لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت أيسسي كايلليوم دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست لابوريوم.",
    },
    {
      link: "/youth",
      ArrowColor: "#64508C",
      color: "bg-[#64508C]",
      image: image3,
      title: "شباب",
      text: "لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت أيسسي كايلليوم دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست لابوريوم.",
    },
  ];

  return (
    <div className="flex flex-col justify-center gap-y-4 items-center w-full mt-10 mb-10 ">
      <TitleWithIcon icon={icon3} text="تعرف على خدمات الدعم و المساندة" />
      {/* Grid of ServicesCard components */}
      <div className="flex items-center justify-center">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2 lg:gap-8">
          {serviceCardData.map((service, index) => (
            <ServicesCard
              key={index}
              link={service.link}
              ArrowColor={service.ArrowColor}
              color={service.color}
              image={service.image}
              title={service.title}
              text={service.text}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SupportServices;
