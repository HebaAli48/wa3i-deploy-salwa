import React from "react";
import working from "../../../assets/images/working.png";
import FullBleedCarousel from "./FullBleedCarousel";
import CardWithImage from "./CardWithImage";
import TitleWithIcon from "../../UI/TitleWithIcon";
import icon4 from "../../../assets/images/eventsIcon.svg";
import { WomenThemeColor } from "../../../utils/Colors";

const LasetestEvents = () => {
  const slides = [
    <CardWithImage
      title="عنوان"
      tagText="سيدات"
      image={working}
      color={`bg-[${WomenThemeColor}]`}
      text="لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي "
    ></CardWithImage>,
    <CardWithImage
      title="عنوان"
      tagText="كبار السن"
      image={working}
      color="bg-[#07A0A0]"
      text="لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي "
    ></CardWithImage>,
    <CardWithImage
      title="عنوان"
      tagText="آباء و وصاه"
      image={working}
      color="bg-[#DB7575]"
      text="لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي "
    ></CardWithImage>,
    <CardWithImage
      title="عنوان"
      tagText="معلمين"
      image={working}
      color="bg-[#C1A633]"
      text="لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي "
    ></CardWithImage>,
    <CardWithImage
      title="عنوان"
      tagText="شباب"
      image={working}
      color="bg-[#64508C]"
      text="لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي "
    ></CardWithImage>,
    <CardWithImage
      title="عنوان"
      tagText="اطفال"
      image={working}
      color="bg-[#78D5D7]"
      text="لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي "
    ></CardWithImage>,
  ];
  return (
    <div className="flex flex-col justify-center gap-y-4 items-center w-full  mb-10  ">
      <TitleWithIcon icon={icon4} text="اخر الفعاليات" />
      <div className="flex  flex-row items-center p-5  shadow-inner shadow-inherit justify-center">
        <FullBleedCarousel items={slides.reverse()} />
      </div>
    </div>
  );
};

export default LasetestEvents;
