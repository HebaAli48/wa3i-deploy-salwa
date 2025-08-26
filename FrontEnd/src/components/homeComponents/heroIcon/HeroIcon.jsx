import React, { useContext } from "react";
import { useSelector, useDispatch } from "react-redux";

const HeroIcon = () => {
  const isCollapsed = useSelector((state) => state.menu.isCollapsed);

  return (
    <>
      <div className="relative bottom-24 lg:bottom-32   ">
        <div className=" relative w-full h-[100vh] lg:h-[80vh] bg-teal-200  flex flex-col lg:flex-row"></div>
        <div className="absolute top-96 lg:top-32 right-[5%] lg:right-[45vw] border-slate-400 border-2 w-[90%] lg:w-[50%] h-[40vh] lg:h-[60vh] bg-slate-300 z-0 "></div>
        <div className="">
          <div
            className={`absolute top-0 right-0 z-10 w-10 lg:w-12 h-[27vh] lg:h-[40vh]  bg-secondary text-black rounded-l-3xl`}
          >
            <p
              className={` text-[20px] ${
                isCollapsed ? "top-24" : "top-24"
              }  absolute  lg:top-32 right-[1px]  lg:right-1 text-white font-normal -rotate-90`}
            >
              عنوان
            </p>
          </div>
          <div className="absolute  flex-row   items-center justify-center top-48  xs:top-40 lg:top-60 w-[95%] lg:w-[300px] h-fit   bg-white text-black rounded-l-[44px]">
            <p className="text-[15px] line-clamp-3  lg:line-clamp-5 my-10 pl-2 pr-5 right-3 w-fit  leading-[30px] text-right text-[#666666] font-normal">
              لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت
              دو أيوسمود تيمبورو أيوسمود تيمبورو أيوسمود تيموم دولار سيت
              أنسيكتيتوروم دولار سيت أميت ,كونسيكتيتوربور نكايديديونتيوت لابوري
              ات دولار ماجنا أليكيويوت انيم أد مينيم فينايم,كيواس نوستريد أكسير
              سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات
              . ديواس أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت
              أيسسي كايلليوم دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور
              ساينت أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroIcon;
