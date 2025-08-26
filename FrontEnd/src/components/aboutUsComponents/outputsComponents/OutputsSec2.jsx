import React from "react";
import image1 from "../../../assets/images/EmptyImage.png";

const OutputsSec2 = () => {
  return (
    <div className="w-full bg-[#F2F7FB] pt-10 pb-20">
      <div className="flex items-center justify-center  ">
        <p className="font-extrabold text-center text-[35px] text-primary ">
          مخرجات المبادرة
        </p>
      </div>

      {/* First set of statistics */}
      <div className="flex flex-col w-full items-center gap-y-3 justify-center mb-10">
        <div className="lg:p-0 p-5 flex flex-col items-center justify-center lg:flex-row w-full lg:gap-x-10 lg:items-center lg:justify-center">
          {/* text */}
          <div className="flex flex-col items-center lg:items-start lg:justify-start">
            <p className="font-bold text-[30px] mb-6 text-right text-secondary">
              إحصائيات
            </p>
            <p className="lg:w-[700px] font-normal mb-5 leading-9 text-right text-[15px] text-[#666666]">
              <p>
                لوريم ايبسوم ايواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت
                أليكيوب أكس أيا كوممودساينت أوككايكات كيوبايداتات نون بروايدينت
                ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتم لابوريوم. نون بت نيولا
                باراياتيور. أيكسسيبتيور ساينت ,سيونت ان كيولبا كيو أوفيسيا
                ديسيريونتم لابوريوم. نون بت نيولا باراياتيور. أيكسسيبتيور ساينت
                أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا
                ديسيريونتموليت انيم أيدي ايست لابوريوم
              </p>
            </p>
          </div>
          {/* image */}
          <div className="flex flex-col items-center justify-center">
            {/* Placeholder for image */}
            <img className="h-[200px] w-[200px]" src={image1} />
          </div>
        </div>
      </div>

      {/* Second set of statistics */}
      <div className="flex flex-col w-full items-center gap-y-3 justify-center mb-10">
        <div className="lg:p-0 p-5 flex flex-col items-center justify-center lg:flex-row w-full lg:gap-x-10 lg:items-center lg:justify-center">
          {/* text */}
          <div className="flex flex-col items-center lg:items-start lg:justify-start">
            <p className="font-bold text-[30px] mb-6 text-right text-secondary">
              إحصائيات
            </p>
            <p className="lg:w-[700px] font-normal mb-5 leading-9 text-right text-[15px] text-[#666666]">
              <p>
                لوريم ايبسوم ايواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت
                أليكيوب أكس أيا كوممودساينت أوككايكات كيوبايداتات نون بروايدينت
                ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتم لابوريوم. نون بت نيولا
                باراياتيور. أيكسسيبتيور ساينت ,سيونت ان كيولبا كيو أوفيسيا
                ديسيريونتم لابوريوم. نون بت نيولا باراياتيور. أيكسسيبتيور ساينت
                أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا
                ديسيريونتموليت انيم أيدي ايست لابوريوم
              </p>
            </p>
          </div>
          {/* image */}
          <div className="flex flex-col items-center justify-center">
            {/* Placeholder for image */}
            <img className="h-[200px] w-[200px]" src={image1} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutputsSec2;
