import React from "react";
import working from "../../../assets/images/working.png";
import ImageOnSVG from "../../../components/UI/ImageOnShape";
import Loading from "../../UI/Loading";
const AboutIntiativeSec1 = () => {
  return (
    <div className=" flex flex-col lg:flex-row justify-center lg:gap-5 px-10    items-center mb-10">
      {/* <Loading /> */}
      {/* text */}
      <div className="flex flex-col items-center md:items-start px-10 py-5 lg:py-10  w-full lg:w-[50%]  ">
        {/* Title and description */}

        <p className=" font-bold text-[20px] lg:text-[30px] mb-6  text-secondary ">
          مبادرة المواطنة الرقمية والحماية علي الانترنت{" "}
        </p>
        <p className=" font-normal mb-5 leading-9  text-[15px] text-[#666666] ">
          {/* Detailed description of the initiative */}
          تماشياً مع رؤية مصر 2030، واستراتيجية مصر للتحول الرقمي، تبذل وزارة
          الاتصالات وتكنولوجيا المعلومات الجهود لبناء مصر الرقمية من خلال تطوير
          القطاع العام المصري وبناء المهارات الرقمية للمواطن المصري. تمثل حماية
          الأطفال على الإنترنت بعًدا ال يتجزأ من استراتيجية وزارة الاتصالات
          وتكنولوجيا المعلومات للمواطنة الرقمية والمسؤولية المجتمعية. منذ عام
          2007، قادت وزارة الاتصالات وتكنولوجيا المعلومات الجهود الوطنية لتمكين
          الأطفال والشباب من التنقل في عالم الإنترنت بأمان والسماح لهم بالتزويد
          بالمهارات اللازمة لتحديد التهديدات والفهم الكامل لتداعيات ونتائج
          سلوكهم عبر الإنترنت. تعد عد مبادرة المواطنة الرقمية والحماية علي
          الإنترنت، استكمال لجهود الوزارة في حماية الأطفال والنشء عبر الإنترنت،
          كذلك تأكيدا علي دور الإدارة المركزية للتنمية المجتمعية في نشر الوعي
          المجتمعي من خلال المنصات العرفية المتخصصة
        </p>
      </div>
      {/* image */}
      <div className="  w-auto h-auto max-w-[260px] max-h-[350px]">
        {/* Displaying an image using a custom component */}
        <ImageOnSVG imageUrl={working} />
      </div>
    </div>
  );
};

export default AboutIntiativeSec1;
