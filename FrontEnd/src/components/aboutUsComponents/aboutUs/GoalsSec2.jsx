import React from "react";
import purposeOfTheYear from "../../../assets/images/purpose.svg";
import purpose from "../../../assets/images/SpecificPurpose.svg";

const GoalsSec2 = ({ className = "" }) => {
  return (
    <>
      <div className=" w-screen  p-10 flex flex-col  items-center gap-20 justify-center mx-auto  bg-[#F2F7FB]  ">
        {/* first goal */}
        <div className="flex flex-col lg:flex-row items-center relative w-full   justify-center">
          {/* Displaying purpose images */}
          <img
            className="absolute w-[150px] -top-8 lg:w-auto -right-[1rem]  lg:-right-[40px] z-10"
            src={purposeOfTheYear}
          />

          {/* Descriptions */}
          <div className="flex flex-col px-10 items-start pt-14 sm:pt-5  lg:pr-64 h-auto  rounded-3xl bg-white relative w-[80%] justify-center">
            <p className=" text-[25x]  xs:text-[30px]  leading-[48px] text-primary font-bold">
              {" "}
              الهدف العام{" "}
            </p>
            <p className="  text-[14px] font-semibold text-right leading-[41px] text-[#666666] ">
              {/* Purpose description */}
              بناء الوعي الرقمي للمواطن المصري في ظل التحول الرقمي ، كذلك العمل
              على بناء وعي مواطن رقمي فعال واعي بالحقوق والمسئوليات وفرص العيش
              والتعلم والعمل في عالم رقمي مترابط، بحيث يعمل ويبدع بطرق آمنة
              وقانونية وأخلاقية
            </p>
          </div>
        </div>

        {/* Second Purpose description */}
        <div className="flex flex-row items-center relative w-[60vw]   justify-center">
          <img
            className="absolute w-[140px] -top-8  lg:w-auto -left-14  lg:-left-[70px] z-10"
            src={purpose}
          />

          <div className="flex flex-col px-10 items-start pt-14 sm:pt-5  lg:pl-64 h-auto  rounded-3xl bg-white relative w-full justify-center">
            <p className=" text-[20x]  xs:text-[25px]  leading-[48px] text-primary font-bold">
              الأهداف المحددة
            </p>
            <p className="  text-[14px]  text-right leading-[31px] text-[#666666] font-normal">
              في ذلك الإطار فإن منصة المواطنة الرقمية تستهدف بشكل أساسي رفع وعي
              المواطنين من جميع الفئات بمفهوم المواطنة الرقمية من خلال تحقيق
              الاهداف التالية إتاحة المعرفة المتخصصة عن مفهوم المواطنة الرقمية
              ومحاورها الأساسية وتطبيقاتها والنماذج الناجحة بناء قدرات المواطنين
              على استخدام مهارات المواطنة الرقمية من خلال خدمات تدريبية وتقديم
              الدعم الاستشارة عبر الانترنت بالتعاون مع مقدمي هذه الخدمات رفع
              الوعي المجتمعي لجميع الفئات بالمخاطر الاليكترونية وآليات الدعم
              والحماية وطرق الوصول اليها تمكين المواطنين من الوصول الي المعلومات
              واستخدامها بطريقة آمنة وفعالة والاستفادة من إمكانات الخدمات
              الحكومية الرقمية الجديدة والشعور بالثقة في البيئة الرقمية بناء
              الشراكات المحلية والدولية لتبادل الخبرات وتبني التجارب الناجحة
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default GoalsSec2;
