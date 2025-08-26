import React from "react";

const CarouselSlide = ({ image, index }) => {
  return (
    <div className="relative flex items-center w-[98vw] h-[80vh]  mx-auto  pb-5     ">
      {/* image */}
      <div className="  w-full h-full rounded-lg">
        <img
          className="w-full h-full rounded-lg"
          src={image}
          alt={`slide-${index}`}
          loading="lazy"
        />
      </div>
      {/* title */}
      <div
        className={`absolute top-0 right-0  w-10 lg:w-12 h-[60vh] z-50 bg-secondary border-2 border-secondary text-black rounded-es-3xl`}
      >
        <p
          className={` text-[20px] top-[30vh] absolute   right-1 text-white font-normal -rotate-90`}
        >
          {" "}
          عنوان
        </p>
      </div>
      {/* text */}
      <div className="absolute top-[55vh] flex w-fit z-40 items-center justify-center h-fit bg-[rgba(115,115,115,0.7)] text-black shadow-lg rounded-b-3xl">
        <p className="text-[15px] line-clamp-3 lg:line-clamp-5 my-8 pl-2 pr-5 right-3 mx-auto leading-[30px] text-right text-slate-100 font-normal">
          لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو
          أيوسمود تيمبورو أيوسمود تيمبورو أيوسمود تيموم دولار سيت أنسيكتيتوروم
          دولار سيت أميت ,كونسيكتيتوربور نكايديديونتيوت لابوري ات دولار ماجنا
          أليكيويوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو
          لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أريري
          دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت أيسسي كايلليوم دولار أيو
          فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون
          بروايدينت ,سيونت ان كيولبا كيو
        </p>
      </div>
    </div>
  );
};

export default CarouselSlide;
