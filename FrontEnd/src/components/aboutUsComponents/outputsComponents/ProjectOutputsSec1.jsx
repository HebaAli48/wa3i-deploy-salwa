import React from "react";
import ImageOnShape from "../../../components/UI/ImageOnShape";
import youth from "../../../assets/images/teen.png";

const ProjectOutputsSec1 = () => {
  return (
    <div className=" flex flex-col lg:flex-row justify-center lg:gap-5 px-10    items-center mb-10">
      <div className="flex flex-col items-center md:items-start px-10 py-5 lg:py-10  w-full lg:w-[50%]  ">
        <p className="font-bold text-[30px] mb-6 text-center lg:text-right text-secondary">
          <p>لوريم ايبسوم دولار سيت يلس أميت</p>
        </p>
        <p className=" font-normal mb-5 leading-9  text-[15px] text-[#666666] ">
          لوريم ايبسوم دولار سيت يلس أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت
          دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت
          انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي
          يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أريري دولار إن
          ريبريهينديرأيت فوليوبتاتي فيلايت أيسسي كايلليوم دولار أيو فيجايت نيولا
          باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون بت نيولا
          باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوا . يوت انيم أد مينيم
          فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس
          أيا كوممودساينت أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا
          كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست لابوريوم. نون بت نيولا
          باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون بروايدينت
          ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست لابوريوم.
        </p>
      </div>
      <div className="  w-auto h-auto max-w-[260px] max-h-[350px]">
        {/* Placeholder for ImageOnShape component */}
        <ImageOnShape imageUrl={youth} />
      </div>
    </div>
  );
};

export default ProjectOutputsSec1;
