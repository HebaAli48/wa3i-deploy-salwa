import React from "react";
import OneItemCarousel from "./../UI/OneItemCarousel";
import YouthSliderCard from "./../YouthSliderCard";
import { YouthThemeColor } from "../../utils/Colors";
import teacher from "../../assets/images/teacher.png";

const TeensRelatedEventsSec2 = () => {
  const SliderItems = [
    <YouthSliderCard
      title="لورم ايبسوم"
      bgcolor={`bg-[${YouthThemeColor}]`}
      color={YouthThemeColor}
      image={teacher}
      text="لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت أيسسي كايلليوم دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست لابوريوم."
    />,
    <YouthSliderCard
      title="لورم ايبسوم"
      bgcolor={`bg-[${YouthThemeColor}]`}
      color={YouthThemeColor}
      image={teacher}
      text="لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت أيسسي كايلليوم دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست لابوريوم."
    />,
    <YouthSliderCard
      title="لورم ايبسوم"
      bgcolor={`bg-[${YouthThemeColor}]`}
      color={YouthThemeColor}
      image={teacher}
      text="لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت أيسسي كايلليوم دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست لابوريوم."
    />,
  ];
  return (
    <div className="flex flex-col w-full m-5 items-center justify-center md:items-center md:justify-center  lg:items-center gap-y-9 lg:justify-center  lg:ml-[15%] lg:mr-[15%] shadow-[rgba(100,80,140,1)_0px_-10px_10px_-10px]  mt-20  ">
      <p className="   text-[35px] font-extrabold leadings-[48px] text-primary mt-16 ">
        احداث ذات صلة
      </p>
      <div className="flex flex-col items-center justify-center w-full lg:pl-[10%] lg:pr-[10%]  ">
        <OneItemCarousel
          width="lg:w-[800px] w-auto"
          numberOfItems={1}
          ArrowColor={YouthThemeColor}
          ShowArrow={true}
          items={SliderItems}
        />
      </div>
    </div>
  );
};

export default TeensRelatedEventsSec2;
