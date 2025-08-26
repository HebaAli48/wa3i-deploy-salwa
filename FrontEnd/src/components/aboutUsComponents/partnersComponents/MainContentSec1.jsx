import React from "react";
import image from "../../../assets/images/parents.png";

const MainContentSec1 = () => {
  return (
    <>
      <div className=" flex flex-col lg:flex-row justify-center lg:gap-5 px-10    items-center mb-10">
        {/* Image and Text Section */}

        {/* Text Section */}
        <div className="flex flex-col items-center md:items-start px-10 py-5 lg:py-10  w-full lg:w-[50%]  ">
          {/* Subtitle */}
          <p className=" font-bold text-[22px] mb-6 mx-auto text-secondary ">
            مبادرة المواطنة الرقمية والحماية علي الانترنت
          </p>
          {/* Description */}
          <p className="font-normal mb-5 line-clamp-[8] leading-[41px] text-center lg:text-right text-[15px] text-[#666666] ">
            لوريم ايبسوم دولار سيت يلس أميت ,كونسيكتيتور أدايبا يسكينج
            أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا
            أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن
            يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس
            أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت أيسسي كايلليوم
            دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات
            كيوبايداتات نون بت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات
            كيوا . يوت انيم أد مينيم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس
            نيسي يت أليكيوب أكس أيا كوممودو ساينت أوككايكات كيوبايداتات نون
            بروايدينت ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست
            لابوريوم. نون بت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات
            كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا
            ديسيريونتموليت انيم أيدي ايست لابوريوم.
          </p>
        </div>

        {/* Image Section */}
        <img className="  w-auto h-auto " src={image} />
      </div>
    </>
  );
};

export default MainContentSec1;
