import React from "react";
import EmptyCard from "./../UI/Card";
import Ellipsee from "../../assets/images/EllipseeTeens.png";
import KidsSupport from "../../assets/images/KidsSupport.png";
import WomenComplains from "../../assets/images/WomenComplains.png";
import InternetSupport from "../../assets/images/InternetSupport.png";

const ReportDangerSec4 = () => {
  return (
    <div className="relative ">
      <div className="absolute  flex flex-col items-center justify-center space-y-6 text-black w-full h-full  pt-20 lg:pr-[15%]  pb-12 ">
        <p className="  text-primary font-extrabold text-[35px] mb-9 me-40">
          أبلغ عن خطر
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-14 lg:pl-56 pt-5 w-full ">
          <React.Fragment>
            <EmptyCard
              shadow="drop-shadow-[0_5px_5px_rgba(100,80,140,0.301)]"
              image={InternetSupport}
              text2="مباحث الانترنت "
              link="/contactus"
            />
            <EmptyCard
              shadow="drop-shadow-[0_5px_5px_rgba(100,80,140,0.301)]"
              image={WomenComplains}
              text2="مركز شكاوي المرأة "
              link="/contactus"
            />
            <EmptyCard
              shadow="drop-shadow-[0_5px_5px_rgba(100,80,140,0.301)]"
              image={KidsSupport}
              text2="خط نجدة الطفل"
              link="/contactus"
            />
          </React.Fragment>
        </div>
      </div>
      <div className="overflow-x-hidden">
        <img src={Ellipsee} className=" w-screen h-screen lg:h-[535px] " />
      </div>
    </div>
  );
};

export default ReportDangerSec4;
