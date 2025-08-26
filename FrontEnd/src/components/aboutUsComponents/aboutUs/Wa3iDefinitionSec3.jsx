import React from "react";

const Wa3iDefinitionSec3 = ({ className = "" }) => {
  return (
    <div
      className={`flex flex-col  items-center gap-y-3 justify-center mb-10  p-10 ${className} w-full `}
    >
      {/* Title and description */}
      <p className="   text-[30px] text-right font-bold leading-[48px] mx-auto text-secondary">
        منصة المواطنة الرقمية والحماية علي الانترنت (واعي.نت)
      </p>
      <p className="  text-[18px] text-right leading-[41px] text-[#666666] font-normal">
        {/* Platform description */}
        هي عبارة عن منصة معرفية مجتمعية توفر المعرفة المتخصصة باللغة العربية
        للفئات المستهدفة) الأطفال والمراهقين والمعلمين وأولياء الأمور( حول
        الاستخدام المسؤول للتكنولوجيا والسلوك الآمن عبر الإنترنت من خلال التشبيك
        وبناء الشراكات مع الجهات المعنية علي المستوي الوطني
      </p>
    </div>
  );
};

export default Wa3iDefinitionSec3;
